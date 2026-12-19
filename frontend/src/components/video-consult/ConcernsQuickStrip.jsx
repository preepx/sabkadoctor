import React from 'react';
import { ArrowRight } from 'lucide-react';
import { QUICK_CONCERNS } from './videoConsultData';

/**
 * "Common Health Concerns • Select & Consult Instantly" 6-card strip.
 */
export default function ConcernsQuickStrip({ onSelectConcern, onSeeAll }) {
  return (
    <section className="bg-[#EEF5FD] py-9 sm:py-11 font-inter">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <h2 className="text-[19px] sm:text-[22px] font-bold text-[#0A1D37] tracking-[-0.02em]">
            Common Health Concerns &bull; Select &amp; Consult Instantly
          </h2>

          <button
            type="button"
            onClick={onSeeAll}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1469EE] hover:underline self-start sm:self-auto"
          >
            <span>See all specialties</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {QUICK_CONCERNS.map((concern) => (
            <button
              key={concern.id}
              type="button"
              onClick={() => onSelectConcern(concern)}
              className="bg-white rounded-[16px] border border-[#E2ECF5] hover:border-[#1469EE]/40 shadow-[0_4px_16px_rgba(15,23,42,0.03)] hover:shadow-md p-4 text-left flex flex-col justify-between transition-all group"
            >
              <div>
                <div
                  className={`w-10 h-10 rounded-full ${concern.circleBg} flex items-center justify-center mb-3`}
                >
                  <img
                    src="/video-consult-assets/Container (1).svg"
                    alt=""
                    className="w-4 h-4"
                  />
                </div>
                <h3 className="text-[13px] sm:text-[14px] font-bold text-[#0A1D37] leading-snug group-hover:text-[#1469EE] transition-colors">
                  {concern.title}
                </h3>
              </div>

              <div className="mt-4 flex items-center justify-between text-[12px]">
                <span className="font-bold text-[#0A1D37]">{concern.fee}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#1469EE]">
                  <span>Consult</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
