import React, { useState, useEffect } from 'react';
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Phone,
  ArrowRight,
  KeyRound,
  CheckCircle2,
  X,
} from 'lucide-react';
import { isValidPhoneNumber } from 'react-phone-number-input';
import OtpInputBoxes from '../../components/navbar/OtpInputBoxes';
import CaptchaBox from '../../components/navbar/CaptchaBox';
import GoogleAuthButton from '../../components/navbar/GoogleAuthButton';
import AppleAuthButton from '../../components/navbar/AppleAuthButton';
import { authApi } from '../../config/api';

function getIndianLocalDigits(phone = '') {
  const digits = String(phone).replace(/\D/g, '');
  return digits.startsWith('91') ? digits.slice(2) : digits;
}

function isTenDigitIndianPhone(phone) {
  if (!phone) return false;
  const full = phone.startsWith('+') ? phone : `+91${phone}`;
  const localDigits = getIndianLocalDigits(full);
  return localDigits.length === 10 && isValidPhoneNumber(full);
}

export default function MobileAuthPage({
  initialMode = 'login',
  onBack,
  onSkipAsGuest,
  onAuthSuccess,
}) {
  const [authMode, setAuthMode] = useState(initialMode); // 'login' | 'signup'
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotStep, setForgotStep] = useState('email'); // 'email' | 'otp' | 'password' | 'done'
  const [otpStep, setOtpStep] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileDigits, setMobileDigits] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otpValue, setOtpValue] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [oauthLoading, setOauthLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [devOtpHint, setDevOtpHint] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaChecked, setCaptchaChecked] = useState(false);
  const [captchaRefresh, setCaptchaRefresh] = useState(0);

  useEffect(() => {
    setAuthMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setTimeout(() => setResendTimer((prev) => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  const completeAuth = (data) => {
    if (onAuthSuccess) {
      onAuthSuccess(data.user, data.token);
    }
  };

  const switchMode = (mode) => {
    setAuthMode(mode);
    setForgotMode(false);
    setForgotStep('email');
    setOtpStep(false);
    setOtpValue('');
    setErrorMsg('');
    setDevOtpHint('');
    setShowPassword(false);
    setCaptchaChecked(false);
    setCaptchaToken('');
    setCaptchaRefresh((n) => n + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    // 1. FORGOT PASSWORD FLOW
    if (forgotMode) {
      if (forgotStep === 'email') {
        if (!captchaChecked || !captchaToken) {
          setErrorMsg('Please complete the captcha verification first.');
          return;
        }
        setSubmitting(true);
        try {
          const data = await authApi.post('/forgot-password/send-otp', {
            email: cleanEmail,
            captchaToken,
          });
          setForgotStep('otp');
          setResendTimer(30);
          setDevOtpHint(data.devOtp || '');
        } catch (err) {
          setErrorMsg(err.message || 'Unable to send reset OTP.');
          setCaptchaChecked(false);
          setCaptchaToken('');
          setCaptchaRefresh((n) => n + 1);
        } finally {
          setSubmitting(false);
        }
        return;
      }

      if (forgotStep === 'otp') {
        if (otpValue.trim().length !== 6) {
          setErrorMsg('Please enter the 6-digit OTP.');
          return;
        }
        setSubmitting(true);
        try {
          await authApi.post('/forgot-password/verify-otp', {
            email: cleanEmail,
            otp: otpValue.trim(),
          });
          setForgotStep('password');
        } catch (err) {
          setErrorMsg(err.message || 'Invalid or expired OTP.');
        } finally {
          setSubmitting(false);
        }
        return;
      }

      if (forgotStep === 'password') {
        if (!newPassword || newPassword.length < 6) {
          setErrorMsg('Password must be at least 6 characters.');
          return;
        }
        if (newPassword !== confirmPassword) {
          setErrorMsg('Passwords do not match.');
          return;
        }
        setSubmitting(true);
        try {
          await authApi.post('/forgot-password/reset', {
            email: cleanEmail,
            otp: otpValue.trim(),
            newPassword,
          });
          setForgotStep('done');
        } catch (err) {
          setErrorMsg(err.message || 'Unable to reset password.');
        } finally {
          setSubmitting(false);
        }
        return;
      }
      return;
    }

    // 2. LOGIN FLOW
    if (authMode === 'login') {
      if (!password) {
        setErrorMsg('Please enter your password.');
        return;
      }
      setSubmitting(true);
      try {
        const data = await authApi.post('/login', {
          email: cleanEmail,
          password,
        });
        completeAuth(data);
      } catch (err) {
        setErrorMsg(err.message || 'Invalid email or password.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // 3. SIGN UP FLOW
    if (!otpStep) {
      if (!fullName.trim()) {
        setErrorMsg('Please enter your full name.');
        return;
      }
      const formattedMobile = `+91${mobileDigits.replace(/\D/g, '')}`;
      if (!isTenDigitIndianPhone(formattedMobile)) {
        setErrorMsg('Please enter a valid 10-digit Indian mobile number.');
        return;
      }
      if (!password || password.length < 6) {
        setErrorMsg('Password must be at least 6 characters.');
        return;
      }
      if (!captchaChecked || !captchaToken) {
        setErrorMsg('Please verify the captcha checkbox before sending OTP.');
        return;
      }

      setSubmitting(true);
      try {
        const data = await authApi.post('/signup/send-otp', {
          fullName: fullName.trim(),
          email: cleanEmail,
          mobileNumber: formattedMobile,
          password,
          captchaToken,
        });
        setOtpStep(true);
        setResendTimer(30);
        setDevOtpHint(data.devOtp || '');
      } catch (err) {
        setErrorMsg(err.message || 'Unable to send OTP.');
        setCaptchaChecked(false);
        setCaptchaToken('');
        setCaptchaRefresh((n) => n + 1);
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // SIGN UP STEP 2: VERIFY OTP
    if (otpValue.trim().length !== 6) {
      setErrorMsg('Please enter the 6-digit verification code.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await authApi.post('/signup/verify-otp', {
        email: cleanEmail,
        otp: otpValue.trim(),
      });
      completeAuth(data);
    } catch (err) {
      setErrorMsg(err.message || 'Invalid or expired OTP.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendSignupOtp = async () => {
    if (resendTimer > 0 || submitting) return;
    setErrorMsg('');
    setSubmitting(true);
    try {
      const data = await authApi.post('/signup/resend-otp', {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        mobileNumber: `+91${mobileDigits.replace(/\D/g, '')}`,
        password,
        captchaToken,
      });
      setResendTimer(30);
      setDevOtpHint(data.devOtp || '');
    } catch (err) {
      setErrorMsg(err.message || 'Unable to resend OTP.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="md:hidden fixed inset-0 z-50 bg-white overflow-y-auto font-inter">
      <div className="min-h-[100dvh] flex flex-col justify-between pb-3">
        <div>
          {/* Top Blue Curved Wave Header */}
          <div
            className="relative px-4 pt-3.5 pb-7 text-white overflow-hidden"
            style={{
              background:
                'linear-gradient(155deg, #0055D4 0%, #0E7BE8 55%, #2EB8FA 100%)',
            }}
          >
            {/* Decorative translucent circle & plus */}
            <div className="pointer-events-none absolute -top-6 -right-12 w-40 h-40 rounded-full bg-white/10 flex items-center justify-center">
              <span className="text-white/15 text-4xl font-bold select-none -translate-x-5 translate-y-4">
                +
              </span>
            </div>

            {/* Top Logo & Close Button */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <img
                src="/assets/img/sabka-doctor-logo-transparent 1.png"
                alt="Sabka Doctor"
                className="h-7 w-auto object-contain"
              />

              <button
                type="button"
                onClick={onBack}
                aria-label="Back"
                className="w-8 h-8 rounded-full bg-white text-[#0F172A] shadow-md flex items-center justify-center active:scale-95 transition-transform"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h1 className="relative z-10 mt-3 text-[20px] sm:text-[23px] font-extrabold leading-tight tracking-[-0.02em] text-white">
              {forgotMode
                ? 'Forgot password?'
                : authMode === 'login'
                  ? 'Login to Sabka Doctor'
                  : 'Create an Account'}
            </h1>
            <p className="relative z-10 mt-1 text-[12px] leading-snug text-blue-50/95 max-w-[280px]">
              {forgotMode
                ? 'Verify your email with an OTP and set a new password.'
                : 'Access your doctor consultations and medical prescriptions'}
            </p>

            {/* Curved White Wave Bottom */}
            <svg
              viewBox="0 0 400 28"
              preserveAspectRatio="none"
              className="absolute bottom-0 left-0 w-full h-4 text-white fill-current pointer-events-none"
            >
              <path d="M0,14 Q100,28 200,14 T400,14 L400,28 L0,28 Z" />
            </svg>
          </div>

          {/* Main Form Container */}
          <div className="px-4 pt-2">
            {/* Login / Sign Up Pill Switcher */}
            {!forgotMode && !otpStep && (
              <div className="bg-[#F1F5FC] p-1 rounded-full flex items-center mb-3">
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className={`flex-1 py-2 rounded-full text-[13px] font-bold transition-all ${
                    authMode === 'login'
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-[#64748B]'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className={`flex-1 py-2 rounded-full text-[13px] font-bold transition-all ${
                    authMode === 'signup'
                      ? 'bg-white text-[#0B7CE6] shadow-sm'
                      : 'text-[#64748B]'
                  }`}
                >
                  Sign Up
                </button>
              </div>
            )}

            {/* Error Alert */}
            {errorMsg && (
              <div
                role="alert"
                className="mb-3 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[11.5px] font-medium"
              >
                {errorMsg}
              </div>
            )}

            {/* FORGOT PASSWORD VIEWS */}
            {forgotMode ? (
              forgotStep === 'done' ? (
                <div className="py-6 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                  </div>
                  <div>
                    <h2 className="text-[17px] font-bold text-[#0F172A]">
                      Password updated!
                    </h2>
                    <p className="text-[12.5px] text-[#64748B] mt-1">
                      You can now sign in with your new password.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="w-full py-3 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[14px] font-bold shadow-[0_6px_16px_rgba(14,133,242,0.28)]"
                  >
                    Back to Login
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {forgotStep === 'email' && (
                    <>
                      <div>
                        <label className="block text-[12px] font-bold text-[#0F172A] mb-1.5">
                          Email Address <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="rahul@example.com"
                            className="w-full pl-11 pr-4 py-2.5 text-[13.5px] text-[#0F172A] placeholder:text-[#94A3B8] border border-[#DCE6F2] rounded-full focus:outline-none focus:border-[#0B7CE6]"
                          />
                        </div>
                      </div>
                      <CaptchaBox
                        onCheckedChange={setCaptchaChecked}
                        onTokenChange={setCaptchaToken}
                        refreshSignal={captchaRefresh}
                      />
                    </>
                  )}

                  {forgotStep === 'otp' && (
                    <div className="space-y-4 text-center">
                      <div className="w-12 h-12 rounded-2xl bg-[#EDF3FE] border border-[#C7DCFA] flex items-center justify-center mx-auto">
                        <KeyRound className="w-5 h-5 text-[#0059D6]" />
                      </div>
                      <p className="text-[12.5px] text-[#64748B]">
                        Enter the 6-digit code sent to{' '}
                        <span className="font-bold text-[#0F172A]">{email}</span>
                      </p>
                      {devOtpHint && (
                        <p className="text-[11px] font-semibold text-[#0B7CE6]">
                          Dev OTP: {devOtpHint}
                        </p>
                      )}
                      <OtpInputBoxes value={otpValue} onChange={setOtpValue} />
                    </div>
                  )}

                  {forgotStep === 'password' && (
                    <div className="space-y-3.5">
                      <div>
                        <label className="block text-[12px] font-bold text-[#0F172A] mb-1.5">
                          New Password <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Minimum 6 characters"
                          className="w-full px-4 py-2.5 text-[13.5px] border border-[#DCE6F2] rounded-full focus:outline-none focus:border-[#0B7CE6]"
                        />
                      </div>
                      <div>
                        <label className="block text-[12px] font-bold text-[#0F172A] mb-1.5">
                          Confirm Password <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Re-enter new password"
                          className="w-full px-4 py-2.5 text-[13.5px] border border-[#DCE6F2] rounded-full focus:outline-none focus:border-[#0B7CE6]"
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[14px] font-bold shadow-[0_8px_20px_rgba(14,133,242,0.28)] inline-flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <span>
                      {submitting
                        ? 'Please wait...'
                        : forgotStep === 'email'
                          ? 'Send OTP'
                          : forgotStep === 'otp'
                            ? 'Verify OTP'
                            : 'Reset Password'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="w-full text-center text-[12.5px] font-semibold text-[#0B7CE6]"
                  >
                    Back to Login
                  </button>
                </form>
              )
            ) : otpStep ? (
              /* SIGN UP STEP 2: OTP VERIFY */
              <form onSubmit={handleSubmit} className="pt-2 space-y-5 text-center">
                <div className="w-12 h-12 rounded-2xl bg-[#EDF3FE] border border-[#C7DCFA] flex items-center justify-center mx-auto">
                  <KeyRound className="w-5 h-5 text-[#0059D6]" />
                </div>
                <div>
                  <h2 className="text-[17px] font-bold text-[#0F172A]">
                    Verify your email
                  </h2>
                  <p className="text-[12.5px] text-[#64748B] mt-1">
                    Enter the 6-digit OTP sent to{' '}
                    <span className="font-bold text-[#0F172A]">{email}</span>
                  </p>
                  {devOtpHint && (
                    <p className="text-[11px] font-semibold text-[#0B7CE6] mt-1">
                      Dev OTP: {devOtpHint}
                    </p>
                  )}
                </div>

                <OtpInputBoxes value={otpValue} onChange={setOtpValue} />

                <div className="flex items-center justify-between text-[12px]">
                  <button
                    type="button"
                    onClick={() => {
                      setOtpStep(false);
                      setOtpValue('');
                      setErrorMsg('');
                    }}
                    className="font-semibold text-[#64748B]"
                  >
                    Change Email
                  </button>
                  <button
                    type="button"
                    disabled={resendTimer > 0 || submitting}
                    onClick={handleResendSignupOtp}
                    className="font-bold text-[#0B7CE6] disabled:text-[#94A3B8]"
                  >
                    {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[14px] font-bold shadow-[0_8px_20px_rgba(14,133,242,0.28)] inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <span>{submitting ? 'Verifying...' : 'Verify & Create Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              /* LOGIN OR SIGN UP FORM */
              <form onSubmit={handleSubmit} className="space-y-2.5">
                {authMode === 'signup' && (
                  <div>
                    <label className="block text-[11.5px] font-bold text-[#0F172A] mb-1">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full pl-10 pr-4 py-2 text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] border border-[#DCE6F2] rounded-full focus:outline-none focus:border-[#0B7CE6]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[11.5px] font-bold text-[#0F172A] mb-1">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rahul@example.com"
                      className="w-full pl-10 pr-4 py-2 text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] border border-[#DCE6F2] rounded-full focus:outline-none focus:border-[#0B7CE6]"
                    />
                  </div>
                </div>

                {authMode === 'signup' && (
                  <div>
                    <label className="block text-[11.5px] font-bold text-[#0F172A] mb-1">
                      Mobile Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="flex items-center border border-[#DCE6F2] rounded-full px-3.5 py-2 focus-within:border-[#0B7CE6]">
                      <Phone className="w-4 h-4 text-[#64748B] shrink-0 mr-2" />
                      <span className="text-[13px] font-bold text-[#0B7CE6] pr-2.5 mr-2.5 border-r border-[#DCE6F2]">
                        +91
                      </span>
                      <input
                        type="tel"
                        maxLength={10}
                        value={mobileDigits}
                        onChange={(e) =>
                          setMobileDigits(e.target.value.replace(/\D/g, '').slice(0, 10))
                        }
                        placeholder="98765 43210"
                        className="w-full text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none bg-transparent"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11.5px] font-bold text-[#0F172A]">
                      Password <span className="text-rose-500">*</span>
                    </label>
                    {authMode === 'login' && (
                      <button
                        type="button"
                        onClick={() => {
                          setForgotMode(true);
                          setForgotStep('email');
                          setErrorMsg('');
                        }}
                        className="text-[11.5px] font-semibold text-[#0B7CE6]"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full pl-10 pr-10 py-2 text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] border border-[#DCE6F2] rounded-full focus:outline-none focus:border-[#0B7CE6]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B]"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {authMode === 'signup' && (
                  <CaptchaBox
                    onCheckedChange={setCaptchaChecked}
                    onTokenChange={setCaptchaToken}
                    refreshSignal={captchaRefresh}
                  />
                )}

                <button
                  type="submit"
                  disabled={submitting || oauthLoading}
                  className="mt-1.5 w-full py-2.5 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[14px] font-bold shadow-[0_6px_18px_rgba(14,133,242,0.28)] inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-transform disabled:opacity-60"
                >
                  <span>
                    {submitting
                      ? 'Please wait...'
                      : authMode === 'login'
                        ? 'Login'
                        : 'Send OTP'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Social Login Buttons */}
                <div className="flex items-center gap-3 py-0.5">
                  <span className="h-px flex-1 bg-slate-200" />
                  <span className="text-[11px] font-medium text-[#64748B]">
                    Or continue with
                  </span>
                  <span className="h-px flex-1 bg-slate-200" />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <GoogleAuthButton
                    label="Google"
                    disabled={submitting || oauthLoading}
                    onLoadingChange={setOauthLoading}
                    onSuccess={completeAuth}
                    onError={setErrorMsg}
                  />
                  <AppleAuthButton
                    label="Apple"
                    disabled={submitting || oauthLoading}
                    onLoadingChange={setOauthLoading}
                    onSuccess={completeAuth}
                    onError={setErrorMsg}
                  />
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Continue as guest */}
        <div className="px-4 pt-2 text-center">
          <div className="flex items-center gap-3 mb-1.5">
            <span className="h-px flex-1 bg-slate-200" />
            <span className="text-[11px] font-medium text-[#64748B]">Or</span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>
          <button
            type="button"
            onClick={onSkipAsGuest}
            className="text-[12.5px] font-medium text-[#475569] hover:text-[#0B7CE6] transition-colors"
          >
            continue as guest
          </button>
        </div>
      </div>
    </div>
  );
}
