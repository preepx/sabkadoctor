import React from 'react';

export default function UpcomingConsultationCard({ consultation, onJoinRoom }) {
  return (
    <div className="bg-white rounded-[16px] border border-[#74BAFA] p-5 shadow-[0_6px_24px_rgba(14,133,242,0.06)]">
      <p className="text-[11px] font-bold tracking-[0.06em] uppercase text-[#0F172A]">
        UPCOMING CONSULTATION
      </p>

      <h3 className="text-[17px] font-bold text-[#0F172A] mt-2.5 leading-snug">
        {consultation.doctorName}
      </h3>
      <p className="text-[12.5px] text-[#64748B] mt-0.5">
        {consultation.specialty}
      </p>

      <div className="bg-[#F1F5F9] rounded-[10px] px-4 py-3 mt-4">
        <p className="text-[13px] font-semibold text-[#0F172A]">
          {consultation.dateTime}
        </p>
        <p className="text-[12px] text-[#475569] mt-0.5">
          {consultation.type} &bull; &#8377;{consultation.fee}
        </p>
      </div>

      <button
        type="button"
        onClick={onJoinRoom}
        className="w-full mt-4 py-2.5 px-4 rounded-full bg-gradient-to-r from-[#0B7CE6] to-[#34A4F6] text-white text-[13.5px] font-semibold shadow-[0_6px_16px_rgba(14,133,242,0.28)] hover:brightness-105 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2"
      >
        <span>Join video room</span>
        <img src="/profile-assets/arrow.svg" alt="" className="w-3 h-3" />
      </button>

      <p className="text-[12px] text-[#475569] mt-3">
        {consultation.connectNote}
      </p>
    </div>
  );
}
