import React, { useState } from 'react';
import {
  Search,
  Video,
  PlusSquare,
  ArrowRight,
  Stethoscope,
  Phone,
} from 'lucide-react';
import CustomSelect from '../../components/common/CustomSelect';
import BookClinicSlotModal from '../../components/find-doctor/BookClinicSlotModal';
import { doctorsList } from '../../data/doctorsData';

const QUICK_SYMPTOMS = [
  'Fever',
  'Cold & Cough',
  'Skin & Acne',
  'Child Care',
  'Stomach Ache',
];

const SPECIALTY_OPTIONS = [
  { value: 'general-physician', label: 'General Physician' },
  { value: 'dermatology', label: 'Dermatology' },
  { value: 'gynecology', label: 'Gynecology' },
  { value: 'cardiology', label: 'Cardiology' },
  { value: 'pediatrics', label: 'Pediatrics' },
];

const WHEN_OPTIONS = [
  { value: 'now', label: 'Available now' },
  { value: 'today', label: 'Today' },
  { value: 'tomorrow', label: 'Tomorrow' },
];

const COMMON_CONCERNS = [
  {
    id: 'gynecology',
    title: 'Period or pregnancy',
    fee: '₹499',
    iconBg: 'bg-[#EEF2FF]',
    iconColor: 'text-[#3B5BDB]',
  },
  {
    id: 'dermatology',
    title: 'Skin or acne issues',
    fee: '₹449',
    iconBg: 'bg-[#E0F2FE]',
    iconColor: 'text-[#0284C7]',
  },
  {
    id: 'sexology',
    title: 'Sexual health',
    fee: '₹599',
    iconBg: 'bg-[#F3E8FF]',
    iconColor: 'text-[#7E22CE]',
  },
  {
    id: 'psychiatry',
    title: 'Stress or anxiety',
    fee: '₹699',
    iconBg: 'bg-[#FFE4E6]',
    iconColor: 'text-[#E11D48]',
  },
];

export default function MobileHomeView({
  onOpenBookingPage,
  onOpenVideoConsult,
  onQuickSearch,
  onViewMyBookings,
}) {
  const [searchText, setSearchText] = useState('');
  const [quickMode, setQuickMode] = useState('video'); // 'video' | 'clinic'
  const [quickSpecialty, setQuickSpecialty] = useState('general-physician');
  const [quickWhen, setQuickWhen] = useState('now');
  const [slotDoctor, setSlotDoctor] = useState(null);

  const topDoctors = doctorsList.slice(0, 2);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onQuickSearch?.({ specialty: 'all', location: 'all', q: searchText });
  };

  const handleQuickStartSubmit = (e) => {
    e.preventDefault();
    if (quickMode === 'video') {
      onOpenVideoConsult?.(quickSpecialty);
    } else {
      onQuickSearch?.({ specialty: quickSpecialty, location: 'all' });
    }
  };

  return (
    <div className="md:hidden bg-white min-h-screen px-4 pt-3 pb-24 font-inter">
      {/* 1. Eyebrow + Heading + 60s Live Pill */}
      <div>
        <p className="text-[12px] font-bold text-[#0E85F2] tracking-tight">
          24/7 Care Ready
        </p>
        <div className="flex items-start justify-between gap-2 mt-1">
          <h1 className="text-[24px] font-extrabold text-[#0F172A] leading-[1.18] tracking-[-0.02em]">
            How can we help
            <br />
            today?
          </h1>

          <span className="mt-1 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#86EFAC] text-[#15803D] text-[11.5px] font-bold inline-flex items-center gap-1.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
            <span>60s Live</span>
          </span>
        </div>
      </div>

      {/* 2. Search Bar */}
      <form onSubmit={handleSearchSubmit} className="mt-3.5">
        <div className="bg-white border border-[#DCE6F2] rounded-full px-4 py-2.5 flex items-center gap-2.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <Search className="w-4 h-4 text-[#64748B] shrink-0" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search doctors, symptoms, or clinics"
            className="w-full bg-transparent text-[13px] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
          />
        </div>
      </form>

      {/* 3. Symptom Quick Pills */}
      <div className="mt-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {QUICK_SYMPTOMS.map((symptom) => (
          <button
            key={symptom}
            type="button"
            onClick={() => onOpenVideoConsult?.('all')}
            className="px-3.5 py-1.5 rounded-full bg-white border border-[#DCE6F2] text-[12px] font-semibold text-[#0F172A] whitespace-nowrap shrink-0 hover:border-[#0B7CE6] transition-colors"
          >
            {symptom}
          </button>
        ))}
      </div>

      {/* 4. Two Main Action Cards */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        {/* Video Consult Card */}
        <button
          type="button"
          onClick={() => onOpenVideoConsult?.('all')}
          className="text-left rounded-[18px] p-4 bg-[linear-gradient(145deg,#0061CD_0%,#34A4F6_100%)] text-white shadow-[0_10px_24px_rgba(14,133,242,0.28)] flex flex-col justify-between min-h-[144px] active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center justify-between gap-2 w-full">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <Video className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="px-3 py-0.5 rounded-full bg-white text-[#0061CD] text-[11.5px] font-bold">
              60s
            </span>
          </div>

          <div className="mt-4">
            <p className="text-[15px] font-bold text-white leading-tight">
              Video Consult
            </p>
            <p className="text-[11.5px] text-white/90 mt-1">
              Talk to a doctor now
            </p>
          </div>
        </button>

        {/* Clinic Visit Card */}
        <button
          type="button"
          onClick={onOpenBookingPage}
          className="text-left rounded-[18px] p-4 bg-white border border-[#E2ECF5] shadow-[0_4px_16px_rgba(15,23,42,0.04)] flex flex-col justify-between min-h-[144px] active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center justify-between gap-2 w-full">
            <div className="w-10 h-10 rounded-full bg-[#EAF4FD] flex items-center justify-center">
              <PlusSquare className="w-5 h-5 text-[#0061CD]" />
            </div>
            <span className="px-3 py-0.5 rounded-full bg-[#F8FAFD] border border-[#DCE6F2] text-[#0061CD] text-[11.5px] font-bold">
              OPD
            </span>
          </div>

          <div className="mt-4">
            <p className="text-[15px] font-bold text-[#0F172A] leading-tight">
              Clinic Visit
            </p>
            <p className="text-[11.5px] text-[#64748B] mt-1">
              Book nearby slot
            </p>
          </div>
        </button>
      </div>

      {/* 5. Quick Start Card */}
      <form
        onSubmit={handleQuickStartSubmit}
        className="mt-4 bg-white rounded-[18px] border border-[#E2ECF5] shadow-[0_6px_20px_rgba(15,23,42,0.04)] p-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[15px] font-bold text-[#0F172A]">Quick Start</h2>

          <div className="bg-[#F1F5FC] p-1 rounded-full inline-flex items-center">
            <button
              type="button"
              onClick={() => setQuickMode('video')}
              className={`px-3.5 py-1 rounded-full text-[12px] font-semibold transition-all ${
                quickMode === 'video'
                  ? 'bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white shadow-sm'
                  : 'text-[#475569]'
              }`}
            >
              Video
            </button>
            <button
              type="button"
              onClick={() => setQuickMode('clinic')}
              className={`px-3.5 py-1 rounded-full text-[12px] font-semibold transition-all ${
                quickMode === 'clinic'
                  ? 'bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white shadow-sm'
                  : 'text-[#475569]'
              }`}
            >
              Clinic
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 mt-3">
          <CustomSelect
            value={quickSpecialty}
            onChange={setQuickSpecialty}
            options={SPECIALTY_OPTIONS}
            triggerClassName="bg-white border border-[#DCE6F2] rounded-full px-3.5 py-2 text-[12px] font-medium text-[#0F172A]"
          />
          <CustomSelect
            value={quickWhen}
            onChange={setQuickWhen}
            options={WHEN_OPTIONS}
            triggerClassName="bg-white border border-[#DCE6F2] rounded-full px-3.5 py-2 text-[12px] font-medium text-[#0F172A]"
          />
        </div>

        <button
          type="submit"
          className="mt-3 w-full py-2.5 px-4 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[13px] font-semibold shadow-[0_6px_16px_rgba(14,133,242,0.28)] inline-flex items-center justify-center gap-1.5"
        >
          <span>Find Available Doctor</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* 6. Common Concerns */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-bold text-[#0F172A]">Common Concerns</h2>
          <button
            type="button"
            onClick={() => onOpenVideoConsult?.('all')}
            className="text-[12.5px] font-semibold text-[#0B7CE6]"
          >
            See all
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {COMMON_CONCERNS.map((concern) => (
            <button
              key={concern.id}
              type="button"
              onClick={() => onOpenVideoConsult?.(concern.id)}
              className="text-left bg-white rounded-[16px] border border-[#E2ECF5] p-3.5 shadow-[0_4px_14px_rgba(15,23,42,0.03)] flex flex-col justify-between min-h-[118px]"
            >
              <div>
                <div
                  className={`w-9 h-9 rounded-full ${concern.iconBg} flex items-center justify-center`}
                >
                  <Stethoscope className={`w-4 h-4 ${concern.iconColor}`} />
                </div>
                <p className="text-[13px] font-bold text-[#0F172A] mt-2.5 leading-snug">
                  {concern.title}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between text-[12px]">
                <span className="font-bold text-[#0F172A]">{concern.fee}</span>
                <span className="font-semibold text-[#0B7CE6] inline-flex items-center gap-1">
                  <span>Consult</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 7. Top Doctors Today */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-bold text-[#0F172A]">Top Doctors Today</h2>
          <button
            type="button"
            onClick={onOpenBookingPage}
            className="text-[12.5px] font-semibold text-[#0B7CE6]"
          >
            View all
          </button>
        </div>

        <div className="space-y-3">
          {topDoctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-[16px] border border-[#E2ECF5] p-3.5 shadow-[0_4px_14px_rgba(15,23,42,0.03)]"
            >
              <div className="flex items-center gap-3">
                <img
                  src={doc.img}
                  alt={doc.name}
                  className="w-14 h-14 rounded-[12px] object-cover object-top shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[11.5px] font-bold text-[#15803D]">
                    Available Today <span className="text-[#0F172A]">&bull; {doc.rating} &#9733;</span>
                  </p>
                  <h3 className="text-[15px] font-bold text-[#0F172A] truncate mt-0.5">
                    {doc.name}
                  </h3>
                  <p className="text-[12px] text-[#64748B] truncate">
                    {doc.specialtyName.split('&')[0].trim()} &bull; {doc.city}
                  </p>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                <p className="text-[14px] font-bold text-[#0F172A]">
                  {doc.fee}{' '}
                  <span className="text-[12px] font-normal text-[#64748B]">visit</span>
                </p>

                <button
                  type="button"
                  onClick={() => setSlotDoctor(doc)}
                  className="px-5 py-1.5 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[12px] font-semibold shadow-sm"
                >
                  Book Slot
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 8. Health Packages */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-bold text-[#0F172A]">Health Packages</h2>
          <button
            type="button"
            onClick={onOpenBookingPage}
            className="text-[12.5px] font-semibold text-[#0B7CE6]"
          >
            Home Collection
          </button>
        </div>

        <div className="space-y-3">
          <div className="bg-[#F4F8FE] rounded-[16px] border border-[#CFE2FC] p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11.5px] font-bold text-[#0B7CE6]">Save &#8377;1,700</p>
              <h3 className="text-[15px] font-bold text-[#0F172A] mt-0.5">
                Full Body Wellness
              </h3>
              <p className="text-[11.5px] text-[#64748B] mt-0.5">
                84 lab tests &bull; Same-day report
              </p>
            </div>

            <div className="text-right shrink-0">
              <p className="text-[15px] font-bold text-[#0F172A]">&#8377;1,299</p>
              <button
                type="button"
                onClick={onOpenBookingPage}
                className="mt-1.5 px-5 py-1.5 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[12px] font-semibold shadow-sm"
              >
                Book
              </button>
            </div>
          </div>

          <div className="bg-white rounded-[16px] border border-[#E2ECF5] p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11.5px] font-bold text-[#9A3412]">Cardiac Special</p>
              <h3 className="text-[15px] font-bold text-[#0F172A] mt-0.5">
                Heart Care Checkup
              </h3>
              <p className="text-[11.5px] text-[#64748B] mt-0.5">
                ECG, Echo, Lipid &amp; Cardiologist
              </p>
            </div>

            <div className="text-right shrink-0">
              <p className="text-[15px] font-bold text-[#0F172A]">&#8377;2,199</p>
              <button
                type="button"
                onClick={onOpenBookingPage}
                className="mt-1.5 px-5 py-1.5 rounded-full bg-[#9A3412] text-white text-[12px] font-semibold shadow-sm"
              >
                Book
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 9. 24/7 Emergency Banner */}
      <div className="mt-4 rounded-[16px] bg-[#FDF1F1] border border-[#F5C6CB] px-4 py-3.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#B91C1C]">
            24/7 EMERGENCY
          </p>
          <p className="text-[14px] font-bold text-[#0F172A] mt-0.5">
            Urgent Care &amp; Ambulance
          </p>
        </div>

        <a
          href="tel:108"
          className="px-4 py-2 rounded-full bg-[#C81E1E] hover:bg-[#B91C1C] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 shrink-0 shadow-sm"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Call Now</span>
        </a>
      </div>

      <BookClinicSlotModal
        isOpen={Boolean(slotDoctor)}
        doctor={slotDoctor}
        onClose={() => setSlotDoctor(null)}
        onViewMyBookings={onViewMyBookings}
      />
    </div>
  );
}
