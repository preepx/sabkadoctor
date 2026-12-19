import React from 'react';
import StepCard from '../how-it-works/StepCard';

const VIDEO_STEPS = [
  {
    number: '01',
    title: 'Pick a Medical Specialty',
    description:
      'Select your health symptom or choose from 16+ medical departments to get matched with the right doctor.',
  },
  {
    number: '02',
    title: 'Live Video Call in 60s',
    description:
      'Connect face-to-face with a senior doctor on high-definition encrypted video without downloading any extra app.',
  },
  {
    number: '03',
    title: 'Digital Prescription & Follow-up',
    description:
      'Receive doctor-signed digital prescription instantly and get 7 days of free chat follow-up.',
  },
];

/**
 * "How Online Doctor Consultation Works" section matching the Figma design.
 */
export default function ConsultHowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#D7EBFC] pt-12 pb-16 sm:pt-14 sm:pb-20 font-inter">
      <img
        src="/video-consult-assets/How It Works (1).png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-11">
          <span className="block text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.08em] text-white/90">
            HOW IT WORKS
          </span>
          <h2 className="text-[26px] sm:text-[34px] lg:text-[38px] font-bold text-white tracking-[-0.02em] leading-tight mt-2">
            How Online Doctor Consultation Works
          </h2>
          <p className="text-[13px] sm:text-[14px] text-blue-50/90 mt-2">
            Connect with top specialists anywhere across India in 3 effortless steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {VIDEO_STEPS.map((step) => (
            <StepCard
              key={step.number}
              number={step.number}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
