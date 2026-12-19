import React from 'react';
import { Search } from 'lucide-react';
import { POPULAR_SYMPTOMS } from './videoConsultData';

const FEATURE_PILLS = [
  { label: '100% Private', icon: '/video-consult-assets/Privacy Icon.svg' },
  { label: 'Connect in 60s', icon: '/video-consult-assets/Clock Icon.svg' },
  { label: 'Valid Digital Rx', icon: '/video-consult-assets/Prescription Icon.svg' },
  { label: '7-Day Free Chat', icon: '/video-consult-assets/Verification Icon.svg' },
];

/**
 * Reusable Hero Banner for the Video Consult page matching the Figma design.
 */
export default function VideoConsultHero({
  searchQuery,
  onSearchChange,
  onQuickSymptomClick,
  onInstantConsult,
}) {
  return (
    <section className="relative bg-[#E2F1FC] overflow-hidden font-inter">
      {/* Background Image */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src="/video-consult-assets/Hero Section (1).png"
          alt=""
          className="w-full h-full object-cover object-right-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#E4F2FD]/85 via-[#E4F2FD]/35 to-transparent lg:w-[65%]" />
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-5">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C7EBFF]/90 border border-[#A5DCFA]/70 shadow-sm">
              <img
                src="/video-consult-assets/Verified Care Shield (1).svg"
                alt=""
                className="w-[18px] h-[18px] shrink-0"
              />
              <span className="text-[13px] font-semibold text-[#0B5ED7] leading-none">
                India&apos;s Leading Telehealth Network
              </span>
            </div>

            <h1 className="font-bold text-[#0A1D37] text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.12] tracking-[-0.03em]">
              Skip the travel!
              <br />
              <span className="text-[#2596F3]">
                Take Online Doctor
                <br />
                Consultation
              </span>
            </h1>

            <p className="font-medium text-[#475569] text-[14px] sm:text-[15px] leading-relaxed max-w-[540px]">
              Private consultation with verified specialist doctors &bull; Connect on HD Audio/Video
              Call in 60s &bull; Legally valid digital prescription + Free 7-day chat follow-up.
            </p>

            {/* 4 Feature Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              {FEATURE_PILLS.map((pill) => (
                <span
                  key={pill.label}
                  className="inline-flex items-center gap-2 bg-white/95 border border-[#E2ECF5] rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-[#0A1D37] shadow-sm"
                >
                  <img src={pill.icon} alt="" className="w-4 h-4 shrink-0" />
                  <span>{pill.label}</span>
                </span>
              ))}
            </div>

            {/* Search Bar */}
            <div className="max-w-[520px] pt-1">
              <div className="bg-white rounded-full border border-[#E2ECF5] shadow-[0_6px_20px_rgba(15,23,42,0.05)] px-4 py-2.5 flex items-center gap-2.5 focus-within:border-[#0B7CE6] focus-within:ring-2 focus-within:ring-[#0B7CE6]/15">
                <Search className="w-4 h-4 text-[#64748B] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search symptoms, specialty or doctor (e.g. fever, acne, period doubt..."
                  className="w-full bg-transparent text-[13px] text-[#0A1D37] placeholder:text-[#94A3B8] focus:outline-none"
                />
              </div>
            </div>

            {/* Popular Symptom Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mr-1">
                POPULAR:
              </span>
              {POPULAR_SYMPTOMS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onQuickSymptomClick(item.query)}
                  className="bg-white/90 hover:bg-white border border-[#E2ECF5] hover:border-[#0B7CE6] text-[#0A1D37] hover:text-[#0B7CE6] text-[11px] sm:text-[12px] font-medium px-3 py-1 rounded-full transition-colors shadow-sm"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Featured Instant Consult Doctor Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[360px] bg-white rounded-[22px] p-3.5 shadow-[0_18px_45px_rgba(15,23,42,0.12)] border border-white">
              <div className="relative rounded-[16px] overflow-hidden bg-[#165D82] aspect-[4/3.6]">
                <img
                  src="/appointment-assets/Full-width doctor portrait.png"
                  alt="Dr. Sohel Islam"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041C33]/85 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[15px] font-bold leading-tight">
                      Dr. Sohel Islam
                    </span>
                    <img
                      src="/video-consult-assets/teenyicons_tick-circle-outline.svg"
                      alt=""
                      className="w-3.5 h-3.5"
                    />
                  </div>
                  <p className="text-[11px] text-blue-100 mt-0.5">
                    Chief Physician &amp; Diagnostics
                  </p>
                  <div className="flex items-center justify-between text-[10.5px] mt-1.5">
                    <span className="text-white/90">14+ yrs exp</span>
                    <span className="inline-flex items-center gap-1 text-[#D9F09C] font-semibold">
                      <img
                        src="/video-consult-assets/Shield check (1).svg"
                        alt=""
                        className="w-3 h-3"
                      />
                      <span>3440+ Verified Specialist</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between px-1 py-2.5 text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-[#0A1D37] font-semibold">
                  <img src="/video-consult-assets/Clock.svg" alt="" className="w-3.5 h-3.5" />
                  <span>Average Wait Time: ~45 seconds</span>
                </span>
                <span className="text-[#64748B] font-semibold">₹399 Consultation</span>
              </div>

              <button
                type="button"
                onClick={onInstantConsult}
                className="w-full py-2.5 px-4 rounded-[12px] bg-gradient-to-r from-[#0066CC] via-[#0B7CE6] to-[#2DA8FF] text-white text-[12px] font-bold uppercase tracking-wider shadow-[0_8px_20px_-4px_rgba(11,124,230,0.4)] hover:brightness-105 transition-all flex items-center justify-center gap-2"
              >
                <img src="/video-consult-assets/bx_video.svg" alt="" className="w-4 h-4" />
                <span>INSTANT VIDEO CONSULT NOW</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
