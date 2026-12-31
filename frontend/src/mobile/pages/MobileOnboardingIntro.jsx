import React from 'react';

const INTRO_FEATURES = [
  {
    icon: '/mobile-assets/Container (3).svg',
    title: 'Instant Video Consult',
    subtitle: 'Connect with verified specialists in ~45s',
  },
  {
    icon: '/mobile-assets/Container (4).svg',
    title: 'Book Clinic Slots',
    subtitle: 'Zero waiting queues at nearby clinics',
  },
  {
    icon: '/mobile-assets/Container (5).svg',
    title: 'Digital Prescriptions',
    subtitle: '7-day free follow-up chat & saved records',
  },
];

export default function MobileOnboardingIntro({
  onLoginClick,
  onSignupClick,
  onSkip,
}) {
  return (
    <div className="md:hidden fixed inset-0 z-50 bg-white overflow-y-auto font-inter">
      <div className="min-h-[100dvh] max-w-md mx-auto px-4 pt-3 pb-4 flex flex-col justify-between">
        <div>
          {/* Top Status Bar */}
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="px-3 py-1 rounded-full bg-[#2B3445] text-white text-[11.5px] font-semibold inline-flex items-center gap-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
              <span>3,440+ Online</span>
            </span>

            <button
              type="button"
              onClick={onSkip}
              className="px-3.5 py-1 rounded-full bg-white border border-[#DCE6F2] text-[#0F172A] text-[12px] font-semibold hover:bg-slate-50 transition-colors"
            >
              Skip
            </button>
          </div>

          {/* Blue Gradient Hero Card with Curved Wave Bottom */}
          <div
            className="relative rounded-[18px] px-4 pt-3.5 pb-7 text-white overflow-hidden shadow-[0_10px_24px_rgba(14,123,232,0.20)]"
            style={{
              background:
                'linear-gradient(155deg, #0055D4 0%, #0E7BE8 55%, #2EB8FA 100%)',
            }}
          >
            {/* Decorative circles & plus */}
            <div className="pointer-events-none absolute -top-6 -right-10 w-40 h-40 rounded-full bg-white/10 flex items-center justify-center">
              <span className="text-white/15 text-4xl font-bold select-none -translate-x-4 translate-y-4">
                +
              </span>
            </div>

            {/* Logo & Doctor Avatars */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <img
                src="/assets/img/sabka-doctor-logo-transparent 1.png"
                alt="Sabka Doctor"
                className="h-7 w-auto object-contain"
              />
              <img
                src="/mobile-assets/Container.png"
                alt="Verified Doctors"
                className="h-8 w-auto object-contain shrink-0"
              />
            </div>

            <h1 className="relative z-10 mt-3 text-[19px] sm:text-[21px] font-extrabold leading-tight tracking-[-0.02em] text-white">
              Healthcare that comes to you
            </h1>
            <p className="relative z-10 mt-1.5 text-[12px] leading-snug text-blue-50/95 max-w-[290px]">
              Instant video consults, clinic bookings, and digital prescriptions
              in one place.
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

          {/* 3 Feature Cards */}
          <div className="mt-3 space-y-2">
            {INTRO_FEATURES.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-[14px] border border-[#E2ECF5] px-3.5 py-2.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-full bg-[#F1F6FD] flex items-center justify-center shrink-0">
                  <img
                    src={item.icon}
                    alt=""
                    className="w-5 h-5 object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="text-[13.5px] font-bold text-[#0B7CE6] leading-tight">
                    {item.title}
                  </h2>
                  <p className="text-[11.5px] text-[#475569] mt-0.5 leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Auth & Guest Actions */}
        <div className="mt-4 space-y-2 text-center">
          <button
            type="button"
            onClick={onLoginClick}
            className="w-full py-2.5 sm:py-3 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[14px] font-bold shadow-[0_6px_18px_rgba(14,133,242,0.28)] active:scale-[0.98] transition-transform"
          >
            Log in
          </button>

          <button
            type="button"
            onClick={onSignupClick}
            className="w-full py-2.5 sm:py-3 rounded-full bg-white border border-[#DCE6F2] text-[#0B7CE6] text-[14px] font-bold hover:bg-slate-50 active:scale-[0.98] transition-all"
          >
            Create account
          </button>

          <button
            type="button"
            onClick={onSkip}
            className="pt-0.5 pb-1 text-[12.5px] font-bold text-[#0F172A] hover:text-[#0B7CE6] transition-colors"
          >
            Continue as guest
          </button>
        </div>
      </div>
    </div>
  );
}
