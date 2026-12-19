import React from 'react';

/**
 * Reusable centered white step card for the "How It Works" section matching the Figma design.
 */
export default function StepCard({ number, title, description }) {
  return (
    <div className="bg-white rounded-[18px] shadow-[0_12px_32px_rgba(10,29,55,0.12)] px-6 py-7 text-center flex flex-col items-center transition-transform duration-200 hover:-translate-y-0.5">
      <div className="text-[28px] sm:text-[32px] font-bold leading-none text-[#2563EB] mb-3.5">
        {number}
      </div>
      <h4 className="text-[15px] sm:text-[16px] font-bold text-[#0A1D37] leading-snug mb-2">
        {title}
      </h4>
      <p className="text-[12px] sm:text-[13px] font-normal text-[#64748B] leading-relaxed">
        {description}
      </p>
    </div>
  );
}
