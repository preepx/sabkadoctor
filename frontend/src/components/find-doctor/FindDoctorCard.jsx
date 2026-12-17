import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Reusable 2-column horizontal doctor card for the Find Doctor page.
 */
export default function FindDoctorCard({ doctor, onBookSlot }) {
  return (
    <article className="bg-white rounded-[20px] border border-[#E2ECF5] shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_32px_rgba(15,23,42,0.08)] p-5 sm:p-6 flex flex-col justify-between transition-all duration-200">
      <div>
        {/* Top Row: Portrait + Details + Rating */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-4 min-w-0">
            {/* Doctor Portrait */}
            <div className="relative w-[84px] h-[94px] sm:w-[92px] sm:h-[102px] rounded-[14px] overflow-hidden bg-[#165D82] shrink-0">
              <img
                src={doctor.img}
                alt={doctor.name}
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute bottom-1.5 left-1.5 right-1.5 bg-[#0D7A5F]/90 backdrop-blur-sm text-white text-[10px] font-semibold text-center py-0.5 rounded-[6px] leading-tight">
                Slots Open
              </span>
            </div>

            {/* Name, Specialty, Qualification, Exp */}
            <div className="min-w-0">
              <h3 className="text-[18px] sm:text-[20px] font-bold text-[#0A1D37] leading-snug truncate">
                {doctor.name}
              </h3>
              <p className="text-[13px] font-semibold text-[#1857D6] mt-0.5 leading-snug">
                {doctor.specialtyName}
              </p>
              <p className="text-[11px] sm:text-[12px] text-[#64748B] mt-0.5 leading-snug">
                {doctor.qualification}
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-2 text-[11px]">
                <span className="text-[#475569] font-medium">{doctor.experience}</span>
                <span className="inline-flex items-center gap-1 text-[#087C60] font-semibold">
                  <img src="/find-doctor-assets/Shield check.svg" alt="" className="w-3.5 h-3.5" />
                  <span>Verified Specialist</span>
                </span>
              </div>
            </div>
          </div>

          {/* Rating Pill */}
          <div className="shrink-0 bg-[#FFF9EC] border border-[#FDE68A]/70 px-2.5 py-1 rounded-full inline-flex items-center gap-1 text-[11px] font-bold">
            <img src="/find-doctor-assets/Vector.svg" alt="" className="w-3 h-3" />
            <span className="text-[#0A1D37]">{doctor.rating}</span>
            <span className="text-[#64748B] font-medium">({doctor.reviewsCount})</span>
          </div>
        </div>

        {/* Clinic Hub Box */}
        <div className="mt-4 bg-[#F4F7FB] rounded-[12px] px-4 py-2.5 flex items-start gap-2.5 border border-slate-100">
          <img
            src="/find-doctor-assets/Location pin.svg"
            alt=""
            className="w-4 h-4 mt-0.5 shrink-0"
          />
          <div className="min-w-0">
            <span className="block text-[12px] sm:text-[13px] font-bold text-[#0A1D37] truncate leading-tight">
              {doctor.clinicName}
            </span>
            <span className="block text-[11px] text-[#64748B] mt-0.5">
              {doctor.city} Clinic Hub
            </span>
          </div>
        </div>

        {/* Doctor Bio */}
        <p className="mt-3.5 text-[12px] sm:text-[13px] text-[#64748B] leading-relaxed line-clamp-2">
          {doctor.about}
        </p>

        {/* Practicing Days */}
        <p className="mt-3 text-[12px]">
          <span className="text-[#64748B]">Practicing days: </span>
          <span className="font-semibold text-[#0A1D37]">
            {doctor.availableDays.join(', ')}
          </span>
        </p>
      </div>

      {/* Footer: Fee & Book Slot CTA */}
      <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
        <div>
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
            CONSULTATION FEE
          </span>
          <span className="text-[20px] sm:text-[22px] font-bold text-[#0A1D37]">
            {doctor.fee}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onBookSlot && onBookSlot(doctor)}
          className="inline-flex items-center gap-1.5 bg-[#1469EE] hover:bg-[#0F56C9] text-white px-5 py-2.5 rounded-[10px] text-[12px] font-bold uppercase tracking-wider shadow-sm transition-all"
        >
          <span>BOOK SLOT</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
}
