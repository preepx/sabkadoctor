import React from 'react';

/**
 * Reusable trust stat card for the Verified Doctor Booking section.
 */
export default function TrustStatCard({
  iconSrc,
  isFullTile = false,
  tileBg = 'bg-[#EDF5FF]',
  value,
  label,
  description,
}) {
  return (
    <div className="bg-white rounded-[16px] border border-[#E2ECF5] shadow-[0_4px_16px_rgba(15,23,42,0.03)] px-2.5 sm:px-5 py-3 sm:py-4 flex items-center gap-2 sm:gap-4">
      {isFullTile ? (
        <img src={iconSrc} alt="" className="w-8 h-8 sm:w-[42px] sm:h-[42px] shrink-0" />
      ) : (
        <div className={`w-8 h-8 sm:w-[42px] sm:h-[42px] rounded-[10px] sm:rounded-[14px] ${tileBg} flex items-center justify-center shrink-0`}>
          <img src={iconSrc} alt="" className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px]" />
        </div>
      )}

      <div className="min-w-0">
        <div className="text-[15px] sm:text-[20px] font-bold text-[#0A1D37] leading-tight">
          {value}
        </div>
        <div className="text-[11px] sm:text-[13px] font-semibold text-[#0A1D37] mt-0.5 truncate">
          {label}
        </div>
        <div className="text-[11px] text-[#64748B] mt-0.5 truncate hidden sm:block">
          {description}
        </div>
      </div>
    </div>
  );
}
