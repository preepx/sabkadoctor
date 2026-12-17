import React from 'react';

/**
 * Floating "60s Instant slot booking" status card positioned over the hero visual.
 */
export default function InstantSlotCard({ className = '' }) {
  return (
    <div
      className={`inline-flex items-center gap-3 bg-white rounded-xl shadow-[0_10px_30px_rgba(15,23,42,0.12)] border border-slate-100 px-3.5 py-2.5 ${className}`}
    >
      <div className="bg-[#0D74E7] text-white font-bold text-[13px] px-2.5 py-1.5 rounded-lg leading-none shrink-0">
        60s
      </div>
      <div className="min-w-0">
        <p className="text-[12px] sm:text-[13px] font-bold text-[#0A1D37] leading-tight whitespace-nowrap">
          Instant slot booking
        </p>
        <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#16A34A] leading-tight mt-0.5 whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] shrink-0" />
          <span>Doctors available today</span>
        </p>
      </div>
    </div>
  );
}
