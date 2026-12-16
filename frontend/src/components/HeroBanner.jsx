import React from 'react';
import HeroBadge from './hero/HeroBadge';
import HeroActions from './hero/HeroActions';
import HeroDoctorsComposition from './hero/HeroDoctorsComposition';
import HeroStatsPill from './hero/HeroStatsPill';

export default function HeroBanner({ onBookClick, onSpecialtiesClick, onQuickSearch }) {
  const handleBook = () => {
    if (onBookClick) {
      onBookClick();
      return;
    }
    if (onQuickSearch) {
      onQuickSearch({ specialty: 'all', location: 'all' });
      return;
    }
    const el = document.getElementById('appointment');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSpecialties = () => {
    if (onSpecialtiesClick) {
      onSpecialtiesClick();
      return;
    }
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-[#E2F1FC] overflow-hidden font-inter">
      {/* Separate Hero Background Image (hospital backdrop + decorative shapes, no doctors) */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src="/herosection-assets/Hero Section (1).png"
          alt=""
          className="w-full h-full object-cover object-right-bottom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#E4F2FD]/75 via-[#E4F2FD]/25 to-transparent lg:w-[62%]" />
      </div>

      {/* Main Responsive 2-Column Layout (doctors hidden on mobile < md, shown on tablet md+ & laptop lg+) */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 lg:pt-14 pb-8 md:pb-0">
        <div className="grid grid-cols-1 md:grid-cols-12 items-end gap-6 lg:gap-4">
          {/* Left Column: Text Content */}
          <div className="md:col-span-6 space-y-5 sm:space-y-6 pb-2 md:pb-[110px] lg:pb-[128px] xl:pb-[140px] md:self-center">
            <HeroBadge />

            <h1 className="font-bold text-[#0A1D37] text-[36px] sm:text-[42px] md:text-[40px] lg:text-[50px] xl:text-[64px] leading-[1.14] md:leading-[46px] lg:leading-[58px] xl:leading-[73px] tracking-[-0.03em]">
              Preserve Your Health
              <br />
              and <span className="text-[#2EA3F2]">Happiness.</span>
            </h1>

            <p className="font-medium text-[#475569] text-[15px] sm:text-[16px] lg:text-[17px] xl:text-[18px] leading-[1.5] xl:leading-[27px] max-w-[600px] xl:max-w-[660px]">
              Book verified specialist doctors by your specific health condition, preferred clinic
              branch, and live available date &amp; time slots. Fast, confirmed, and hassle-free.
            </p>

            <HeroActions onBookClick={handleBook} onSpecialtiesClick={handleSpecialties} />
          </div>

          {/* Right Column: Separate Doctors Composition (hidden on mobile < md) */}
          <div className="hidden md:flex md:col-span-6 items-end justify-end">
            <HeroDoctorsComposition />
          </div>
        </div>

        {/* Mobile Bottom Stats Pill */}
        <div className="md:hidden mt-6 flex justify-center">
          <HeroStatsPill className="w-full sm:w-auto justify-between sm:justify-center" />
        </div>
      </div>

      {/* Tablet & Desktop Bottom-Center Floating Stats Pill */}
      <div className="hidden md:block absolute bottom-5 lg:bottom-7 left-1/2 -translate-x-1/2 z-30">
        <HeroStatsPill />
      </div>
    </section>
  );
}
