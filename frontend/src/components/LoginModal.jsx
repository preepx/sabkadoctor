import React, { useState, useEffect, useRef } from 'react';
import { X, Mail, User, Phone, ArrowRight, ShieldCheck } from 'lucide-react';

const formatNameFromEmail = (email) => {
  const local = (email || '').split('@')[0];
  if (!local) return 'Rahul Sharma';
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
};

export default function LoginModal({
  isOpen,
  onClose,
  authMode,
  setAuthMode,
  onLoginSuccess,
}) {
  const [loginEmail, setLoginEmail] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) {
      setOtpStep(false);
      setOtpValue('');
      return;
    }

    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalBodyPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOtpStep(false);
        setOtpValue('');
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.overflow = originalBodyOverflow;
      document.body.style.paddingRight = originalBodyPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleModeSwitch = (mode) => {
    setAuthMode(mode);
    setOtpStep(false);
    setOtpValue('');
  };

  const handleClose = () => {
    setOtpStep(false);
    setOtpValue('');
    onClose();
  };

  const activeEmail =
    authMode === 'login' ? loginEmail.trim() : signupEmail.trim();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!activeEmail) return;
    if (authMode === 'signup' && !signupName.trim()) return;

    if (!otpStep) {
      setOtpStep(true);
      return;
    }

    const cleanPhone = signupPhone.trim();
    const userData = {
      name:
        authMode === 'signup'
          ? signupName.trim()
          : formatNameFromEmail(activeEmail),
      email: activeEmail,
      phone: cleanPhone
        ? cleanPhone.startsWith('+91')
          ? cleanPhone
          : `+91 ${cleanPhone}`
        : '',
      isLoggedIn: true,
      loginTime: new Date().toISOString(),
    };

    onLoginSuccess(userData);
    setLoginEmail('');
    setSignupName('');
    setSignupEmail('');
    setSignupPhone('');
    setOtpStep(false);
    setOtpValue('');
  };

  const handleDemoLogin = () => {
    const userData = {
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      email: 'rahul.sharma@example.com',
      isLoggedIn: true,
      loginTime: new Date().toISOString(),
    };
    onLoginSuccess(userData);
    setOtpStep(false);
    setOtpValue('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm overscroll-none animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="relative w-full max-w-[420px] h-[525px] flex flex-col bg-white rounded-[24px] shadow-2xl overflow-hidden border border-slate-200/80">
        {/* ================= BLUE WAVE HEADER ================= */}
        <div
          className="relative flex-shrink-0 px-6 pt-4 pb-7 text-white overflow-hidden"
          style={{
            background:
              'linear-gradient(125deg, #0052D4 0%, #0975E6 52%, #2DB6FA 100%)',
          }}
        >
          {/* Decorative soft overlapping circles & faint plus */}
          <div className="pointer-events-none absolute -top-12 -right-8 w-40 h-40 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute top-2 right-6 w-32 h-32 rounded-full bg-white/10 flex items-center justify-center">
            <span className="text-white/20 text-3xl font-bold select-none leading-none">
              +
            </span>
          </div>

          {/* Top Bar: Brand Logo + Close Button */}
          <div className="relative z-10 flex items-center justify-between mb-2.5">
            {/* Sabka Doctor Care Heart Logo */}
            <div className="flex items-center gap-2 select-none">
              <svg
                width="32"
                height="28"
                viewBox="0 0 48 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="flex-shrink-0 drop-shadow-sm"
              >
                <path
                  d="M24 2V10M20 6H28"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx="13.5" cy="14" r="3.8" fill="#FFFFFF" />
                <path
                  d="M6.5 22.5C6.5 19.2 9.4 17.5 12.2 19.2C16.2 21.6 19.8 28.2 24 37.5C14.5 32.8 6.5 28.2 6.5 22.5Z"
                  fill="#FFFFFF"
                />
                <circle cx="34.5" cy="14" r="3.8" fill="#10B981" />
                <path
                  d="M41.5 22.5C41.5 19.2 38.6 17.5 35.8 19.2C31.8 21.6 28.2 28.2 24 37.5C33.5 32.8 41.5 28.2 41.5 22.5Z"
                  fill="#10B981"
                />
              </svg>

              <span className="text-[18px] font-extrabold tracking-tight leading-none">
                <span className="text-white">Sabka </span>
                <span className="text-[#16C79A]">Doctor</span>
              </span>
            </div>

            {/* White Circular Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close login modal"
              className="w-7 h-7 rounded-full bg-white text-[#0059D6] hover:bg-sky-50 shadow-md flex items-center justify-center transition-transform active:scale-95"
            >
              <X className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>

          {/* Header Title & Subtitle */}
          <div className="relative z-10">
            <h3
              id="auth-modal-title"
              className="font-extrabold text-[19px] leading-snug text-white tracking-tight"
            >
              {authMode === 'login'
                ? 'Login to Sabka Doctor'
                : 'Create an Account'}
            </h3>
            <p className="text-[11.5px] text-white/90 mt-0.5 leading-snug">
              Access your doctor consultations and medical prescriptions
            </p>
          </div>

          {/* Smooth White Bottom Wave */}
          <svg
            viewBox="0 0 430 34"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 right-0 w-full h-5 pointer-events-none block"
          >
            <path
              d="M0 10C115 32 275 2 430 9V34H0V10Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>

        {/* ================= MODAL BODY (NON-SCROLLABLE, FIXED SIZE) ================= */}
        <div className="flex-1 flex flex-col px-6 pt-1.5 pb-4 bg-white overflow-hidden">
          {/* Pill Segmented Tab Switcher */}
          <div className="flex-shrink-0 flex items-center p-1 rounded-full bg-[#EEF3FF]">
            <button
              type="button"
              onClick={() => handleModeSwitch('login')}
              className={`flex-1 py-1.5 text-[13px] font-bold rounded-full transition-all duration-200 ${
                authMode === 'login'
                  ? 'bg-white text-[#0059D6] shadow-sm border border-[#C6DAFF]'
                  : 'text-[#334155] hover:text-[#0F172A] border border-transparent'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('signup')}
              className={`flex-1 py-1.5 text-[13px] font-bold rounded-full transition-all duration-200 ${
                authMode === 'signup'
                  ? 'bg-white text-[#0059D6] shadow-sm border border-[#C6DAFF]'
                  : 'text-[#334155] hover:text-[#0F172A] border border-transparent'
              }`}
            >
              Sign Up
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            {/* Auth Form */}
            <form
              onSubmit={handleSubmit}
              className={authMode === 'login' && !otpStep ? 'space-y-3.5' : 'space-y-2'}
            >
              {!otpStep ? (
                <>
                  {authMode === 'signup' && (
                    <div>
                      <label className="block text-[11.5px] font-bold text-[#1E293B] mb-1">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          required
                          value={signupName}
                          onChange={(e) => setSignupName(e.target.value)}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full pl-10 pr-3.5 py-1.5 text-[13px] text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6] transition-colors"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-[11.5px] font-bold text-[#1E293B] mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        required
                        value={authMode === 'login' ? loginEmail : signupEmail}
                        onChange={(e) =>
                          authMode === 'login'
                            ? setLoginEmail(e.target.value)
                            : setSignupEmail(e.target.value)
                        }
                        placeholder="rahul@example.com"
                        className={`w-full pl-10 pr-3.5 text-[13px] text-slate-800 placeholder:text-slate-400 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6] transition-colors ${
                          authMode === 'login' ? 'py-2.5' : 'py-1.5'
                        }`}
                      />
                    </div>
                  </div>

                  {authMode === 'signup' && (
                    <div>
                      <label className="block text-[11.5px] font-bold text-[#1E293B] mb-1">
                        Mobile Number (Optional)
                      </label>
                      <div className="relative flex items-center border border-slate-200 rounded-xl focus-within:ring-2 focus-within:ring-[#0066E6]/20 focus-within:border-[#0066E6] transition-colors">
                        <Phone className="w-4 h-4 text-slate-400 ml-3.5 flex-shrink-0 pointer-events-none" />
                        <span className="pl-2.5 pr-2.5 text-[13px] font-bold text-[#0059D6] border-r border-slate-200 select-none">
                          +91
                        </span>
                        <input
                          type="tel"
                          value={signupPhone}
                          onChange={(e) => setSignupPhone(e.target.value)}
                          placeholder="98765 43210"
                          className="w-full px-3 py-1.5 text-[13px] text-slate-800 placeholder:text-slate-400 bg-transparent rounded-r-xl focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </>
              ) : (
                /* OTP Verification Step */
                <div className="p-3.5 bg-[#F4F8FF] rounded-xl border border-[#C6DAFF] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600 truncate pr-2">
                      OTP sent to{' '}
                      <strong className="text-slate-900">{activeEmail}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setOtpStep(false);
                        setOtpValue('');
                      }}
                      className="font-semibold text-[#0059D6] hover:underline flex-shrink-0"
                    >
                      Change
                    </button>
                  </div>
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A] mb-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#0059D6]" />
                      <span>Enter 4-Digit OTP (Use: 1234)</span>
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      required
                      value={otpValue}
                      onChange={(e) => setOtpValue(e.target.value)}
                      placeholder="1234"
                      className="w-full px-3.5 py-2 text-center tracking-[0.4em] text-lg font-bold text-slate-900 bg-white border border-[#B8D0FF] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0066E6]/20 focus:border-[#0066E6]"
                      autoFocus
                    />
                  </div>
                </div>
              )}

              {/* Primary Gradient CTA Pill */}
              <button
                type="submit"
                className="w-full py-2.5 px-5 rounded-full text-white font-bold text-[14px] flex items-center justify-center gap-2 transition-all active:scale-[0.99] shadow-[0_10px_22px_-6px_rgba(0,114,235,0.55)] hover:brightness-105"
                style={{
                  background:
                    'linear-gradient(90deg, #0059D6 0%, #107CEB 52%, #2CB7FA 100%)',
                }}
              >
                <span>
                  {otpStep
                    ? authMode === 'login'
                      ? 'Verify OTP & Login'
                      : 'Verify OTP & Sign Up'
                    : 'Send OTP'}
                </span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </form>

            {/* Divider + Quick 1-Click Demo Login */}
            <div className={authMode === 'login' && !otpStep ? 'mt-4' : 'mt-2.5'}>
              <div className="flex items-center gap-3 mb-2">
                <div className="flex-1 h-px bg-slate-200" />
                <span className="text-[11.5px] text-slate-500 font-medium">Or</span>
                <div className="flex-1 h-px bg-slate-200" />
              </div>

              <div className="text-center">
                <p className="text-[11.5px] text-slate-500 mb-2">
                  Or test immediately with demo user:
                </p>
                <button
                  type="button"
                  onClick={handleDemoLogin}
                  className="w-full py-2 px-4 bg-[#F4F8FF] hover:bg-[#E7F0FF] text-[#0059D6] border border-[#BDD4FF] font-bold text-xs rounded-full transition-colors flex items-center justify-center gap-2"
                >
                  <User className="w-3.5 h-3.5 fill-[#0059D6] text-[#0059D6]" />
                  <span>1-Click Instant Demo Login (Rahul Sharma)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
