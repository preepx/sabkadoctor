import React from 'react';

const STATS = [
  {
    key: 'totalBookings',
    label: 'Total bookings',
    iconBg: 'bg-[#2489EB]',
    iconSrc: '/profile-assets/Navigation Icon-1.svg',
  },
  {
    key: 'videoConsults',
    label: 'Video consults',
    iconBg: 'bg-[#15803D]',
    iconSrc: '/profile-assets/Navigation Icon-2.svg',
  },
  {
    key: 'prescriptions',
    label: 'Prescriptions',
    iconBg: 'bg-[#434978]',
    iconSrc: '/profile-assets/Navigation Icon-3.svg',
  },
];

export default function ProfileStatsRow({ counts, onStatClick }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5 mt-5">
      {STATS.map((stat) => (
        <button
          key={stat.key}
          type="button"
          onClick={() => onStatClick && onStatClick(stat.key)}
          className="bg-white rounded-[14px] px-5 py-4 shadow-[0_4px_20px_rgba(15,23,42,0.04)] border border-white/80 hover:border-[#BAE0FD] hover:shadow-[0_6px_24px_rgba(14,133,242,0.08)] transition-all flex items-center gap-4 text-left"
        >
          <div
            className={`w-11 h-11 rounded-full ${stat.iconBg} flex items-center justify-center shrink-0 shadow-sm`}
          >
            <img
              src={stat.iconSrc}
              alt=""
              className="w-[18px] h-[18px] brightness-0 invert"
            />
          </div>

          <div>
            <p className="text-[22px] font-bold text-[#0F172A] leading-tight">
              {counts[stat.key] ?? 0}
            </p>
            <p className="text-[12.5px] text-[#64748B] mt-0.5">{stat.label}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
