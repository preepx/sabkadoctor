import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function MobileOnboardingWelcome({ onGetStarted, onSkip }) {
  return (
    <div
      className="md:hidden fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center text-white overflow-hidden font-inter"
      style={{
        background:
          'linear-gradient(155deg, #0055D4 0%, #0E7BE8 55%, #2EB8FA 100%)',
      }}
    >
      {/* Decorative translucent circles & subtle cross */}
      <div className="pointer-events-none absolute -top-10 -right-16 w-64 h-64 rounded-full bg-white/10 flex items-center justify-center">
        <span className="text-white/15 text-5xl font-bold select-none leading-none -translate-x-6 translate-y-2">
          +
        </span>
      </div>
      <div className="pointer-events-none absolute -bottom-20 -right-12 w-72 h-72 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-28 -left-24 w-64 h-64 rounded-full bg-white/[0.06]" />

      {/* Center Content */}
      <div className="relative z-10 max-w-[320px] w-full flex flex-col items-center">
        {/* Sabka Doctor Logo */}
        <div className="flex items-center justify-center mb-6 select-none">
          <img
            src="/assets/img/sabka-doctor-logo-transparent 1.png"
            alt="Sabka Doctor"
            className="h-11 w-auto object-contain"
          />
        </div>

        <h1 className="text-[28px] font-extrabold leading-[1.2] tracking-[-0.02em] text-white">
          Welcome to Sabka Doctor
        </h1>

        <p className="mt-3 text-[14px] leading-relaxed text-blue-50/95">
          Your Account is ready.
          <br />
          Let&apos;s set up your profile for your first consultation
        </p>

        {/* Primary White Pill CTA */}
        <button
          type="button"
          onClick={onGetStarted}
          className="mt-8 w-full max-w-[270px] py-3.5 px-6 rounded-full bg-white text-[#0B7CE6] text-[15px] font-bold shadow-[0_10px_28px_rgba(0,40,110,0.24)] inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
        >
          <span>Get Started</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Skip for now */}
        <button
          type="button"
          onClick={onSkip}
          className="mt-5 py-1.5 px-4 text-[13.5px] font-medium text-white/90 hover:text-white transition-colors"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
