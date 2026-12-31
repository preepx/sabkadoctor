import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, CheckCircle2, KeyRound } from 'lucide-react';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import OtpInputBoxes from './OtpInputBoxes';
import CaptchaBox from './CaptchaBox';
import GoogleAuthButton from './GoogleAuthButton';
import AppleAuthButton from './AppleAuthButton';
import MobileAuthPage from '../../mobile/pages/MobileAuthPage';
import { authApi } from '../../config/api';

async function authRequest(endpoint, body) {
  return authApi.post(endpoint, body);
}

function getIndianLocalDigits(phone = '') {
  const digits = String(phone).replace(/\D/g, '');
  return digits.startsWith('91') ? digits.slice(2) : digits;
}

function isTenDigitIndianPhone(phone) {
  if (!phone) return false;
  const localDigits = getIndianLocalDigits(phone);
  return localDigits.length === 10 && isValidPhoneNumber(phone);
}

/**
 * Split-panel Login / Sign Up modal component.
 * Uses custom SVG assets from /icons/ and communicates with /api/auth/*.
 */
export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotStep, setForgotStep] = useState('email'); // 'email' | 'otp' | 'done'
  const [otpStep, setOtpStep] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [mobileNumber, setMobileNumber] = useState('+91');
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

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Lock background page scroll while modal is open
  useEffect(() => {
    if (!isOpen) {
      setForgotMode(false);
      setForgotStep('email');
      setOtpStep(false);
      setOtpValue('');
      setNewPassword('');
      setConfirmPassword('');
      setShowPassword(false);
      setErrorMsg('');
      setDevOtpHint('');
      setSubmitting(false);
      return;
    }

    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalBodyPaddingRight = document.body.style.paddingRight;
    const originalBodyTouchAction = document.body.style.touchAction;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const handleResendSignupOtp = async () => {
      if (resendTimer > 0 || submitting) return;
      setErrorMsg('');
      setSubmitting(true);
      try {
        const data = await authRequest('/signup/resend-otp', {
          fullName: fullName.trim(),
          email: email.trim(),
        });
        setOtpValue('');
        setDevOtpHint(data.devOtp || '');
        setResendTimer(60);
      } catch (err) {
        setErrorMsg(err.message || 'Could not resend OTP.');
      } finally {
        setSubmitting(false);
      }
    };

    const handleResendForgotOtp = async () => {
      if (resendTimer > 0 || submitting) return;
      setErrorMsg('');
      setSubmitting(true);
      try {
        const data = await authRequest('/forgot-password/resend-otp', {
          email: email.trim(),
        });
        setOtpValue('');
        setDevOtpHint(data.devOtp || '');
        setResendTimer(60);
      } catch (err) {
        setErrorMsg(err.message || 'Could not resend OTP.');
      } finally {
        setSubmitting(false);
      }
    };

    return () => {
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.overflow = originalBodyOverflow;
      document.body.style.paddingRight = originalBodyPaddingRight;
      document.body.style.touchAction = originalBodyTouchAction;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Resend OTP countdown timer (used for both Signup OTP and Forgot Password OTP)
  useEffect(() => {
    const isOtpScreen = otpStep || (forgotMode && forgotStep === 'otp');
    if (!isOtpScreen || resendTimer <= 0) return undefined;
    const id = setInterval(() => {
      setResendTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [otpStep, forgotMode, forgotStep, resendTimer]);

  if (!isOpen) return null;

  const switchMode = (mode) => {
    setAuthMode(mode);
    setForgotMode(false);
    setForgotStep('email');
    setOtpStep(false);
    setOtpValue('');
    setPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setErrorMsg('');
    setDevOtpHint('');
    setCaptchaChecked(false);
    setCaptchaToken('');
    setCaptchaRefresh((prev) => prev + 1);
  };

  const completeAuth = ({ token, user }) => {
    const storedUser = {
      ...user,
      isLoggedIn: true,
      loginTime: new Date().toISOString(),
    };
    if (token) {
      localStorage.setItem('meditics_token', token);
    }
    localStorage.setItem('meditics_user', JSON.stringify(storedUser));
    onAuthSuccess(storedUser);
    setFullName('');
    setEmail('');
    setPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setMobileNumber('+91');
    setOtpValue('');
    setOtpStep(false);
    setForgotMode(false);
    setForgotStep('email');
    setShowPassword(false);
    setErrorMsg('');
    setDevOtpHint('');
    setCaptchaChecked(false);
    setCaptchaToken('');
    setCaptchaRefresh((prev) => prev + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || submitting || oauthLoading) return;

    setErrorMsg('');

    // Client-side validations before hitting server
    if (forgotMode && forgotStep === 'email') {
      if (!captchaChecked || !captchaToken) {
        setErrorMsg('Please complete the "I\'m not a robot" verification.');
        return;
      }
    }

    if (forgotMode && forgotStep === 'password') {
      if (newPassword.length < 6) {
        setErrorMsg('New password must be at least 6 characters.');
        return;
      }
      if (newPassword !== confirmPassword) {
        setErrorMsg('New password and confirm password do not match.');
        return;
      }
    }

    if (!forgotMode && authMode === 'signup') {
      if (!isTenDigitIndianPhone(mobileNumber)) {
        setErrorMsg('Please enter a valid 10-digit Indian mobile number (+91).');
        return;
      }
      if (password.length < 6) {
        setErrorMsg('Password must be at least 6 characters.');
        return;
      }
      if (!otpStep && (!captchaChecked || !captchaToken)) {
        setErrorMsg('Please complete the "I\'m not a robot" verification.');
        return;
      }
    }

    setSubmitting(true);

    try {
      if (forgotMode) {
        if (forgotStep === 'email') {
          const data = await authRequest('/forgot-password/send-otp', {
            email: cleanEmail,
            captchaToken,
          });
          setOtpValue('');
          setDevOtpHint(data.devOtp || '');
          setResendTimer(60);
          setForgotStep('otp');
          return;
        }

        if (forgotStep === 'otp') {
          if (otpValue.trim().length !== 6) {
            setErrorMsg('Please enter the 6-digit verification code.');
            return;
          }
          await authRequest('/forgot-password/verify-otp', {
            email: cleanEmail,
            otp: otpValue.trim(),
          });
          setForgotStep('password');
          return;
        }

        if (forgotStep === 'password') {
          await authRequest('/forgot-password/reset', {
            email: cleanEmail,
            otp: otpValue.trim(),
            newPassword,
            confirmPassword,
          });
          setDevOtpHint('');
          setForgotStep('done');
          return;
        }

        switchMode('login');
        return;
      }

      if (authMode === 'login') {
        const data = await authRequest('/login', {
          email: cleanEmail,
          password,
        });
        completeAuth(data);
        return;
      }

      // Sign Up flow: Step 1 -> Send OTP, Step 2 -> Verify OTP & Create Account
      if (!otpStep) {
        const data = await authRequest('/signup/send-otp', {
          fullName: fullName.trim(),
          email: cleanEmail,
          mobileNumber,
          password,
          captchaToken,
        });
        setOtpValue('');
        setDevOtpHint(data.devOtp || '');
        setResendTimer(60);
        setOtpStep(true);
        return;
      }

      if (otpValue.trim().length !== 6) {
        setErrorMsg('Please enter the 6-digit verification code.');
        return;
      }

      const data = await authRequest('/signup/verify-otp', {
        fullName: fullName.trim(),
        email: cleanEmail,
        mobileNumber,
        password,
        otp: otpValue.trim(),
      });
      completeAuth(data);
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
      const usesCaptcha =
        (!forgotMode && authMode === 'signup' && !otpStep) ||
        (forgotMode && forgotStep === 'email');
      if (usesCaptcha) {
        setCaptchaRefresh((prev) => prev + 1);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendSignupOtp = async () => {
    if (resendTimer > 0 || submitting) return;
    setErrorMsg('');
    setSubmitting(true);
    try {
      const data = await authRequest('/signup/resend-otp', {
        fullName: fullName.trim(),
        email: email.trim(),
      });
      setOtpValue('');
      setDevOtpHint(data.devOtp || '');
      setResendTimer(60);
    } catch (err) {
      setErrorMsg(err.message || 'Could not resend OTP.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendForgotOtp = async () => {
    if (resendTimer > 0 || submitting) return;
    setErrorMsg('');
    setSubmitting(true);
    try {
      const data = await authRequest('/forgot-password/resend-otp', {
        email: email.trim(),
      });
      setOtpValue('');
      setDevOtpHint(data.devOtp || '');
      setResendTimer(60);
    } catch (err) {
      setErrorMsg(err.message || 'Could not resend OTP.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Mobile Full-Screen Auth (< md) */}
      <MobileAuthPage
        initialMode={authMode}
        onBack={onClose}
        onSkipAsGuest={onClose}
        onAuthSuccess={(user, token) => completeAuth({ user, token })}
      />

      {/* Desktop & Tablet Split-Panel Modal (md+) */}
      <div
        className="hidden md:flex fixed inset-0 z-[100] items-center justify-center p-3 bg-slate-900/55 backdrop-blur-sm overscroll-none font-inter animate-in fade-in duration-150 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-heading"
      >
        <div className="relative w-full max-w-[760px] md:min-h-[520px] max-h-[92vh] bg-transparent rounded-[16px] shadow-2xl overflow-hidden flex flex-col md:flex-row touch-auto my-auto">
        {/* ==================== LEFT BRANDING PANEL ==================== */}
        <div
          className="relative w-full md:w-[41%] flex-shrink-0 px-5 py-4 md:px-6 md:py-5 text-white flex flex-col justify-between overflow-hidden"
          style={{
            background:
              'linear-gradient(155deg, #0055D4 0%, #0E7BE8 55%, #2EB8FA 100%)',
          }}
        >
          {/* Decorative background circles & subtle cross */}
          <div className="pointer-events-none absolute -top-4 -right-14 w-52 h-52 rounded-full bg-white/10 flex items-center justify-center">
            <span className="text-white/15 text-4xl font-bold select-none leading-none -translate-x-5 -translate-y-4">
              +
            </span>
          </div>
          <div className="pointer-events-none absolute -bottom-16 -right-12 w-56 h-56 rounded-full bg-white/10" />

          {/* Top Brand + Headline */}
          <div className="relative z-10">
            <div className="mb-3 md:mb-5 select-none">
              <img
                src="/assets/img/sabka-doctor-logo-transparent 1.png"
                alt="Sabka Doctor"
                className="h-9 md:h-10 w-auto object-contain"
              />
            </div>

            <h2
              id="auth-modal-heading"
              className="text-[20px] md:text-[23px] font-bold leading-[1.2] tracking-tight text-white"
            >
              {forgotMode ? (
                'Forgot password?'
              ) : authMode === 'login' ? (
                <>
                  Login to
                  <br />
                  Sabka Doctor
                </>
              ) : (
                <>
                  Create an
                  <br />
                  Account
                </>
              )}
            </h2>

            <p className="mt-2 text-[12.5px] leading-relaxed text-blue-50/90 max-w-[230px]">
              {forgotMode
                ? 'Verify your email with an OTP and set a new password.'
                : 'Access your doctor consultations and medical prescriptions'}
            </p>
          </div>

          {/* Bottom Trust Card & Note */}
          <div className="relative z-10 mt-4 md:mt-0">
            <div className="bg-white rounded-2xl p-2.5 shadow-lg flex items-center gap-3 text-left">
              <div className="w-9 h-9 rounded-full bg-[#EDF3FE] flex items-center justify-center flex-shrink-0">
                <img
                  src="/icons/Patient Icon Background.svg"
                  alt=""
                  className="w-9 h-9"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[12.5px] font-bold text-[#0A1D37] leading-tight">
                  For Patients
                </p>
                <p className="text-[10.5px] text-[#64748B] mt-0.5 leading-snug">
                  Consult trusted doctors, anytime.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-2.5 text-white/95 text-[11px] font-medium">
              <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Trusted by thousands of patients &amp; doctors</span>
            </div>
          </div>
        </div>

        {/* ==================== RIGHT FORM PANEL ==================== */}
        <div className="relative w-full md:w-[59%] bg-white px-5 py-4 md:px-7 md:py-4 flex flex-col justify-between overflow-hidden">
          {/* Top Header Row: Centered Pill Tabs + Aligned Close Button */}
          {!forgotMode ? (
            <div className="flex items-center justify-between gap-2">
              <div className="hidden sm:block w-8 shrink-0" aria-hidden="true" />
              <div className="flex-1 flex justify-center">
                <div className="w-full max-w-[300px] flex items-center p-1 rounded-full bg-[#EFF4FF]">
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className={`flex-1 py-1.5 px-3 rounded-full text-[12.5px] font-bold flex items-center justify-center gap-1.5 transition-all ${authMode === 'login'
                    ? 'text-white shadow-[0_6px_16px_rgba(14,123,232,0.35)]'
                    : 'text-[#1E293B] hover:text-[#0055D4]'
                    }`}
                  style={
                    authMode === 'login'
                      ? {
                        background:
                          'linear-gradient(90deg, #0066E6 0%, #24A0F8 100%)',
                      }
                      : undefined
                  }
                >
                  <img
                    src="/icons/Login Icon.svg"
                    alt=""
                    className={`w-4 h-4 ${authMode === 'login' ? '' : 'brightness-0 opacity-75'
                      }`}
                  />
                  <span>Login</span>
                </button>

                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className={`flex-1 py-1.5 px-3 rounded-full text-[12.5px] font-bold flex items-center justify-center gap-1.5 transition-all ${authMode === 'signup'
                    ? 'text-white shadow-[0_6px_16px_rgba(14,123,232,0.35)]'
                    : 'text-[#1E293B] hover:text-[#0055D4]'
                    }`}
                  style={
                    authMode === 'signup'
                      ? {
                        background:
                          'linear-gradient(90deg, #0066E6 0%, #24A0F8 100%)',
                      }
                      : undefined
                  }
                >
                  <img
                    src="/icons/Sign Up Icon.svg"
                    alt=""
                    className={`w-4 h-4 ${authMode === 'signup' ? 'brightness-0 invert' : ''
                      }`}
                  />
                  <span>Sign Up</span>
                </button>
              </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-white border border-slate-200/80 shadow-sm hover:bg-slate-50 flex items-center justify-center transition-colors shrink-0"
              >
                <img src="/icons/Close Icon.svg" alt="" className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0059D6]">
                  Reset Password
                </p>
                <h3 className="text-[18px] font-bold text-[#0A1D37] mt-0.5">
                  {forgotStep === 'email'
                    ? 'Enter your registered email'
                    : forgotStep === 'otp'
                      ? 'Verify your email'
                      : forgotStep === 'password'
                        ? 'Set your new password'
                        : 'All set!'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-white border border-slate-200/80 shadow-sm hover:bg-slate-50 flex items-center justify-center transition-colors shrink-0"
              >
                <img src="/icons/Close Icon.svg" alt="" className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Error Banner */}
          {errorMsg && (
            <div
              role="alert"
              className="mt-2 px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[12px] font-medium"
            >
              {errorMsg}
            </div>
          )}

          {/* Active Form Body */}
          <div className="flex-1 min-h-0 overflow-y-auto pt-3 pb-2 flex flex-col">
            {forgotMode ? (
              /* ==================== FORGOT PASSWORD FORM ==================== */
              <div>
                <form onSubmit={handleSubmit} className="space-y-3">
                  {forgotStep === 'email' && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[12px] font-bold text-[#1E293B] mb-1">
                          Email ID
                        </label>
                        <div className="relative">
                          <img
                            src="/icons/Email Icon.svg"
                            alt=""
                            className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                          />
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your registered email"
                            className="w-full pl-11 pr-4 py-2.5 text-[13px] text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6]"
                          />
                        </div>
                      </div>

                      <CaptchaBox
                        onCheckedChange={setCaptchaChecked}
                        onTokenChange={setCaptchaToken}
                        refreshSignal={captchaRefresh}
                      />
                    </div>
                  )}

                  {forgotStep === 'otp' && (
                    <div className="space-y-4 text-center pt-1">
                      <div className="w-12 h-12 rounded-2xl bg-[#EDF3FE] border border-[#C7DCFA] flex items-center justify-center mx-auto">
                        <KeyRound className="w-5 h-5 text-[#0059D6]" />
                      </div>

                      <div>
                        <p className="text-[13px] text-[#64748B] leading-relaxed">
                          Enter the 6-digit verification code sent to
                          <br />
                          <span className="font-bold text-[#0A1D37]">{email}</span>
                        </p>
                        {devOtpHint && (
                          <p className="text-[11px] font-semibold text-[#0059D6] mt-1">
                            Dev OTP: {devOtpHint}
                          </p>
                        )}
                      </div>

                      <OtpInputBoxes value={otpValue} onChange={setOtpValue} />

                      <div className="flex items-center justify-between text-[12.5px]">
                        <button
                          type="button"
                          onClick={() => {
                            setForgotStep('email');
                            setOtpValue('');
                            setErrorMsg('');
                          }}
                          className="font-semibold text-[#0059D6] hover:underline"
                        >
                          &larr; Change email
                        </button>

                        {resendTimer > 0 ? (
                          <span className="text-[#64748B] font-medium">
                            Resend in {resendTimer}s
                          </span>
                        ) : (
                          <button
                            type="button"
                            disabled={submitting}
                            onClick={handleResendForgotOtp}
                            className="font-semibold text-[#0059D6] hover:underline disabled:opacity-60"
                          >
                            Resend OTP
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {forgotStep === 'password' && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[12px] font-bold text-[#1E293B] mb-1">
                          New Password
                        </label>
                        <div className="relative">
                          <img
                            src="/icons/Password Icon.svg"
                            alt=""
                            className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                          />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            required
                            minLength={6}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Enter new password (min 6 chars)"
                            className="w-full pl-11 pr-11 py-2.5 text-[13px] text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6]"
                            autoFocus
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-slate-100 transition-colors"
                          >
                            <img
                              src="/icons/Show Password Button.svg"
                              alt=""
                              className={`w-4 h-4 transition-opacity ${showPassword ? 'opacity-100 brightness-50' : 'opacity-80'
                                }`}
                            />
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[12px] font-bold text-[#1E293B] mb-1">
                          Confirm Password
                        </label>
                        <div className="relative">
                          <img
                            src="/icons/Password Icon.svg"
                            alt=""
                            className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                          />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            required
                            minLength={6}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Re-enter new password"
                            className="w-full pl-11 pr-4 py-2.5 text-[13px] text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {forgotStep === 'done' && (
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-1.5">
                      <CheckCircle2 className="w-7 h-7 text-emerald-600 mx-auto" />
                      <p className="text-sm font-bold text-emerald-900">
                        Password updated successfully!
                      </p>
                      <p className="text-xs text-emerald-700">
                        You can now log in with your new password for{' '}
                        <span className="font-semibold">{email}</span>.
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || (forgotStep === 'otp' && otpValue.length !== 6)}
                    className="w-full py-2.5 px-5 rounded-full text-white font-bold text-[14px] flex items-center justify-center gap-2 shadow-[0_8px_20px_-4px_rgba(0,114,235,0.5)] hover:brightness-105 transition-all disabled:opacity-60"
                    style={{
                      background:
                        'linear-gradient(90deg, #0059D6 0%, #107CEB 52%, #2CB7FA 100%)',
                    }}
                  >
                    <span>
                      {submitting
                        ? 'Please wait...'
                        : forgotStep === 'email'
                          ? 'Send OTP'
                          : forgotStep === 'otp'
                            ? 'Verify OTP'
                            : forgotStep === 'password'
                              ? 'Reset Password'
                              : 'Back to Login'}
                    </span>
                    <img
                      src="/icons/Forward arrow.svg"
                      alt=""
                      className="w-4 h-4"
                    />
                  </button>

                  {forgotStep !== 'done' && (
                    <p className="text-center text-[12px] text-slate-600 pt-1">
                      Remembered it ?{' '}
                      <button
                        type="button"
                        onClick={() => switchMode('login')}
                        className="font-bold text-[#0059D6] hover:underline"
                      >
                        Log in
                      </button>
                    </p>
                  )}
                </form>
              </div>
            ) : authMode === 'login' ? (
              /* ==================== LOGIN FORM (EMAIL & PASSWORD ONLY) ==================== */
              <form onSubmit={handleSubmit} className="space-y-3.5 pt-3">
                <div>
                  <label className="block text-[12px] font-bold text-[#1E293B] mb-1">
                    Email ID
                  </label>
                  <div className="relative">
                    <img
                      src="/icons/Email Icon.svg"
                      alt=""
                      className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full pl-11 pr-4 py-2.5 text-[13px] text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#1E293B] mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <img
                      src="/icons/Password Icon.svg"
                      alt=""
                      className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full pl-11 pr-11 py-2.5 text-[13px] text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6] transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-slate-100 transition-colors"
                    >
                      <img
                        src="/icons/Show Password Button.svg"
                        alt=""
                        className={`w-4 h-4 transition-opacity ${showPassword ? 'opacity-100 brightness-50' : 'opacity-80'
                          }`}
                      />
                    </button>
                  </div>

                  <div className="flex justify-end mt-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setForgotMode(true);
                        setForgotStep('email');
                        setErrorMsg('');
                        setDevOtpHint('');
                        setCaptchaChecked(false);
                        setCaptchaToken('');
                        setCaptchaRefresh((prev) => prev + 1);
                      }}
                      className="text-[11.5px] font-bold text-[#0059D6] hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting || oauthLoading}
                  className="w-full py-2.5 px-5 mt-4 rounded-full text-white font-bold text-[14px] flex items-center justify-center gap-2 transition-all active:scale-[0.99] shadow-[0_8px_20px_-4px_rgba(0,114,235,0.5)] hover:brightness-105 disabled:opacity-60"
                  style={{
                    background:
                      'linear-gradient(90deg, #0059D6 0%, #107CEB 52%, #2CB7FA 100%)',
                  }}
                >
                  <span>{submitting ? 'Logging in...' : 'Login'}</span>
                  <img
                    src="/icons/Forward arrow.svg"
                    alt=""
                    className="w-4 h-4"
                  />
                </button>

                <div className="flex items-center gap-3 pt-1">
                  <span className="h-px flex-1 bg-slate-200" />
                  <span className="text-[11.5px] font-medium text-slate-400">
                    or continue with
                  </span>
                  <span className="h-px flex-1 bg-slate-200" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
            ) : otpStep ? (
              /* ==================== SIGN UP STEP 2: DEDICATED VERIFY EMAIL PAGE ==================== */
              <form onSubmit={handleSubmit} className="pt-4 pb-2 space-y-5 text-center">
                <div className="w-12 h-12 rounded-2xl bg-[#EDF3FE] border border-[#C7DCFA] flex items-center justify-center mx-auto">
                  <KeyRound className="w-5 h-5 text-[#0059D6]" />
                </div>

                <div>
                  <h3 className="text-[22px] font-bold text-[#0A1D37] leading-tight">
                    Verify your email
                  </h3>
                  <p className="text-[13px] text-[#64748B] mt-1.5 leading-relaxed">
                    Enter the 6-digit verification code sent to
                    <br />
                    <span className="font-bold text-[#0A1D37]">{email}</span>
                  </p>
                  {devOtpHint && (
                    <p className="text-[11px] font-semibold text-[#0059D6] mt-1">
                      Dev OTP: {devOtpHint}
                    </p>
                  )}
                </div>

                <OtpInputBoxes value={otpValue} onChange={setOtpValue} />

                <button
                  type="submit"
                  disabled={submitting || otpValue.length !== 6}
                  className="w-full py-2.5 px-5 rounded-full text-white font-bold text-[14px] flex items-center justify-center gap-2 transition-all active:scale-[0.99] shadow-[0_8px_20px_-4px_rgba(0,114,235,0.5)] hover:brightness-105 disabled:opacity-60"
                  style={{
                    background:
                      'linear-gradient(90deg, #0059D6 0%, #107CEB 52%, #2CB7FA 100%)',
                  }}
                >
                  <span>
                    {submitting ? 'Verifying...' : 'Verify & Complete Signup'}
                  </span>
                  <img
                    src="/icons/Forward arrow.svg"
                    alt=""
                    className="w-4 h-4"
                  />
                </button>

                <div className="flex items-center justify-between text-[12.5px] pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setOtpStep(false);
                      setOtpValue('');
                      setErrorMsg('');
                    }}
                    className="font-semibold text-[#0059D6] hover:underline"
                  >
                    &larr; Change details
                  </button>

                  {resendTimer > 0 ? (
                    <span className="text-[#64748B] font-medium">
                      Resend in {resendTimer}s
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleResendSignupOtp}
                      className="font-semibold text-[#0059D6] hover:underline disabled:opacity-60"
                    >
                      Resend OTP
                    </button>
                  )}
                </div>
              </form>
            ) : (
              /* ==================== SIGN UP (CREATE AN ACCOUNT) FORM ==================== */
              <form onSubmit={handleSubmit} className="space-y-1.5">
                <div>
                  <label className="block text-[11px] font-bold text-[#1E293B] mb-0.5">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <img
                      src="/icons/Name Icon Container.svg"
                      alt=""
                      className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <input
                      type="text"
                      required
                      disabled={otpStep}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full pl-11 pr-4 py-1.5 text-[12.5px] text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6] transition-colors disabled:bg-slate-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#1E293B] mb-0.5">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <img
                      src="/icons/Email Icon.svg"
                      alt=""
                      className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <input
                      type="email"
                      required
                      disabled={otpStep}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rahul@example.com"
                      className="w-full pl-11 pr-4 py-1.5 text-[12.5px] text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6] transition-colors disabled:bg-slate-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#1E293B] mb-0.5">
                    Mobile Number <span className="text-rose-500">*</span>
                  </label>
                  {(() => {
                    const localDigits = getIndianLocalDigits(mobileNumber);
                    const hasPhoneWarning = localDigits.length > 0 && localDigits.length !== 10;
                    const handleResendSignupOtp = async () => {
                      if (resendTimer > 0 || submitting) return;
                      setErrorMsg('');
                      setSubmitting(true);
                      try {
                        const data = await authRequest('/signup/resend-otp', {
                          fullName: fullName.trim(),
                          email: email.trim(),
                        });
                        setOtpValue('');
                        setDevOtpHint(data.devOtp || '');
                        setResendTimer(60);
                      } catch (err) {
                        setErrorMsg(err.message || 'Could not resend OTP.');
                      } finally {
                        setSubmitting(false);
                      }
                    };

                    const handleResendForgotOtp = async () => {
                      if (resendTimer > 0 || submitting) return;
                      setErrorMsg('');
                      setSubmitting(true);
                      try {
                        const data = await authRequest('/forgot-password/resend-otp', {
                          email: email.trim(),
                        });
                        setOtpValue('');
                        setDevOtpHint(data.devOtp || '');
                        setResendTimer(60);
                      } catch (err) {
                        setErrorMsg(err.message || 'Could not resend OTP.');
                      } finally {
                        setSubmitting(false);
                      }
                    };

                    return (
                      <>
                        <div
                          className={`flex items-center border rounded-full px-3.5 py-1.5 transition-colors bg-white ${hasPhoneWarning
                            ? 'border-rose-400 focus-within:ring-2 focus-within:ring-rose-500/20 focus-within:border-rose-500'
                            : 'border-slate-200 focus-within:ring-2 focus-within:ring-[#0066E6]/20 focus-within:border-[#0066E6]'
                            }`}
                        >
                          <img
                            src="/icons/Phone Icon Container.svg"
                            alt=""
                            className="w-4 h-4 mr-2.5 flex-shrink-0 pointer-events-none"
                          />
                          <PhoneInput
                            defaultCountry="IN"
                            countries={['IN']}
                            international
                            countryCallingCodeEditable={false}
                            disabled={otpStep}
                            value={mobileNumber}
                            onChange={(val) => setMobileNumber(val || '+91')}
                            placeholder="+91 98765 43210"
                            className="w-full flex items-center text-[13px] text-slate-800 [&_.PhoneInputCountry]:hidden [&_.PhoneInputInput]:w-full [&_.PhoneInputInput]:bg-transparent [&_.PhoneInputInput]:outline-none [&_.PhoneInputInput]:text-[13px]"
                          />
                        </div>
                        {hasPhoneWarning && (
                          <p className="mt-1 text-[11px] font-medium text-rose-600">
                            Only 10 digits allowed after +91 (entered {localDigits.length} digits).
                          </p>
                        )}
                      </>
                    );
                  })()}
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#1E293B] mb-0.5">
                    Password <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <img
                      src="/icons/Password Icon.svg"
                      alt=""
                      className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      disabled={otpStep}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a password (min 6 chars)"
                      className="w-full pl-11 pr-11 py-1.5 text-[12.5px] text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6] transition-colors disabled:bg-slate-50"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-slate-100 transition-colors"
                    >
                      <img
                        src="/icons/Show Password Button.svg"
                        alt=""
                        className={`w-4 h-4 transition-opacity ${showPassword ? 'opacity-100 brightness-50' : 'opacity-80'
                          }`}
                      />
                    </button>
                  </div>
                </div>

                {otpStep && (
                  <div>
                    <div className="flex items-center justify-between mb-0.5">
                      <label className="block text-[11.5px] font-bold text-[#1E293B]">
                        Enter Email OTP <span className="text-rose-500">*</span>
                      </label>
                      {devOtpHint && (
                        <span className="text-[11px] font-semibold text-[#0059D6]">
                          Dev OTP: {devOtpHint}
                        </span>
                      )}
                    </div>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      required
                      value={otpValue}
                      onChange={(e) => setOtpValue(e.target.value)}
                      placeholder="Enter 6-digit OTP"
                      className="w-full px-4 py-2 text-[13px] text-center tracking-[0.3em] font-bold text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6] transition-colors"
                      autoFocus
                    />
                  </div>
                )}

                <CaptchaBox
                  onCheckedChange={setCaptchaChecked}
                  onTokenChange={setCaptchaToken}
                  refreshSignal={captchaRefresh}
                />

                <button
                  type="submit"
                  disabled={submitting || oauthLoading}
                  className="w-full py-2 px-5 mt-2 rounded-full text-white font-bold text-[13.5px] flex items-center justify-center gap-2 transition-all active:scale-[0.99] shadow-[0_8px_20px_-4px_rgba(0,114,235,0.5)] hover:brightness-105 disabled:opacity-60"
                  style={{
                    background:
                      'linear-gradient(90deg, #0059D6 0%, #107CEB 52%, #2CB7FA 100%)',
                  }}
                >
                  <span>
                    {submitting
                      ? 'Please wait...'
                      : otpStep
                        ? 'Verify OTP & Create Account'
                        : 'Send OTP'}
                  </span>
                  <img
                    src="/icons/Forward arrow.svg"
                    alt=""
                    className="w-4 h-4"
                  />
                </button>

                {!otpStep && (
                  <>
                    <div className="flex items-center gap-3 pt-1">
                      <span className="h-px flex-1 bg-slate-200" />
                      <span className="text-[11.5px] font-medium text-slate-400">
                        Or
                      </span>
                      <span className="h-px flex-1 bg-slate-200" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <GoogleAuthButton
                        label="Sign Up with Google"
                        disabled={submitting || oauthLoading}
                        onLoadingChange={setOauthLoading}
                        onSuccess={completeAuth}
                        onError={setErrorMsg}
                      />
                      <AppleAuthButton
                        label="Sign Up with Apple"
                        disabled={submitting || oauthLoading}
                        onLoadingChange={setOauthLoading}
                        onSuccess={completeAuth}
                        onError={setErrorMsg}
                      />
                    </div>
                  </>
                )}
              </form>
            )}
          </div>

          {/* Bottom Switch Prompt (Social Auth removed) */}
          {!forgotMode && (
            <div className="pt-1.5 border-t border-slate-100">
              <p className="text-center text-[12px] text-slate-600">
                {authMode === 'login' ? (
                  <>
                    Don&apos;t have an account?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('signup')}
                      className="font-bold text-[#0059D6] hover:underline"
                    >
                      Sign up
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="font-bold text-[#0059D6] hover:underline"
                    >
                      Login
                    </button>
                  </>
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
    </>
  );
}
