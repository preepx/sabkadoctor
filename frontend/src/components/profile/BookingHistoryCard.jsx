import React from 'react';

export default function BookingHistoryCard({ booking, onViewDetails }) {
  const isCompleted = booking.status === 'Completed';

  return (
    <div className="bg-white rounded-[14px] px-4 py-4 sm:px-5 sm:py-4.5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] border border-white/90 hover:border-[#CBE6FD] transition-all flex items-stretch gap-3.5 sm:gap-4">
      {/* Left Vertical Status Accent Bar */}
      <div
        className={`w-[3px] rounded-full shrink-0 ${
          isCompleted ? 'bg-[#15803D]' : 'bg-[#DC2626]'
        }`}
      />

      <div className="flex-1 min-w-0">
        {/* Top Row: Doctor Avatar + Name + Specialty + Date */}
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0B7CE6] to-[#2BA0F6] text-white font-semibold text-[13px] flex items-center justify-center shrink-0 shadow-sm">
            {booking.initials}
          </div>

          <div className="min-w-0">
            <h3 className="text-[15px] font-bold text-[#0F172A] leading-snug truncate">
              {booking.doctorName}
            </h3>
            <p className="text-[12.5px] text-[#64748B] truncate">
              {booking.specialty}
            </p>
            <p className="text-[12px] font-medium text-[#1877F2] mt-0.5">
              {booking.type} &bull; {booking.dateTime}
            </p>
          </div>
        </div>

        {/* Bottom Row: Status Pill + Price + View Details Button */}
        <div className="mt-3.5 flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-[11.5px] font-semibold ${
              isCompleted
                ? 'bg-[#DCFCE7] text-[#15803D]'
                : 'bg-[#FEE2E2] text-[#DC2626]'
            }`}
          >
            {booking.status}
          </span>

          <span className="text-[14px] font-bold text-[#0F172A]">
            &#8377;{booking.fee}
          </span>

          <button
            type="button"
            onClick={() => onViewDetails(booking)}
            className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#0D7DE7] to-[#34A4F6] text-white text-[12px] font-semibold shadow-[0_4px_12px_rgba(14,133,242,0.24)] hover:brightness-105 active:scale-[0.98] transition-all"
          >
            View details
          </button>
        </div>
      </div>
    </div>
  );
}
