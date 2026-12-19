import React from 'react';
import { ArrowRight, Users } from 'lucide-react';
import { doctorsList } from '../data/doctorsData';
import TrustStatCard from './team/TrustStatCard';
import DoctorBookingCard from './team/DoctorBookingCard';

const TRUST_STATS = [
  {
    iconSrc: '/appointment-assets/Stethoscope icon tile.svg',
    isFullTile: true,
    value: '999+',
    label: 'Verified doctors',
    description: 'Across 15+ Clinical Specialties',
  },
  {
    iconSrc: '/appointment-assets/Clock.svg',
    tileBg: 'bg-[#E8F7F1]',
    value: '< 15 min',
    label: 'Instant confirmation',
    description: 'Guaranteed SMS Token Pass',
  },
  {
    iconSrc: '/appointment-assets/Clinic building.svg',
    tileBg: 'bg-[#F5EEFD]',
    value: '8+ branches',
    label: 'Metro clinic hubs',
    description: 'Delhi, Mumbai, Bengaluru & more',
  },
  {
    iconSrc: '/appointment-assets/Star.svg',
    tileBg: 'bg-[#FFF6E5]',
    value: '4.9 / 5',
    label: 'Patient satisfaction',
    description: '50,000+ Verified Patient Visits',
  },
];

export default function TeamSection({ onSelectDoctor, onViewAllDoctors }) {
  const doctors = doctorsList.slice(0, 3);

  return (
    <section id="team" className="py-9 sm:py-11 lg:py-12 bg-gradient-to-b from-[#D7EBFC] via-[#E4F0FC] to-[#EAF3FC] font-inter relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Left-Aligned Section Header */}
        <div className="mb-8 sm:mb-10">
          <span className="block text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.06em] text-[#1D5FD6]">
            VERIFIED DOCTOR BOOKING
          </span>
          <h2 className="text-[26px] sm:text-[32px] lg:text-[36px] font-bold text-[#0A1D37] tracking-[-0.02em] leading-tight mt-1.5">
            Book a top specialist with live slots
          </h2>
          <p className="text-[14px] sm:text-[15px] font-normal text-[#64748B] mt-1.5">
            Pick a doctor, see today&apos;s open times, and book in one tap.
          </p>
        </div>

        {/* 4 Trust Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10">
          {TRUST_STATS.map((stat) => (
            <TrustStatCard key={stat.label} {...stat} />
          ))}
        </div>

        {/* 3 Featured Doctor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doc) => (
            <DoctorBookingCard
              key={doc.id}
              doctor={doc}
              onSelectDoctor={onSelectDoctor}
            />
          ))}
        </div>

        {/* Bottom Banner: View All Doctors & Slots */}
        <div className="mt-10 sm:mt-12 bg-white/85 backdrop-blur-sm border border-[#D4E6FA] rounded-[20px] p-6 sm:p-8 shadow-[0_8px_28px_rgba(15,23,42,0.04)] flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-[14px] bg-[#EDF5FF] text-[#1469EE] flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-[17px] sm:text-[19px] font-bold text-[#0A1D37]">
                Looking for a specialist in another department or city?
              </h3>
              <p className="text-[13px] sm:text-[14px] text-[#64748B] mt-0.5">
                Explore our full directory with 100+ verified doctors across Cardiology, Neurology, Orthopedics, Pediatrics &amp; more.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onViewAllDoctors}
            className="inline-flex items-center gap-2 bg-[#1469EE] hover:bg-[#0F56C9] text-white px-6 py-3 rounded-[12px] text-[13px] sm:text-[14px] font-semibold shadow-[0_6px_18px_rgba(20,105,238,0.28)] transition-all shrink-0"
          >
            <span>View all doctors &amp; slots</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
