import React from 'react';
import { ArrowRight } from 'lucide-react';

const SCHEDULE_ROWS = [
  {
    day: 'Mon – Fri',
    hours: '08:00 AM – 08:00 PM (OPD slots)',
    dotColor: 'bg-[#2B56D2]',
  },
  {
    day: 'Saturday',
    hours: '08:00 AM – 06:00 PM (specialists)',
    dotColor: 'bg-[#2B8475]',
  },
  {
    day: 'Sunday',
    hours: '09:00 AM – 02:00 PM (emergency & OPD)',
    dotColor: 'bg-[#E59500]',
  },
  {
    day: 'Video consult',
    hours: '24 hours / 7 days online',
    dotColor: 'bg-[#6B3FA0]',
  },
];

/**
 * Reusable OPD & slot timings card matching the Figma design.
 */
export default function ClinicHoursCard({ onBookClinicVisit }) {
  return (
    <div className="bg-white border border-[#E2ECF5] rounded-[20px] p-6 sm:p-8 shadow-[0_8px_28px_rgba(15,23,42,0.04)] flex flex-col justify-between">
      <div>
        {/* Card Header */}
        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-11 h-11 rounded-full bg-[#EDF3FD] flex items-center justify-center shrink-0">
            <img
              src="/emergency-assets/Clinic hours clock glyph.svg"
              alt=""
              className="w-8 h-8"
            />
          </div>
          <div>
            <h3 className="text-[19px] sm:text-[21px] font-bold text-[#0A1D37] leading-tight">
              OPD &amp; slot timings
            </h3>
            <p className="text-[12px] sm:text-[13px] font-semibold text-[#2B56D2] mt-0.5">
              Pre-book online for a confirmed token
            </p>
          </div>
        </div>

        {/* Schedule Rows */}
        <div className="divide-y divide-slate-100">
          {SCHEDULE_ROWS.map((row) => (
            <div
              key={row.day}
              className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
            >
              <span className="inline-flex items-center gap-2.5 text-[13px] font-bold text-[#0A1D37]">
                <span className={`w-2 h-2 rounded-full shrink-0 ${row.dotColor}`} />
                <span>{row.day}</span>
              </span>
              <span className="text-[12px] sm:text-[13px] text-[#64748B] pl-4 sm:pl-0">
                {row.hours}
              </span>
            </div>
          ))}
        </div>

        {/* Info Note */}
        <div className="mt-4 bg-[#F4F7FC] rounded-[10px] px-4 py-2.5 text-[12px] text-[#64748B]">
          Skip the waiting queue: book a clinic slot and walk in with your digital token.
        </div>
      </div>

      <div className="mt-5">
        <button
          type="button"
          onClick={onBookClinicVisit}
          className="inline-flex items-center gap-2 bg-[#2B56D2] hover:bg-[#1F42AD] text-white text-[13px] font-semibold px-5 py-2.5 rounded-full shadow-sm transition-all"
        >
          <span>Book in-clinic visit</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
