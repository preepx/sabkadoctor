import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || '';

async function authRequest(endpoint, body) {
  let response;
  try {
    response = await fetch(`${API_BASE}/api/auth${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Cannot connect to auth server. Make sure backend is running on port 5000.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.success === false) {
    throw new Error(data.message || 'Authentication request failed.');
  }
  return data;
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
  const [mobileNumber, setMobileNumber] = useState('');
  const [otpValue, setOtpValue] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [devOtpHint, setDevOtpHint] = useState('');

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

    return () => {
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.overflow = originalBodyOverflow;
      document.body.style.paddingRight = originalBodyPaddingRight;
      document.body.style.touchAction = originalBodyTouchAction;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const switchMode = (mode) => {
    setAuthMode(mode);
    setForgotMode(false);
    setForgotStep('email');
    setOtpStep(false);
    setOtpValue('');
    setNewPassword('');
    setShowPassword(false);
    setErrorMsg('');
    setDevOtpHint('');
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
    setMobileNumber('');
    setOtpValue('');
    setOtpStep(false);
    setForgotMode(false);
    setForgotStep('email');
    setShowPassword(false);
    setErrorMsg('');
    setDevOtpHint('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || submitting) return;

    setErrorMsg('');
    setSubmitting(true);

    try {
      if (forgotMode) {
        if (forgotStep === 'email') {
          const data = await authRequest('/forgot-password/send-otp', {
            email: cleanEmail,
          });
          setOtpValue('');
          setDevOtpHint(data.devOtp || '');
          setForgotStep('otp');
          return;
        }

        if (forgotStep === 'otp') {
          await authRequest('/forgot-password/reset', {
            email: cleanEmail,
            otp: otpValue.trim(),
            newPassword,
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
          mobileNumber: mobileNumber.trim(),
        });
        setOtpValue('');
        setDevOtpHint(data.devOtp || '');
        setOtpStep(true);
        return;
      }

      const data = await authRequest('/signup/verify-otp', {
        fullName: fullName.trim(),
        email: cleanEmail,
        mobileNumber: mobileNumber.trim(),
        otp: otpValue.trim(),
      });
      completeAuth(data);
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSocialAuth = async (provider) => {
    if (submitting) return;
    setErrorMsg('');
    setSubmitting(true);
    try {
      const data = await authRequest('/social', { provider });
      completeAuth(data);
    } catch (err) {
      setErrorMsg(err.message || 'Social sign-in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-sm overscroll-none font-inter animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-heading"
    >
      <div className="relative w-full max-w-[760px] md:h-[505px] bg-white rounded-[24px] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-200/70 touch-auto">
        {/* ==================== LEFT BRANDING PANEL ==================== */}
        <div
          className="relative w-full md:w-[42%] flex-shrink-0 px-6 py-5 md:p-7 text-white flex flex-col justify-between overflow-hidden"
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
            <div className="flex items-center gap-2.5 mb-5 md:mb-7 select-none">
              <img
                src="/icons/Healthcare symbol.svg"
                alt="Sabka Doctor"
                className="w-8 h-8 flex-shrink-0 drop-shadow-sm"
              />
              <span className="text-[18px] font-extrabold tracking-tight leading-none">
                <span className="text-white">Sabka </span>
                <span className="text-[#16C79A]">Doctor</span>
              </span>
            </div>

            <h2
              id="auth-modal-heading"
              className="text-[22px] md:text-[26px] font-bold leading-[1.2] tracking-tight text-white"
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
            <p className="text-[12.5px] text-white/90 mt-2.5 leading-relaxed max-w-[240px]">
              {forgotMode
                ? "Enter your registered e-mail and we'll send OTP"
                : 'Access your doctor consultations and medical prescriptions'}
            </p>
          </div>

          {/* Bottom Patient Info Card + Trust Badge (Desktop) */}
          <div className="relative z-10 hidden md:block mt-6">
            <div className="bg-white rounded-2xl p-3.5 shadow-lg flex items-center gap-3">
              <img
                src="/icons/Patient Icon Background.svg"
                alt=""
                className="w-10 h-10 flex-shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[13.5px] font-bold text-[#0F172A] leading-tight">
                  For Patients
                </p>
                <p className="text-[11.5px] text-slate-500 mt-0.5 leading-snug">
                  Consult trusted doctors, anytime.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-3.5 text-white/95 text-[11.5px] font-medium">
              <ShieldCheck className="w-4 h-4 flex-shrink-0" />
              <span>Trusted by thousands of patients &amp; doctors</span>
            </div>
          </div>
        </div>

        {/* ==================== RIGHT FORM PANEL ==================== */}
        <div className="relative w-full md:w-[58%] bg-white px-6 py-4 md:px-8 md:py-5 flex flex-col justify-between overflow-hidden">
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-white border border-slate-200/80 shadow-sm hover:bg-slate-50 flex items-center justify-center transition-colors"
          >
            <img src="/icons/Close Icon.svg" alt="" className="w-4 h-4" />
          </button>

          {/* Segmented Pill Tabs (hidden in Forgot Password mode) */}
          {!forgotMode ? (
            <div className="pr-8 flex justify-center">
              <div className="w-full max-w-[300px] flex items-center p-1 rounded-full bg-[#EFF4FF]">
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className={`flex-1 py-1.5 px-3 rounded-full text-[13px] font-bold flex items-center justify-center gap-1.5 transition-all duration-200 ${
                    authMode === 'login'
                      ? 'text-white shadow-md'
                      : 'text-[#1E293B] hover:text-[#0059D6]'
                  }`}
                  style={
                    authMode === 'login'
                      ? {
                          background:
                            'linear-gradient(90deg, #0059D6 0%, #24A5F5 100%)',
                        }
                      : undefined
                  }
                >
                  <img
                    src="/icons/Login Icon.svg"
                    alt=""
                    className={`w-4 h-4 ${
                      authMode === 'login' ? '' : 'brightness-0 opacity-75'
                    }`}
                  />
                  <span>Login</span>
                </button>

                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className={`flex-1 py-1.5 px-3 rounded-full text-[13px] font-bold flex items-center justify-center gap-1.5 transition-all duration-200 ${
                    authMode === 'signup'
                      ? 'text-white shadow-md'
                      : 'text-[#1E293B] hover:text-[#0059D6]'
                  }`}
                  style={
                    authMode === 'signup'
                      ? {
                          background:
                            'linear-gradient(90deg, #0059D6 0%, #24A5F5 100%)',
                        }
                      : undefined
                  }
                >
                  <img
                    src="/icons/Sign Up Icon.svg"
                    alt=""
                    className={`w-4 h-4 ${
                      authMode === 'signup' ? 'brightness-0 invert' : ''
                    }`}
                  />
                  <span>Sign Up</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="pr-8">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-700 hover:text-[#0059D6] transition-colors"
              >
                <img
                  src="/icons/Forward arrow.svg"
                  alt=""
                  className="w-3.5 h-3.5 rotate-180 brightness-0 opacity-75"
                />
                <span>Back to login</span>
              </button>
            </div>
          )}

          {/* Middle Form Area */}
          <div
            className={`flex-1 flex flex-col ${
              forgotMode ? 'justify-start pt-4' : 'justify-center my-1.5'
            }`}
          >
            {errorMsg && (
              <p className="mb-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[11px] font-medium text-rose-600 text-center truncate">
                {errorMsg}
              </p>
            )}

            {forgotMode ? (
              <div>
                <h3 className="text-[20px] font-bold text-[#0F172A] leading-tight">
                  Forgot password ?
                </h3>
                <p className="text-[12.5px] text-slate-500 mt-1">
                  Enter your registered e-mail and we&apos;ll send OTP
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                  {forgotStep === 'email' && (
                    <div>
                      <label className="block text-[12px] font-bold text-[#1E293B] mb-1.5">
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
                  )}

                  {forgotStep === 'otp' && (
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="block text-[12px] font-bold text-[#1E293B]">
                            Enter OTP{' '}
                            {devOtpHint && (
                              <span className="text-[#0059D6] font-semibold">
                                (Dev OTP: {devOtpHint})
                              </span>
                            )}
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              setForgotStep('email');
                              setErrorMsg('');
                              setDevOtpHint('');
                            }}
                            className="text-[11px] font-semibold text-[#0059D6] hover:underline"
                          >
                            Change email
                          </button>
                        </div>
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={6}
                          required
                          value={otpValue}
                          onChange={(e) => setOtpValue(e.target.value)}
                          placeholder="******"
                          className="w-full px-4 py-2 text-center tracking-[0.35em] text-base font-bold text-slate-900 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6]"
                          autoFocus
                        />
                      </div>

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
                            placeholder="Enter new password"
                            className="w-full pl-11 pr-11 py-2 text-[13px] text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={
                              showPassword ? 'Hide password' : 'Show password'
                            }
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-slate-100 transition-colors"
                          >
                            <img
                              src="/icons/Show Password Button.svg"
                              alt=""
                              className={`w-4 h-4 transition-opacity ${
                                showPassword
                                  ? 'opacity-100 brightness-50'
                                  : 'opacity-80'
                              }`}
                            />
                          </button>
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
                    disabled={submitting}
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
              /* ==================== LOGIN FORM ==================== */
              <form onSubmit={handleSubmit} className="space-y-3">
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
                      aria-label={
                        showPassword ? 'Hide password' : 'Show password'
                      }
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-slate-100 transition-colors"
                    >
                      <img
                        src="/icons/Show Password Button.svg"
                        alt=""
                        className={`w-4 h-4 transition-opacity ${
                          showPassword
                            ? 'opacity-100 brightness-50'
                            : 'opacity-80'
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
                      }}
                      className="text-[11.5px] font-bold text-[#0059D6] hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 px-5 rounded-full text-white font-bold text-[14px] flex items-center justify-center gap-2 transition-all active:scale-[0.99] shadow-[0_8px_20px_-4px_rgba(0,114,235,0.5)] hover:brightness-105 disabled:opacity-60"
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
              </form>
            ) : (
              /* ==================== SIGN UP (CREATE AN ACCOUNT) FORM ==================== */
              <form
                onSubmit={handleSubmit}
                className={otpStep ? 'space-y-1.5' : 'space-y-2.5'}
              >
                <div>
                  <label className="block text-[11.5px] font-bold text-[#1E293B] mb-0.5">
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
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className={`w-full pl-11 pr-4 text-[13px] text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6] transition-colors ${
                        otpStep ? 'py-1.5' : 'py-2'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11.5px] font-bold text-[#1E293B] mb-0.5">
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rahul@example.com"
                      className={`w-full pl-11 pr-4 text-[13px] text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6] transition-colors ${
                        otpStep ? 'py-1.5' : 'py-2'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11.5px] font-bold text-[#1E293B] mb-0.5">
                    Mobile Number (Optional)
                  </label>
                  <div className="relative flex items-center border border-slate-200 rounded-full focus-within:ring-2 focus-within:ring-[#0066E6]/20 focus-within:border-[#0066E6] transition-colors">
                    <img
                      src="/icons/Phone Icon Container.svg"
                      alt=""
                      className="w-4 h-4 ml-4 flex-shrink-0 pointer-events-none"
                    />
                    <span className="pl-2.5 pr-2.5 text-[13px] font-bold text-[#0059D6] border-r border-slate-200 select-none">
                      +91
                    </span>
                    <input
                      type="tel"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="98765 43210"
                      className={`w-full px-3 text-[13px] text-slate-800 placeholder:text-slate-400 bg-transparent rounded-r-full focus:outline-none ${
                        otpStep ? 'py-1.5' : 'py-2'
                      }`}
                    />
                  </div>
                </div>

                {otpStep && (
                  <div>
                    <div className="flex items-center justify-between mb-0.5">
                      <label className="block text-[11.5px] font-bold text-[#1E293B]">
                        Enter Your OTP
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
                      placeholder="******"
                      className="w-full px-4 py-1.5 text-[13px] tracking-widest text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6] transition-colors"
                      autoFocus
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full px-5 rounded-full text-white font-bold text-[14px] flex items-center justify-center gap-2 transition-all active:scale-[0.99] shadow-[0_8px_20px_-4px_rgba(0,114,235,0.5)] hover:brightness-105 disabled:opacity-60 ${
                    otpStep ? 'py-2 mt-1' : 'py-2.5'
                  }`}
                  style={{
                    background:
                      'linear-gradient(90deg, #0059D6 0%, #107CEB 52%, #2CB7FA 100%)',
                  }}
                >
                  <span>
                    {submitting
                      ? 'Please wait...'
                      : otpStep
                      ? 'Verify OTP'
                      : 'Send OTP'}
                  </span>
                  <img
                    src="/icons/Forward arrow.svg"
                    alt=""
                    className="w-4 h-4"
                  />
                </button>
              </form>
            )}
          </div>

          {/* Bottom Social Auth & Switch Prompt (hidden in Forgot Password mode) */}
          {!forgotMode && (
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <div className="flex-1 h-px bg-slate-200" />
                <span className="text-[11.5px] text-slate-500 font-medium">
                  {authMode === 'login' ? 'or continue with' : 'Or'}
                </span>
                <div className="flex-1 h-px bg-slate-200" />
              </div>

              <div className="grid grid-cols-2 gap-3 mb-2.5">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => handleSocialAuth('google')}
                  className="py-2 px-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-[12.5px] font-semibold text-[#1E293B] flex items-center justify-center gap-2 transition-colors whitespace-nowrap disabled:opacity-60"
                >
                  <img
                    src="/icons/Google Logo.svg"
                    alt=""
                    className="w-4 h-4 flex-shrink-0"
                  />
                  <span>
                    {authMode === 'login' ? 'Google' : 'Sign Up with Google'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => handleSocialAuth('apple')}
                  className="py-2 px-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-[12.5px] font-semibold text-[#1E293B] flex items-center justify-center gap-2 transition-colors whitespace-nowrap disabled:opacity-60"
                >
                  <img
                    src="/icons/Apple Logo.svg"
                    alt=""
                    className="w-4 h-4 flex-shrink-0"
                  />
                  <span>
                    {authMode === 'login' ? 'Apple' : 'Sign Up with Apple'}
                  </span>
                </button>
              </div>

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
  );
}
