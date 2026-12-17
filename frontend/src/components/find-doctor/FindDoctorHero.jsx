import React from 'react';
import { ArrowLeft } from 'lucide-react';

/**
 * Reusable Hero Banner for the Find Doctor / Book Appointment page.
 */
export default function FindDoctorHero({ onBackToHome, onViewMyBookings }) {
  return (
    <section className="relative bg-[#E2F1FC] overflow-hidden font-inter">
      {/* Background Image */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src="/find-doctor-assets/Hero Section.png"
          alt=""
          className="w-full h-full object-cover object-right-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#E4F2FD]/85 via-[#E4F2FD]/45 to-transparent lg:w-[68%]" />
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16 sm:pb-20">
        <div className="max-w-[660px] space-y-5">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C7EBFF]/90 border border-[#A5DCFA]/70 shadow-sm">
            <img
              src="/find-doctor-assets/Verified care shield.svg"
              alt=""
              className="w-[18px] h-[18px] shrink-0"
            />
            <span className="text-[13px] sm:text-[14px] font-semibold text-[#0B5ED7] leading-none">
              Healthcare at Your Doorstep
            </span>
          </div>

          <h1 className="font-bold text-[#0A1D37] text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.14] tracking-[-0.03em]">
            Book Doctor Appointment
            <br />
            &amp; Live Slots
          </h1>

          <p className="font-medium text-[#475569] text-[14px] sm:text-[16px] leading-relaxed max-w-[560px]">
            Choose your health concern, select from verified specialist doctors across major clinic
            branches, pick an available slot, and receive instant token confirmation.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-gradient-to-r from-[#0066CC] via-[#0B7CE6] to-[#2DA8FF] text-white text-[13px] sm:text-[14px] font-semibold shadow-[0_8px_20px_rgba(11,124,230,0.32)] hover:brightness-105 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to home</span>
            </button>

            <button
              type="button"
              onClick={onViewMyBookings}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-white/95 hover:bg-white border border-[#94A3B8]/60 text-[#0A1D37] text-[13px] sm:text-[14px] font-semibold shadow-sm transition-all"
            >
              <img src="/find-doctor-assets/Calendar.svg" alt="" className="w-4 h-4" />
              <span>My Bookings</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
