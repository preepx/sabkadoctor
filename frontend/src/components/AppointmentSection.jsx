import React from 'react';
import { CHECKUP_PACKAGES } from './appointment/packagesData';
import PackageCard from './appointment/PackageCard';
import QuickAdviceCard from './appointment/QuickAdviceCard';

export default function AppointmentSection({ onBookAppointment }) {
  const handleBook = () => {
    if (onBookAppointment) {
      onBookAppointment();
    }
  };

  return (
    <section id="appointment" className="py-14 sm:py-16 lg:py-20 bg-[#FAFBFD] font-inter relative overflow-hidden">
      {/* Soft decorative ambient circles matching Figma */}
      <div className="hidden lg:block absolute -top-12 -right-12 w-56 h-56 rounded-full bg-[#EAF3FC] opacity-70 pointer-events-none" />
      <div className="hidden lg:block absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[#EAF3FC] opacity-60 pointer-events-none" />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Left-Aligned Header */}
        <div className="mb-8 sm:mb-10">
          <span className="block text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.06em] text-[#2856DD]">
            PREVENTIVE HEALTH &amp; APPOINTMENTS
          </span>
          <h2 className="text-[26px] sm:text-[32px] lg:text-[36px] font-bold text-[#0A1D37] tracking-[-0.02em] leading-tight mt-1.5">
            Health checkup packages &amp; fast-track booking
          </h2>
          <p className="text-[14px] sm:text-[15px] text-[#64748B] mt-1.5">
            Choose a package, or ask our coordinators for a priority doctor appointment.
          </p>
        </div>

        {/* 2-Column Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* Left Column: Popular Packages (2x2 Grid) */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="text-[16px] sm:text-[18px] font-bold text-[#0A1D37]">
                Popular packages
              </h3>
              <span className="text-[12px] text-[#64748B]">
                NABL certified labs &bull; Free home sample pickup
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 flex-1">
              {CHECKUP_PACKAGES.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} onBook={handleBook} />
              ))}
            </div>
          </div>

          {/* Right Column: Need a Doctor's Advice Card */}
          <div className="lg:col-span-5 xl:col-span-4">
            <QuickAdviceCard onSubmit={handleBook} />
          </div>
        </div>
      </div>
    </section>
  );
}
