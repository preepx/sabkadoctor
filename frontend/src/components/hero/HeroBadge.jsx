import React from 'react';

/**
 * Reusable pill badge displayed above the hero headline.
 */
export default function HeroBadge({
  iconSrc = '/herosection-assets/Verified care shield.svg',
  text = 'Healthcare at Your Doorstep',
}) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C7EBFF]/90 border border-[#A5DCFA]/70 shadow-sm">
      <img src={iconSrc} alt="" className="w-[18px] h-[18px] shrink-0" />
      <span className="text-[13px] sm:text-[14px] font-semibold text-[#0B5ED7] leading-none tracking-[-0.01em]">
        {text}
      </span>
    </div>
  );
}
