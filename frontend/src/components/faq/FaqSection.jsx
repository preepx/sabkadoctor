import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from './faqData';
import FaqItem from './FaqItem';

/**
 * "FAQ — Common questions" section matching the Figma design.
 */
export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="pt-8 pb-14 sm:pt-10 sm:pb-16 lg:pt-10 lg:pb-16 bg-[#FAFBFD] font-inter relative overflow-hidden">
      {/* Subtle ambient circles matching Figma */}
      <div className="hidden lg:block absolute -top-12 -right-12 w-56 h-56 rounded-full bg-[#EAF3FC] opacity-70 pointer-events-none" />
      <div className="hidden lg:block absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-[#EAF3FC] opacity-60 pointer-events-none" />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Heading + Helpline Card */}
          <div className="lg:col-span-5">
            <span className="block text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.06em] text-[#2B56D2]">
              FAQ
            </span>
            <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-bold text-[#0A1D37] tracking-[-0.02em] leading-tight mt-1.5">
              Common questions
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#64748B] mt-2">
              Quick answers about booking and prescriptions.
            </p>

            {/* Blue Helpline Card */}
            <div className="mt-8 sm:mt-10 bg-[#2E62DF] text-white rounded-[18px] p-6 sm:p-7 shadow-[0_14px_34px_rgba(46,98,223,0.28)] max-w-[360px]">
              <span className="block text-[10px] font-bold uppercase tracking-[0.06em] text-blue-100">
                NEED MORE HELP?
              </span>
              <h3 className="text-[20px] sm:text-[22px] font-bold text-white mt-1.5 leading-snug">
                Still have a question?
              </h3>
              <p className="text-[13px] text-blue-100 mt-1">
                Call our helpline, 24/7.
              </p>

              <div className="text-[18px] sm:text-[20px] font-bold text-white mt-4">
                +91 XXXXX XXXXX
              </div>

              <a
                href="tel:+910000000000"
                className="mt-4 inline-flex items-center gap-1.5 bg-white hover:bg-blue-50 text-[#2E62DF] text-[13px] font-semibold px-5 py-2.5 rounded-full shadow-sm transition-all"
              >
                <span>Call helpline</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:col-span-7 space-y-3.5">
            {FAQ_ITEMS.map((item, idx) => (
              <FaqItem
                key={item.number}
                item={item}
                isOpen={openIndex === idx}
                onToggle={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
