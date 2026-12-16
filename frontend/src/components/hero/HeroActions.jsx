import React from 'react';

/**
 * Reusable primary & secondary CTA button group for the Hero Section.
 */
export default function HeroActions({ onBookClick, onSpecialtiesClick }) {
  return (
    <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-1">
      <button
        type="button"
        onClick={onBookClick}
        className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#0066CC] via-[#0B7CE6] to-[#2DA8FF] text-white text-[14px] sm:text-[15px] font-semibold shadow-[0_10px_24px_-4px_rgba(11,124,230,0.45)] hover:shadow-[0_14px_28px_-4px_rgba(11,124,230,0.55)] hover:brightness-105 active:scale-[0.99] transition-all group"
      >
        <img
          src="/herosection-assets/Calendar.svg"
          alt=""
          className="w-[20px] h-[20px] shrink-0"
        />
        <span>Book Appointment Now</span>
        <img
          src="/herosection-assets/Forward arrow.svg"
          alt=""
          className="w-[18px] h-[18px] shrink-0 transition-transform group-hover:translate-x-0.5"
        />
      </button>

      <button
        type="button"
        onClick={onSpecialtiesClick}
        className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white/75 backdrop-blur-sm border border-[#2B6CB0]/60 text-[#0A1D37] text-[14px] sm:text-[15px] font-semibold hover:bg-white hover:border-[#1857D6] active:scale-[0.99] transition-all"
      >
        <img
          src="/herosection-assets/Play specialties.svg"
          alt=""
          className="w-[20px] h-[20px] shrink-0"
        />
        <span>Our Specialties</span>
      </button>
    </div>
  );
}
