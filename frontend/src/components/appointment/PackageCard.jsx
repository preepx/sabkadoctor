import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Reusable health checkup package card matching the Figma design.
 */
export default function PackageCard({ pkg, onBook }) {
  const { theme } = pkg;

  return (
    <div className="bg-white rounded-[18px] border border-[#E2ECF5] shadow-[0_8px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_14px_32px_rgba(15,23,42,0.08)] transition-all duration-200 p-5 flex flex-col justify-between">
      <div>
        {/* Top Category & Savings Badges */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${theme.badgeBg} ${theme.badgeText}`}
          >
            {pkg.category}
          </span>
          <span className="bg-[#E6F7EE] text-[#15803D] text-[11px] font-bold px-2.5 py-1 rounded-full">
            {pkg.savings}
          </span>
        </div>

        {/* Icon & Package Title */}
        <div className="flex items-center gap-3.5 mb-3">
          <div className={`w-11 h-11 rounded-full ${theme.iconBg} flex items-center justify-center shrink-0`}>
            <img src={pkg.iconSrc} alt="" className="w-5 h-5 object-contain" />
          </div>
          <h4 className="text-[15px] sm:text-[16px] font-bold text-[#0A1D37] leading-snug">
            {pkg.title}
          </h4>
        </div>

        {/* Description */}
        <p className="text-[12px] sm:text-[13px] text-[#64748B] leading-relaxed mb-4">
          {pkg.description}
        </p>
      </div>

      {/* Pricing & CTA */}
      <div className="mt-auto">
        <div className="text-[11px] text-[#94A3B8] line-through mb-1">
          {pkg.originalPrice}
        </div>
        <div className="bg-[#F4F7FB] rounded-[10px] px-3.5 py-2 mb-3.5">
          <span className="text-[20px] font-bold text-[#0A1D37]">
            {pkg.price}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onBook && onBook(pkg)}
          className={`w-full py-2.5 rounded-[10px] text-white text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${theme.buttonBg}`}
        >
          <span>Book slot</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
