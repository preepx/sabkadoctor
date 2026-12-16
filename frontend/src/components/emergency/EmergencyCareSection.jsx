import React from 'react';
import EmergencyHotlineCard from './EmergencyHotlineCard';
import ClinicHoursCard from './ClinicHoursCard';

/**
 * "Need Help Now — Emergency care and clinic hours" section.
 */
export default function EmergencyCareSection({ onBookClinicVisit }) {
  return (
    <section className="bg-[#D5E9FA] py-14 sm:py-16 lg:py-20 font-inter">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Header */}
        <div className="mb-8 sm:mb-10">
          <span className="block text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.06em] text-[#B71D12]">
            NEED HELP NOW
          </span>
          <h2 className="text-[26px] sm:text-[32px] lg:text-[36px] font-bold text-[#0A1D37] tracking-[-0.02em] leading-tight mt-1.5">
            Emergency care and clinic hours
          </h2>
          <p className="text-[14px] sm:text-[15px] text-[#64748B] mt-1.5">
            Call for emergencies at any time. Otherwise, check our OPD hours and book a slot.
          </p>
        </div>

        {/* 2-Column Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7 items-stretch">
          <EmergencyHotlineCard />
          <ClinicHoursCard onBookClinicVisit={onBookClinicVisit} />
        </div>
      </div>
    </section>
  );
}
