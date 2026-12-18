import React, { useState, useEffect } from 'react';
import { PATIENT_REVIEWS } from './reviews/reviewsData';
import ReviewCard from './reviews/ReviewCard';

const REVIEWS_PER_PAGE = 3;
const TOTAL_PAGES = Math.ceil(PATIENT_REVIEWS.length / REVIEWS_PER_PAGE);
const CARD_VARIANTS = ['blue', 'green', 'purple'];

export default function FeedbackSection() {
  const [activePage, setActivePage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-rotate through the 3 pages (3 reviews per page) every 5 seconds
  useEffect(() => {
    if (isPaused) return undefined;

    const timer = setInterval(() => {
      setActivePage((prev) => (prev + 1) % TOTAL_PAGES);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const startIdx = activePage * REVIEWS_PER_PAGE;
  const visibleReviews = PATIENT_REVIEWS.slice(startIdx, startIdx + REVIEWS_PER_PAGE);

  return (
    <section
      id="feedback"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="pt-12 pb-8 sm:pt-14 sm:pb-10 lg:pt-16 lg:pb-10 bg-[#FAFBFD] font-inter relative overflow-hidden"
    >
      {/* Subtle ambient circles matching Figma */}
      <div className="hidden lg:block absolute -top-12 -right-12 w-56 h-56 rounded-full bg-[#EAF3FC] opacity-70 pointer-events-none" />
      <div className="hidden lg:block absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-[#EAF3FC] opacity-60 pointer-events-none" />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header Row + 4.9 / 5 Blue Badge */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 sm:mb-12">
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

        {/* 3-Column Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {visibleReviews.map((review, idx) => (
            <ReviewCard
              key={review.id}
              review={review}
              variant={CARD_VARIANTS[idx % CARD_VARIANTS.length]}
            />
          ))}
        </div>

        {/* 3 Pagination Dots */}
        <div className="flex items-center justify-center gap-2.5 mt-8" role="tablist" aria-label="Review pages">
          {Array.from({ length: TOTAL_PAGES }).map((_, pageIdx) => {
            const isActive = pageIdx === activePage;
            return (
              <button
                key={pageIdx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show reviews page ${pageIdx + 1}`}
                onClick={() => setActivePage(pageIdx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-2.5 bg-[#2E62DF]'
                    : 'w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
