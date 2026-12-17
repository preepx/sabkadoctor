import React from 'react';

const DEFAULT_STATS = [
  {
    icon: '/herosection-assets/Verified doctors icon.svg',
    value: '999+',
    label: 'Verified Doctors',
  },
  {
    icon: '/herosection-assets/Patient satisfaction icon.svg',
    value: '4.9/5',
    label: 'Patient Satisfaction',
  },
];

/**
 * Reusable floating pill card displaying trust metrics at the bottom of the Hero Section.
 */
export default function HeroStatsPill({ stats = DEFAULT_STATS, className = '' }) {
  return (
    <div
      className={`inline-flex items-center justify-center bg-white/95 backdrop-blur-md rounded-full shadow-[0_14px_38px_rgba(15,23,42,0.10)] border border-white px-5 sm:px-9 py-3 sm:py-3.5 gap-5 sm:gap-9 ${className}`}
    >
      {stats.map((stat, idx) => (
        <React.Fragment key={stat.label}>
          {idx > 0 && <div className="h-9 w-px bg-slate-200 shrink-0" />}
          <div className="flex items-center gap-3">
            <img
              src={stat.icon}
              alt=""
              className="w-7 h-7 sm:w-[34px] sm:h-[34px] shrink-0"
            />
            <div>
              <p className="text-[16px] sm:text-[20px] font-bold text-[#0A1D37] leading-tight">
                {stat.value}
              </p>
              <p className="text-[11px] sm:text-[13px] font-medium text-[#64748B] leading-tight whitespace-nowrap">
                {stat.label}
              </p>
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
