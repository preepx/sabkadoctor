import React from 'react';
import { PATIENT_REVIEWS } from './reviews/reviewsData';
import ReviewCard from './reviews/ReviewCard';

const CARD_VARIANTS = ['blue', 'green', 'purple'];
const MARQUEE_REVIEWS = [...PATIENT_REVIEWS, ...PATIENT_REVIEWS];

export default function FeedbackSection() {
  return (
    <section
      id="feedback"
      className="pt-9 pb-7 sm:pt-10 sm:pb-8 bg-[#FAFBFD] font-inter relative overflow-hidden"
    >
      {/* Subtle ambient circles matching Figma */}
      <div className="hidden lg:block absolute -top-12 -right-12 w-56 h-56 rounded-full bg-[#EAF3FC] opacity-70 pointer-events-none" />
      <div className="hidden lg:block absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-[#EAF3FC] opacity-60 pointer-events-none" />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header Row + 4.9 / 5 Blue Badge */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <span className="block text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.06em] text-[#2B56D2]">
              PATIENT STORIES
            </span>
            <h2 className="text-[26px] sm:text-[34px] lg:text-[38px] font-bold text-[#0A1D37] tracking-[-0.02em] leading-tight mt-1.5">
              What patients say
            </h2>
            <p className="text-[13px] sm:text-[15px] text-[#64748B] mt-1.5">
              Real reviews from verified patients, shown with their city and the doctor they consulted.
            </p>
          </div>

          {/* 4.9 / 5 Average Rating Card */}
          <div className="bg-[#2E62DF] text-white rounded-[16px] px-7 py-4 sm:px-8 sm:py-5 shadow-[0_10px_28px_rgba(46,98,223,0.28)] shrink-0 self-start md:self-auto">
            <div className="text-[26px] sm:text-[30px] font-bold leading-none">
              4.9 / 5
            </div>
            <p className="text-[11px] sm:text-[12px] text-blue-100 mt-1.5">
              Average patient rating
            </p>
            <div className="flex items-center gap-1 mt-1.5" aria-label="4.9 out of 5 stars">
              {[0, 1, 2, 3, 4].map((idx) => (
                <img
                  key={idx}
                  src="/review-assets/Star 2.svg"
                  alt=""
                  className="w-3.5 h-3.5"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Right-to-Left Horizontal Marquee */}
      <div className="relative z-10 w-full overflow-hidden py-3">
        <div
          className="animate-marquee flex gap-5 sm:gap-6 px-3"
          style={{ animationDuration: '45s' }}
        >
          {MARQUEE_REVIEWS.map((review, idx) => (
            <ReviewCard
              key={`${review.id}-${idx}`}
              review={review}
              variant={CARD_VARIANTS[idx % CARD_VARIANTS.length]}
              className="w-[300px] sm:w-[360px] lg:w-[390px] shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
