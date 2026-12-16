import React from 'react';
import { Plus, Minus } from 'lucide-react';

/**
 * Reusable numbered FAQ accordion item matching the Figma design.
 */
export default function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div
      className={`rounded-[16px] transition-all duration-200 ${
        isOpen
          ? 'bg-[#F4F8FE] border-[1.5px] border-[#2E62DF]'
          : 'bg-white border border-[#E2ECF5] hover:border-[#BFD4F7]'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left"
      >
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
          <span
            className={`w-8 h-8 rounded-full text-[12px] font-bold flex items-center justify-center shrink-0 transition-colors ${
              isOpen
                ? 'bg-[#2E62DF] text-white'
                : 'bg-[#E8F0FE] text-[#2E62DF]'
            }`}
          >
            {item.number}
          </span>
          <span className="text-[14px] sm:text-[15px] font-bold text-[#0A1D37] leading-snug">
            {item.question}
          </span>
        </div>

        <span
          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
            isOpen
              ? 'text-[#2E62DF]'
              : 'bg-[#EDF3FD] text-[#2E62DF]'
          }`}
        >
          {isOpen ? (
            <Minus className="w-4 h-4 stroke-[2.5]" />
          ) : (
            <Plus className="w-4 h-4 stroke-[2.5]" />
          )}
        </span>
      </button>

      {isOpen && (
        <div className="px-5 sm:px-6 pb-5 pl-[66px] sm:pl-[72px]">
          <p className="text-[13px] sm:text-[14px] text-[#475569] leading-relaxed">
            {item.answer}
          </p>
        </div>
      )}
    </div>
  );
}
