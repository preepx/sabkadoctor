import React from 'react';
import StepCard from './StepCard';
import { HOW_IT_WORKS_TRACKS } from './howItWorksData';

const TRACK_LABEL_COLORS = {
  blue: 'text-[#3B5BDB]',
  green: 'text-[#3F7E68]',
};

/**
 * "How It Works — From your concern to your prescription" section.
 */
export default function HowItWorksSection() {
  return (
    <section id="services" className="bg-[#FAFBFD] pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pt-12 lg:pb-16 font-inter">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <span className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#3B5BDB]">
            HOW IT WORKS
          </span>
          <h2 className="text-[26px] sm:text-[34px] lg:text-[38px] font-bold text-[#0A1D37] tracking-[-0.02em] leading-tight mt-2">
            From your concern to your prescription
          </h2>
          <p className="text-[14px] sm:text-[16px] font-normal text-[#64748B] mt-2">
            Online or in clinic, it takes just three steps.
          </p>
        </div>

        {/* Tracks: Video Consult & Clinic Visit */}
        <div className="space-y-9 sm:space-y-10">
          {HOW_IT_WORKS_TRACKS.map((track) => (
            <div key={track.id}>
              <h3
                className={`text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.05em] mb-4 ${
                  TRACK_LABEL_COLORS[track.theme] || TRACK_LABEL_COLORS.blue
                }`}
              >
                {track.label}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {track.steps.map((step) => (
                  <StepCard
                    key={`${track.id}-${step.number}`}
                    number={step.number}
                    title={step.title}
                    description={step.description}
                    theme={track.theme}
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
