import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HEALTH_CONCERNS } from './telemedicine/healthConcernsData';
import HealthConcernCard from './telemedicine/HealthConcernCard';

export default function OnlineConsultStrip({ onOpenVideoConsult }) {
  return (
    <section className="bg-gradient-to-b from-[#EDF5FE] via-[#F2F8FF] to-[#F7FBFF] pt-5 pb-8 sm:pt-6 sm:pb-10 font-inter relative z-10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9">
          <div>
            <div className="inline-flex items-center gap-2 mb-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
              <span className="text-[11px] sm:text-[12px] font-bold text-[#1857D6] uppercase tracking-[0.04em]">
                INSTANT ONLINE TELEMEDICINE
              </span>
            </div>
            <h2 className="text-[22px] sm:text-[26px] lg:text-[30px] font-bold text-[#0A1D37] tracking-[-0.02em] leading-tight">
              Consult top doctors online for any health concern
            </h2>
            <p className="text-[13px] sm:text-[14px] text-[#64748B] mt-1.5 font-normal">
              Private 1-on-1 online consultations with verified specialist doctors in 60 seconds
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenVideoConsult && onOpenVideoConsult('all')}
            className="inline-flex items-center gap-1.5 text-[13px] sm:text-[14px] font-semibold text-[#0077E6] hover:text-[#1857D6] transition-colors self-start sm:self-auto shrink-0 group"
          >
            <span>See all specialties</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* 6 Health Concern Cards Grid (3x2 on mobile, 6-col on lg+) */}
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-5">
          {HEALTH_CONCERNS.map((item) => (
            <HealthConcernCard
              key={item.id}
              item={item}
              onSelect={(id) => onOpenVideoConsult && onOpenVideoConsult(id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
