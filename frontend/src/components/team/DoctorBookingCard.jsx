import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';

/**
 * Reusable featured doctor booking card matching the Figma design & appointment-assets.
 */
export default function DoctorBookingCard({ doctor, onSelectDoctor }) {
  const sampleSlots = [
    doctor.slots?.morning?.[1] || '09:30 AM',
    doctor.slots?.morning?.[2] || '11:00 AM',
    doctor.slots?.afternoon?.[1] || '02:15 PM',
    doctor.slots?.evening?.[0] || '05:30 PM',
  ];

  return (
    <div className="group bg-white rounded-[20px] border border-[#E2ECF5] shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_36px_rgba(15,23,42,0.09)] transition-all duration-200 hover:-translate-y-1 overflow-hidden flex flex-col justify-between">
      <div>
        {/* Top Doctor Portrait Banner */}
        <div className="relative aspect-[4/3.4] bg-[#165D82] overflow-hidden">
          <img
            src={doctor.img}
            alt={doctor.name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#041C33]/75 via-transparent to-black/15 pointer-events-none" />

          {/* Top-left: Slots Available Today */}
          <div className="absolute top-3.5 left-3.5 bg-[#106B50]/90 backdrop-blur-sm text-white text-[11px] font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
            <img src="/appointment-assets/Availability dot.svg" alt="" className="w-2 h-2" />
            <span>Slots Available Today</span>
          </div>

          {/* Top-right: Rating Pill */}
          <div className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1 text-[11px] font-bold shadow-sm">
            <img src="/appointment-assets/Vector.svg" alt="" className="w-3 h-3" />
            <span className="text-[#0A1D37]">{doctor.rating}</span>
            <span className="text-[#64748B] font-medium">({doctor.reviewsCount})</span>
          </div>

          {/* Bottom-left: Experience Pill */}
          <div className="absolute bottom-3.5 left-3.5 bg-black/45 backdrop-blur-sm text-white text-[11px] font-semibold px-3 py-1 rounded-full border border-white/15">
            {doctor.experience}
          </div>

          {/* Bottom-right: Verified Specialist */}
          <div className="absolute bottom-3.5 right-3.5 flex items-center gap-1.5 text-[#D1FAE5] text-[11px] font-semibold">
            <img src="/appointment-assets/Shield check.svg" alt="" className="w-3.5 h-3.5" />
            <span>Verified Specialist</span>
          </div>
        </div>

        {/* Doctor Details */}
        <div className="p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="text-[19px] sm:text-[20px] font-bold text-[#0A1D37] group-hover:text-[#1469EE] transition-colors leading-snug">
              {doctor.name}
            </h3>
            <p className="text-[13px] font-semibold text-[#1857D6] mt-0.5">
              {doctor.specialtyName}
            </p>
            <p className="text-[11px] sm:text-[12px] text-[#64748B] mt-0.5">
              {doctor.qualification}
            </p>
          </div>

          {/* Clinic Location Box */}
          <div className="flex items-start gap-2.5 bg-[#F4F7FB] rounded-[12px] px-3.5 py-2.5 border border-slate-100">
            <MapPin className="w-4 h-4 text-[#1469EE] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <span className="block text-[12px] font-bold text-[#0A1D37] truncate leading-tight">
                {doctor.clinicName}
              </span>
              <span className="block text-[11px] text-[#64748B] mt-0.5">
                {doctor.city} Clinic Hub
              </span>
            </div>
          </div>

          {/* Today's Live Slots */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0A1D37]">
                <img src="/appointment-assets/Clock.svg" alt="" className="w-3.5 h-3.5" />
                <span>Today&apos;s Live Slots:</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#07815D]">
                Available
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {sampleSlots.map((slot, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelectDoctor && onSelectDoctor(doctor.id)}
                  className="py-1.5 px-1 rounded-[8px] text-[11px] font-semibold text-center bg-[#EFF6FF] hover:bg-[#1469EE] text-[#1469EE] hover:text-white border border-[#DBEAFE] hover:border-[#1469EE] transition-colors"
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer: Consultation Fee & Book Slot CTA */}
      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3.5 border-t border-slate-100 flex items-center justify-between">
        <div>
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
            Consultation Fee
          </span>
          <span className="text-[20px] font-bold text-[#0A1D37]">
            {doctor.fee}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelectDoctor && onSelectDoctor(doctor.id)}
          className="inline-flex items-center gap-1.5 bg-[#1469EE] hover:bg-[#0F56C9] text-white px-4 py-2.5 rounded-[10px] text-[12px] font-bold uppercase tracking-wider shadow-sm transition-all"
        >
          <span>Book Slot</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
