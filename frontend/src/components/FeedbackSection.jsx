import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';

export default function FeedbackSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      id: 1,
      quote: 'The staff and doctors at Meditics were incredibly attentive and kind during my treatment. The facilities are modern and spotless, and the diagnostic results were delivered promptly.',
      name: 'Kathryn Murphy',
      role: 'Medical Assistant',
      img: '/assets/img/reviewer-1.jpg',
      rating: 5,
    },
    {
      id: 2,
      quote: 'Exceptional healthcare experience! Scheduling an appointment was seamless, and Dr. Sohel provided clear explanations and personalized recovery instructions. Highly recommended.',
      name: 'Wade Warren',
      role: 'Cardiac Care Patient',
      img: '/assets/img/reviewer-2.jpg',
      rating: 5,
    },
    {
      id: 3,
      quote: 'As a mother, having 24/7 access to trustworthy pediatricians has given our family total peace of mind. Truly a compassionate, world-class medical team.',
      name: 'Eleanor Pena',
      role: 'Parent & Wellness Advocate',
      img: '/assets/img/reviewer-3.jpg',
      rating: 5,
    },
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="feedback" className="py-20 lg:py-28 bg-[#F8FAFC] relative overflow-hidden">
      {/* Decorative Vectors */}
      <img
        src="/assets/img/feedback-2-vector-1.svg"
        alt=""
        className="absolute top-10 left-6 w-32 h-32 opacity-15 pointer-events-none"
      />
      <img
        src="/assets/img/feedback-2-vector-2.svg"
        alt=""
        className="absolute bottom-10 right-6 w-32 h-32 opacity-15 pointer-events-none"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Heading + Navigation */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0D6DFD]" />
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#0D6DFD]">
                PATIENT SAYS
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#041C33] leading-tight">
              Happy Patients says
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Discover how our patient-centered care and leading medical specialists are transforming lives every single day.
            </p>

            {/* Slider Navigation Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handlePrev}
                className="w-12 h-12 rounded-full border border-slate-300 hover:border-[#0D6DFD] bg-white hover:bg-[#0D6DFD] text-slate-700 hover:text-white flex items-center justify-center transition-all shadow-sm group"
                aria-label="Previous review"
              >
                <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="w-12 h-12 rounded-full border border-slate-300 hover:border-[#0D6DFD] bg-white hover:bg-[#0D6DFD] text-slate-700 hover:text-white flex items-center justify-center transition-all shadow-sm group"
                aria-label="Next review"
              >
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* Right Column: Carousel Cards */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Active Testimonial Card */}
              <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100 relative transition-all duration-500">
                
                {/* Quotation Icon & Stars */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0D6DFD] flex items-center justify-center">
                    <Quote className="w-6 h-6 rotate-180 fill-current" />
                  </div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-slate-700 text-base sm:text-lg leading-relaxed italic mb-8">
                  "{reviews[activeIndex].quote}"
                </p>

                {/* Reviewer Details */}
                <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                  <img
                    src={reviews[activeIndex].img}
                    alt={reviews[activeIndex].name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#0D6DFD] shadow-md"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-[#041C33]">
                      {reviews[activeIndex].name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 font-medium">
                      {reviews[activeIndex].role}
                    </p>
                  </div>
                </div>

              </div>

              {/* Dots Indicator */}
              <div className="flex justify-center gap-2 mt-6">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeIndex === i ? 'w-8 bg-[#0D6DFD]' : 'w-2.5 bg-slate-300'
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
