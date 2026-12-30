import React from 'react';
import { Search, Stethoscope } from 'lucide-react';

const MOBILE_SPECIALTY_TABS = [
  { id: 'all', label: 'All' },
  { id: 'general-physician', label: 'Physician' },
  { id: 'orthopedics', label: 'Orthopedic' },
  { id: 'pediatrics', label: 'Pediatrics' },
  { id: 'dermatology', label: 'Dermatology' },
  { id: 'cardiology', label: 'Cardiology' },
  { id: 'neurology', label: 'Neurology' },
];

function getShortClinicLabel(clinicName = '') {
  const parts = String(clinicName).split(' - ');
  return (parts[1] || parts[0] || '').replace(/\s+Clinic$/i, '').trim();
}

function getShortRole(specialtyName = '') {
  return String(specialtyName).split('&')[0].trim();
}

export default function MobileFindDoctorsView({
  doctors = [],
  selectedSpecialty,
  onSelectSpecialty,
  searchQuery,
  onSearchChange,
  onResetFilters,
  onBookSlot,
  onVideoConsult,
}) {
  return (
    <div className="md:hidden bg-white min-h-screen px-4 pt-3 pb-24 font-inter">
      {/* 1. Eyebrow + Heading + Online Pill */}
      <div>
        <p className="text-[12px] font-bold text-[#0E85F2] tracking-tight">
          Verified Specialists
        </p>
        <div className="flex items-center justify-between gap-2 mt-1">
          <h1 className="text-[24px] font-extrabold text-[#0F172A] leading-tight tracking-[-0.02em]">
            Find your doctor
          </h1>

          <span className="px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#86EFAC] text-[#15803D] text-[11.5px] font-bold inline-flex items-center gap-1.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
            <span>4 Online</span>
          </span>
        </div>
      </div>

      {/* 2. Search Bar */}
      <div className="mt-3.5">
        <div className="bg-white border border-[#DCE6F2] rounded-full px-4 py-2.5 flex items-center gap-2.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <Search className="w-4 h-4 text-[#64748B] shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search name, specialty, or clinic"
            className="w-full bg-transparent text-[13px] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
          />
        </div>
      </div>

      {/* 3. Specialty Filter Pills */}
      <div className="mt-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {MOBILE_SPECIALTY_TABS.map((tab) => {
          const isActive = selectedSpecialty === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectSpecialty(tab.id)}
              className={`px-4 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap shrink-0 transition-all ${
                isActive
                  ? 'bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white shadow-sm'
                  : 'bg-white border border-[#DCE6F2] text-[#0F172A] hover:border-[#0B7CE6]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 4. Doctor Cards List */}
      {doctors.length === 0 ? (
        <div className="mt-6 bg-[#F8FAFD] rounded-[18px] border border-[#E2ECF5] p-8 text-center">
          <Stethoscope className="w-10 h-10 text-slate-400 mx-auto mb-2" />
          <p className="text-[14px] font-bold text-[#0F172A]">
            No matching doctors found
          </p>
          <p className="text-[12px] text-[#64748B] mt-1">
            Try clearing your search or choosing All specialties.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 px-5 py-2 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[12px] font-semibold"
          >
            Show All Doctors
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-3.5">
          {doctors.map((doc, idx) => {
            const expShort = String(doc.experience || '10+ Years Exp')
              .replace('Years Exp', 'yrs exp')
              .replace('+', '');
            const statusText = idx === 3 ? 'Video Ready' : 'Available Today';
            const shortClinic = getShortClinicLabel(doc.clinicName);
            const areaLabel = doc.city === 'New Delhi' ? 'South Delhi' : doc.city;

            return (
              <div
                key={doc.id}
                className="bg-white rounded-[18px] border border-[#E2ECF5] p-4 shadow-[0_4px_16px_rgba(15,23,42,0.04)]"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={doc.img}
                    alt={doc.name}
                    className="w-16 h-16 rounded-[14px] object-cover object-top shrink-0"
                  />

                  <div className="min-w-0">
                    <p className="text-[11.5px] font-bold text-[#15803D]">
                      {statusText}{' '}
                      <span className="text-[#0F172A]">
                        &bull; {doc.rating} &#9733;
                      </span>
                    </p>
                    <h2 className="text-[15.5px] font-bold text-[#0F172A] truncate mt-0.5">
                      {doc.name}
                    </h2>
                    <p className="text-[12px] text-[#64748B] truncate mt-0.5">
                      {getShortRole(doc.specialtyName)} &bull; {expShort}
                    </p>
                    <p className="text-[12px] text-[#64748B] truncate">
                      {areaLabel} &bull; {shortClinic}
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <p className="text-[15px] font-bold text-[#0F172A]">
                    {doc.fee}{' '}
                    <span className="text-[12.5px] font-normal text-[#64748B]">
                      visit
                    </span>
                  </p>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onVideoConsult && onVideoConsult(doc.specialtyId)}
                      className="px-4 py-1.5 rounded-full border border-[#BFD9F8] bg-white hover:bg-blue-50 text-[#0061CD] text-[12px] font-semibold transition-colors"
                    >
                      Video
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookSlot(doc)}
                      className="px-4 py-1.5 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[12px] font-semibold shadow-sm hover:brightness-105 transition-all"
                    >
                      Book Slot
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
