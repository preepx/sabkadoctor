import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Reusable 24/7 Emergency Hotline card matching the Figma design.
 */
export default function EmergencyHotlineCard() {
  return (
    <div className="bg-[#FDEFEF] border border-[#F5CFCB] rounded-[20px] p-6 sm:p-8 flex flex-col justify-between">
      <div>
        <span className="inline-block bg-[#B71D12] text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
          24/7 EMERGENCY
        </span>

        <div className="flex items-center gap-4 mt-5">
          <div className="w-11 h-11 rounded-full bg-[#F9DADA] flex items-center justify-center shrink-0">
            <img src="/emergency-assets/Vector.svg" alt="" className="w-5 h-5" />
          </div>
          <h3 className="text-[20px] sm:text-[22px] font-bold text-[#0A1D37] leading-snug">
            Urgent medical care,
            <br />
            any time of day
          </h3>
        </div>

        <p className="text-[13px] sm:text-[14px] text-[#64748B] leading-relaxed mt-3.5">
          Emergency trauma units, on-call physicians and an ambulance network, operational 24 hours a day, 7 days a week.
        </p>

        {/* Emergency Hotline Box */}
        <div className="mt-5 bg-white border border-[#F5CFCB] rounded-[14px] px-4 sm:px-5 py-3.5 flex items-center gap-4">
          <div className="w-9 h-9 rounded-full bg-[#B71D12] flex items-center justify-center shrink-0">
            <img src="/emergency-assets/plus.svg" alt="" className="w-3 h-3" />
          </div>
          <div className="min-w-0">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
              EMERGENCY HOTLINE
            </span>
            <a
              href="tel:+20866660112"
              className="block text-[20px] sm:text-[22px] font-bold text-[#B71D12] leading-tight mt-0.5 hover:underline"
            >
              +208-6666-0112
            </a>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <a
          href="tel:+20866660112"
          className="inline-flex items-center gap-2 bg-[#B71D12] hover:bg-[#99160D] text-white text-[13px] font-semibold px-5 py-2.5 rounded-full shadow-sm transition-all"
        >
          <span>Call emergency now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
