import React from 'react';

const CARD_THEMES = {
  blue: {
    quoteBg: 'bg-[#E8F0FE]',
    quoteText: 'text-[#2E62DF]',
    avatarBg: 'bg-[#2E62DF]',
    border: 'border border-[#E2ECF5]',
  },
  green: {
    quoteBg: 'bg-[#E4F4EE]',
    quoteText: 'text-[#2B8475]',
    avatarBg: 'bg-[#2B8475]',
    border: 'border border-[#E2ECF5]',
  },
  purple: {
    quoteBg: 'bg-[#F1EAF9]',
    quoteText: 'text-[#6B3FA0]',
    avatarBg: 'bg-[#6B3FA0]',
    border: 'border border-[#E2ECF5]',
  },
};

/**
 * Reusable verified patient review card matching the Figma design.
 */
export default function ReviewCard({ review, variant = 'blue', className = '' }) {
  const theme = CARD_THEMES[variant] || CARD_THEMES.blue;

  return (
    <article
      className={`bg-white rounded-[18px] ${theme.border} shadow-[0_10px_30px_rgba(15,23,42,0.05)] p-6 flex flex-col justify-between transition-all duration-300 ${className}`}
    >
      <div>
        {/* Top Row: Quote Icon Badge + 5 Stars */}
        <div className="flex items-center justify-between mb-5">
          <div
            className={`w-10 h-10 rounded-full ${theme.quoteBg} ${theme.quoteText} flex items-center justify-center text-[20px] font-bold leading-none select-none`}
            aria-hidden="true"
          >
            &ldquo;
          </div>

          <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
            {[0, 1, 2, 3, 4].map((starIdx) => (
              <img
                key={starIdx}
                src="/review-assets/Star 2.svg"
                alt=""
                className="w-3.5 h-3.5"
              />
            ))}
          </div>
        </div>

        {/* Review Quote */}
        <p className="text-[13px] sm:text-[14px] text-[#475569] leading-relaxed mb-6">
          {review.quote}
        </p>
      </div>

      {/* Patient Footer */}
      <div className="pt-4 border-t border-slate-100 flex items-center gap-3.5">
        <div
          className={`w-10 h-10 rounded-full ${theme.avatarBg} text-white text-[13px] font-bold flex items-center justify-center shrink-0`}
        >
          {review.initials}
        </div>
        <div className="min-w-0">
          <h4 className="text-[14px] font-bold text-[#0A1D37] leading-tight truncate">
            {review.name}
          </h4>
          <p className="text-[12px] text-[#64748B] mt-0.5 truncate">
            {review.city} &middot; Consulted {review.consulted}
          </p>
        </div>
      </div>
    </article>
  );
}
