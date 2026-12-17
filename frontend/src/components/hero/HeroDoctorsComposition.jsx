import React from 'react';
import InstantSlotCard from './InstantSlotCard';

/**
 * Reusable layered composition of the two doctor PNGs and the floating 60s slot badge.
 */
export default function HeroDoctorsComposition() {
  return (
    <div className="relative w-full max-w-[540px] lg:max-w-[600px] mx-auto lg:ml-auto lg:mr-0 flex items-end justify-center lg:justify-end select-none">
      {/* Female Doctor (left, slightly behind) */}
      <div className="relative z-10 w-[52%] sm:w-[48%] lg:w-[52%] max-w-[310px] -mr-10 sm:-mr-14 lg:-mr-16">
        <img
          src="/herosection-assets/banner-2-img-2 1 (2).png"
          alt="Female specialist doctor"
          className="w-full h-auto object-contain block"
        />
      </div>

      {/* Male Doctor (right, in front) */}
      <div className="relative z-20 w-[56%] sm:w-[52%] lg:w-[56%] max-w-[340px]">
        <img
          src="/herosection-assets/banner-2-img-1 1 (1).png"
          alt="Male specialist doctor"
          className="w-full h-auto object-contain block"
        />
      </div>

      {/* Floating 60s Instant Slot Booking Card */}
      <div className="absolute bottom-[78px] sm:bottom-[110px] lg:bottom-[128px] left-[18%] sm:left-[24%] lg:left-[20%] xl:left-[24%] z-30">
        <InstantSlotCard />
      </div>
    </div>
  );
}
