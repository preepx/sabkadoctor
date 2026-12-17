import React, { useState } from 'react';
import { X, Phone, ShieldCheck, CheckCircle2 } from 'lucide-react';

/**
 * Reusable Login / Signup modal with phone & OTP verification.
 */
export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [authMode, setAuthMode] = useState('login');
  const [loginPhone, setLoginPhone] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otpValue, setOtpValue] = useState('');

  if (!isOpen) return null;

  const resetAndClose = () => {
    setOtpStep(false);
    setOtpValue('');
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!loginPhone.trim()) return;

    if (!otpStep) {
      setOtpStep(true);
      return;
    }

    const userData = {
      name: signupName.trim() || 'Rahul Sharma',
      phone: loginPhone.trim(),
      email: signupEmail.trim() || 'user@example.com',
      isLoggedIn: true,
      loginTime: new Date().toISOString(),
    };

    localStorage.setItem('meditics_user', JSON.stringify(userData));
    onAuthSuccess(userData);
    setOtpStep(false);
    setOtpValue('');
    setLoginPhone('');
    setSignupName('');
    setSignupEmail('');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 font-inter">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-md overflow-hidden relative animate-in fade-in zoom-in-95 duration-200">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[#1857D6] text-xs font-semibold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Sabka Doctor Account</span>
          </div>
          <h3 className="text-2xl font-bold text-[#0A1D37]">
            {otpStep
              ? 'Verify OTP'
              : authMode === 'login'
              ? 'Welcome Back'
              : 'Create Account'}
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            {otpStep
              ? `Enter the 4-digit OTP sent to +91 ${loginPhone}`
              : 'Access your appointments, prescriptions, and instant video consults.'}
          </p>

          {!otpStep && (
            <div className="flex rounded-xl bg-slate-100 p-1 mt-5">
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                  authMode === 'login'
                    ? 'bg-white text-[#0A1D37] shadow-sm'
                    : 'text-slate-600 hover:text-[#0A1D37]'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('signup')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                  authMode === 'signup'
                    ? 'bg-white text-[#0A1D37] shadow-sm'
                    : 'text-slate-600 hover:text-[#0A1D37]'
                }`}
              >
                Sign Up
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {!otpStep ? (
              <>
                {authMode === 'signup' && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={signupName}
                        onChange={(e) => setSignupName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1857D6]/20 focus:border-[#1857D6]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1857D6]/20 focus:border-[#1857D6]"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={loginPhone}
                      onChange={(e) => setLoginPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1857D6]/20 focus:border-[#1857D6]"
                    />
                  </div>
                </div>
              </>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  One-Time Password (any 4 digits for demo)
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otpValue}
                  onChange={(e) => setOtpValue(e.target.value)}
                  placeholder="Enter OTP (e.g. 1234)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm tracking-widest text-center font-bold focus:outline-none focus:ring-2 focus:ring-[#1857D6]/20 focus:border-[#1857D6]"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0077E6] to-[#2DA8FF] text-white font-semibold text-sm shadow-lg shadow-blue-500/25 hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
            >
              {otpStep ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verify & Continue</span>
                </>
              ) : (
                <span>Send OTP</span>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
