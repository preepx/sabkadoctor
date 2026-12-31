import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Reusable health concern card matching the Instant Online Telemedicine Figma design.
 */
export default function HealthConcernCard({ item, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect && onSelect(item.id)}
      className="group bg-white rounded-[14px] sm:rounded-[16px] border border-[#E2ECF5]/80 shadow-[0_6px_22px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_rgba(14,133,242,0.10)] hover:border-[#BAE0FD] p-2 sm:p-5 flex flex-col items-center text-center transition-all duration-200 cursor-pointer w-full"
    >
      {/* Circular Illustration + Floating Fee Pill */}
      <div className="relative flex flex-col items-center">
        <div className="w-[56px] h-[56px] sm:w-[90px] sm:h-[90px] rounded-full overflow-hidden transform transition-transform duration-200 group-hover:scale-105">
          {item.renderIcon()}
        </div>

        <span className="-mt-2.5 sm:-mt-3 relative z-10 bg-white border border-slate-200/90 shadow-sm rounded-full px-2 sm:px-3 py-0.5 text-[9.5px] sm:text-[11px] font-bold text-[#0A1D37] group-hover:border-[#0077E6]/40 group-hover:text-[#0077E6] transition-colors">
          {item.fee}
        </span>
      </div>

      {/* Concern Title */}
      <h3 className="mt-2 sm:mt-3 text-[10.5px] sm:text-[14px] font-bold text-[#0A1D37] leading-tight sm:leading-snug group-hover:text-[#0077E6] transition-colors">
        {item.title}
      </h3>

      {/* Consult now link */}
      <span className="mt-1.5 sm:mt-2 inline-flex items-center gap-0.5 sm:gap-1 text-[10px] sm:text-[12px] font-semibold text-[#1857D6]">
        <span>Consult now</span>
        <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </button>
  );
}
