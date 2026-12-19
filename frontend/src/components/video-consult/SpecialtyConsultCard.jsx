import React from 'react';

/**
 * Reusable online specialty consultation card matching the Figma design.
 */
export default function SpecialtyConsultCard({ spec, onConsult }) {
  return (
    <article className="bg-white rounded-[18px] border border-[#E2ECF5] shadow-[0_6px_22px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] p-5 flex flex-col justify-between transition-all">
      <div>
        {/* Top Row: Stethoscope Tile + Title + Wait Time */}
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-[12px] bg-[#EDF3FD] flex items-center justify-center shrink-0">
            <img src="/video-consult-assets/Container (1).svg" alt="" className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="text-[15px] sm:text-[16px] font-bold text-[#0A1D37] leading-snug">
              {spec.title}
            </h3>
            <p className="text-[11px] font-semibold text-[#07815D] mt-0.5">
              &bull; Connect in {spec.waitTime}
            </p>
          </div>
        </div>

        {/* Doctor Mini-Card */}
        <div className="mt-4 bg-[#F8FAFC] rounded-[12px] p-3 flex items-center gap-3 border border-slate-100">
          <img
            src={spec.doctorImg}
            alt={spec.doctorName}
            className="w-10 h-10 rounded-full object-cover object-top shrink-0"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-[13px] font-bold text-[#0A1D37] truncate">
                {spec.doctorName}
              </span>
              <img
                src="/video-consult-assets/teenyicons_tick-circle-outline.svg"
                alt=""
                className="w-3.5 h-3.5 shrink-0"
              />
            </div>
            <p className="text-[11px] text-[#64748B] truncate">
              {spec.doctorExp} &bull; {spec.doctorQual}
            </p>
            <div className="flex items-center gap-1 mt-0.5 text-[11px]">
              <img src="/video-consult-assets/Icon (2).svg" alt="" className="w-3 h-3" />
              <span className="font-bold text-[#E18900]">{spec.rating}</span>
              <span className="text-[#64748B]">({spec.reviews})</span>
            </div>
          </div>
        </div>

        {/* Symptoms Description */}
        <p className="mt-3.5 text-[12px] text-[#64748B] leading-relaxed">
          {spec.symptoms}
        </p>
      </div>

      {/* Footer: Price & Consult Now Button */}
      <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-[18px] font-bold text-[#0A1D37]">{spec.fee}</span>
            <span className="text-[12px] text-[#94A3B8] line-through">{spec.originalFee}</span>
          </div>
          <span className="block text-[10px] text-[#64748B]">Inc. 7-Day Free Followup</span>
        </div>

        <button
          type="button"
          onClick={() => onConsult(spec)}
          className="inline-flex items-center gap-1.5 bg-[#1469EE] hover:bg-[#0F56C9] text-white text-[11px] font-bold uppercase tracking-wider px-4 py-2.5 rounded-[8px] shadow-sm transition-all shrink-0"
        >
          <span>CONSULT NOW</span>
          <img src="/video-consult-assets/Up-right arrow.svg" alt="" className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
}
