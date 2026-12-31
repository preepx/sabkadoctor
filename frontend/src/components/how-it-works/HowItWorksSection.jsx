import React from 'react';
import StepCard from './StepCard';
import { HOW_IT_WORKS_TRACKS } from './howItWorksData';

/**
 * "How It Works — From your concern to your prescription" section matching the Figma design.
 */
export default function HowItWorksSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#EAF3FC] pt-12 pb-16 sm:pt-14 sm:pb-20 font-inter"
    >
      {/* Background Image */}
      <img
        src="/assets/img/How It Works.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-11">
          <span className="block text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.08em] text-white/90">
            HOW IT WORKS
          </span>
          <h2 className="text-[26px] sm:text-[34px] lg:text-[38px] font-bold text-white tracking-[-0.02em] leading-tight mt-2">
            From your concern to your prescription
          </h2>
          <p className="text-[13px] sm:text-[14px] font-normal text-blue-50/90 mt-2">
            Connect with top specialists anywhere across Online or in clinic, it takes just three
            steps. in 3 effortless steps
          </p>
        </div>

        {/* Mobile (< md): Side-by-side 2-column tracks */}
        <div className="grid grid-cols-2 gap-2.5 md:hidden">
          {HOW_IT_WORKS_TRACKS.map((track) => (
            <div key={`mobile-${track.id}`} className="space-y-2.5">
              <h3 className="text-[10.5px] font-bold uppercase tracking-[0.05em] text-white">
                {track.label}
              </h3>

              <div className="space-y-2.5">
                {track.steps.map((step) => (
                  <div
                    key={`mobile-${track.id}-${step.number}`}
                    className="bg-white rounded-[14px] p-3 text-center shadow-sm"
                  >
                    <p className="text-[18px] font-extrabold text-[#1469EE] leading-none">
                      {step.number}
                    </p>
                    <h4 className="text-[11.5px] font-bold text-[#0F172A] mt-1.5 leading-snug">
                      {step.title}
                    </h4>
                    <p className="text-[10px] text-[#64748B] mt-1 leading-snug">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop & Tablet (md+): Original 3-column tracks */}
        <div className="hidden md:block space-y-8 sm:space-y-9">
          {HOW_IT_WORKS_TRACKS.map((track) => (
            <div key={track.id}>
              <h3 className="text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.06em] text-white mb-3.5">
                {track.label}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                {track.steps.map((step) => (
                  <StepCard
                    key={`${track.id}-${step.number}`}
                    number={step.number}
                    title={step.title}
                    description={step.description}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
