import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  X,
  Check,
  ArrowRight,
  ArrowLeft,
  Calendar,
  CheckCircle2,
} from 'lucide-react';

function formatIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDisplayDate(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, (m || 1) - 1, d || 1);
  return date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getShortClinic(clinicName = '') {
  const parts = String(clinicName).split(' - ');
  const right = parts[1] || parts[0] || '';
  return right.replace(/\s+Clinic$/i, '').trim() || clinicName;
}

export default function BookClinicSlotModal({
  isOpen,
  doctor,
  onClose,
  onViewMyBookings,
}) {
  const [step, setStep] = useState('slot'); // 'slot' | 'payment' | 'confirmed'
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [bookingToken, setBookingToken] = useState('');
  const dateInputRef = useRef(null);

  const upcomingSixDays = useMemo(() => {
    const list = [];
    const base = new Date();
    for (let i = 0; i < 6; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      list.push({
        iso: formatIsoDate(d),
        dayShort: d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(),
        dateNum: String(d.getDate()),
        isSunday: d.getDay() === 0,
      });
    }
    return list;
  }, []);

  const [selectedDate, setSelectedDate] = useState(() => {
    const second = upcomingSixDays[1] || upcomingSixDays[0];
    return second?.iso || formatIsoDate(new Date());
  });

  const timeSlots = useMemo(() => {
    const morning1 = doctor?.slots?.morning?.[0] || '09:30 AM';
    const morning2 = doctor?.slots?.morning?.[1] || '10:15 AM';
    const afternoon1 = doctor?.slots?.afternoon?.[0] || '02:15 PM';
    const evening1 = doctor?.slots?.evening?.[0] || '05:00 PM';
    return [
      { id: 'slot-1', period: 'Morning', time: morning1, booked: false },
      { id: 'slot-2', period: 'Morning', time: morning2, booked: false },
      { id: 'slot-3', period: 'Afternoon', time: afternoon1, booked: true },
      { id: 'slot-4', period: 'Evening', time: evening1, booked: false },
    ];
  }, [doctor]);

  const [selectedTime, setSelectedTime] = useState('10:15 AM');

  useEffect(() => {
    if (!isOpen || !doctor) return;
    setStep('slot');
    setAgreedTerms(true);
    const defaultDay = upcomingSixDays.find((d) => !d.isSunday) || upcomingSixDays[0];
    if (defaultDay) setSelectedDate(defaultDay.iso);
    setSelectedTime(doctor?.slots?.morning?.[1] || '10:15 AM');
  }, [isOpen, doctor, upcomingSixDays]);

  if (!isOpen || !doctor) return null;

  const availableCount = timeSlots.filter((s) => !s.booked).length;
  const formattedDate = formatDisplayDate(selectedDate);
  const shortClinic = getShortClinic(doctor.clinicName);

  const patientFullName = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem('meditics_user') || 'null');
      return saved?.fullName || saved?.name || 'Rahul Sharma';
    } catch {
      return 'Rahul Sharma';
    }
  })();

  const handleConfirmPayment = () => {
    const tokenNum = `SD-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingToken(tokenNum);

    try {
      const existing = JSON.parse(localStorage.getItem('meditics_appointments') || '[]');
      const newEntry = {
        id: tokenNum,
        tokenNumber: tokenNum,
        doctorId: doctor.id,
        doctorName: doctor.name,
        specialty: doctor.specialtyName,
        clinicName: doctor.clinicName,
        date: formattedDate,
        slot: selectedTime,
        fee: doctor.fee,
        consultType: 'in-person',
        status: 'Confirmed',
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem('meditics_appointments', JSON.stringify([newEntry, ...existing]));
      window.dispatchEvent(new Event('storage'));
    } catch {
      // ignore storage errors
    }

    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 lg:p-6 bg-slate-950/75 backdrop-blur-sm font-inter"
      role="dialog"
      aria-modal="true"
    >
      {/* ==================== STEP 1: BOOK CLINIC SLOT ==================== */}
      {step === 'slot' && (
        <div className="relative w-full max-w-[780px] bg-white rounded-[20px] shadow-2xl overflow-hidden max-h-[94vh] flex flex-col">
          {/* Blue Wave Header */}
          <div className="relative bg-[linear-gradient(90deg,#0061CD_0%,#47B8F7_100%)] px-5 sm:px-7 pt-4 pb-8 text-white shrink-0 overflow-hidden">
            <img
              src="/video-consult-assets/paymentbg.png"
              alt=""
              className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none select-none opacity-85"
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <img
                  src="/bookslot-assets/Background.svg"
                  alt=""
                  className="w-6 h-6 mt-0.5 shrink-0"
                />
                <div>
                  <h2 className="text-[18px] sm:text-[21px] font-bold text-white leading-tight">
                    Book Clinic Slot
                  </h2>
                  <p className="text-[12px] sm:text-[13px] text-white/90 mt-1">
                    {doctor.name} &bull; {doctor.clinicName}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close slot booking"
                className="w-9 h-9 rounded-full bg-white text-[#0F172A] flex items-center justify-center shadow-sm hover:bg-slate-100 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom White Wave */}
            <svg
              viewBox="0 0 1440 90"
              className="absolute bottom-0 left-0 w-full h-5 sm:h-6 pointer-events-none"
              preserveAspectRatio="none"
            >
              <path
                d="M0,24 C360,88 1080,0 1440,56 L1440,90 L0,90 Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>

          {/* Slot Picker Body */}
          <div className="p-4 sm:px-7 sm:py-5 overflow-y-auto no-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
              {/* Left: Date + Time Selection */}
              <div className="md:col-span-7">
                {/* Select Date Header + Native Calendar Picker */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-[14.5px] font-bold text-[#0F172A]">
                      Select date
                    </h3>
                    <div className="relative inline-flex">
                      <button
                        type="button"
                        onClick={() => {
                          const input = dateInputRef.current;
                          if (!input) return;
                          if (typeof input.showPicker === 'function') {
                            input.showPicker();
                          } else {
                            input.focus();
                            input.click();
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F1F5FC] hover:bg-[#E2ECFA] text-[#0B7CE6] text-[11px] font-semibold cursor-pointer transition-colors"
                      >
                        <Calendar className="w-3 h-3" />
                        <span>Calendar</span>
                      </button>
                      <input
                        ref={dateInputRef}
                        type="date"
                        min={formatIsoDate(new Date())}
                        value={selectedDate}
                        onChange={(e) => {
                          if (e.target.value) setSelectedDate(e.target.value);
                        }}
                        tabIndex={-1}
                        aria-hidden="true"
                        className="absolute left-0 top-full w-0 h-0 opacity-0 pointer-events-none"
                      />
                    </div>
                  </div>
                  <span className="text-[12px] text-[#64748B]">
                    Mon to Sat clinic hours
                  </span>
                </div>

                {/* 6 Date Pills */}
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-2.5">
                  {upcomingSixDays.map((day) => {
                    const isSelected = selectedDate === day.iso;
                    return (
                      <button
                        key={day.iso}
                        type="button"
                        onClick={() => setSelectedDate(day.iso)}
                        className={`py-2 px-1.5 rounded-[12px] border text-center transition-all ${
                          isSelected
                            ? 'bg-[linear-gradient(180deg,#0061CD_0%,#2FA4F7_100%)] text-white border-transparent shadow-[0_6px_14px_rgba(14,133,242,0.3)]'
                            : day.isSunday
                              ? 'bg-[#F8FAFC] border-slate-200 text-[#94A3B8] hover:border-slate-300'
                              : 'bg-white border-slate-200 text-[#0F172A] hover:border-[#74BAFA]'
                        }`}
                      >
                        <span
                          className={`block text-[10px] font-bold uppercase tracking-wider ${
                            isSelected ? 'text-white/90' : 'text-[#64748B]'
                          }`}
                        >
                          {day.dayShort}
                        </span>
                        <span className="block text-[16px] font-bold leading-tight mt-0.5">
                          {day.dateNum}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Select Time Header */}
                <div className="flex items-center justify-between gap-2 mt-5">
                  <h3 className="text-[14.5px] font-bold text-[#0F172A]">
                    Select time
                  </h3>
                  <span className="text-[12px] font-semibold text-[#15803D]">
                    {availableCount} slots available
                  </span>
                </div>

                {/* 2x2 Time Slots */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-2.5">
                  {timeSlots.map((slot) => {
                    const isSelected = selectedTime === slot.time && !slot.booked;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        disabled={slot.booked}
                        onClick={() => setSelectedTime(slot.time)}
                        className={`rounded-[12px] px-4 py-3 border text-left transition-all flex items-center justify-between gap-2 ${
                          slot.booked
                            ? 'bg-[#F1F5FC] border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                            : isSelected
                              ? 'bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] border-transparent text-white shadow-[0_6px_16px_rgba(14,133,242,0.28)]'
                              : 'bg-white border-slate-200 text-[#0F172A] hover:border-[#74BAFA]'
                        }`}
                      >
                        <div>
                          <span
                            className={`block text-[11px] font-medium ${
                              isSelected
                                ? 'text-white/90'
                                : slot.booked
                                  ? 'text-[#94A3B8]'
                                  : 'text-[#64748B]'
                            }`}
                          >
                            {slot.period}
                          </span>
                          <span className="block text-[14px] font-bold mt-0.5">
                            {slot.time}
                          </span>
                        </div>

                        {slot.booked && (
                          <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[10.5px] font-semibold text-[#64748B]">
                            Booked
                          </span>
                        )}

                        {isSelected && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white">
                            <span className="w-4 h-4 rounded-full border border-white/80 flex items-center justify-center">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                            <span>Selected</span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* SMS Confirmation Note */}
                <div className="mt-4 px-3.5 py-2.5 rounded-full bg-[#F8FAFD] border border-[#DCE6F2] flex items-center gap-2.5 text-[11.5px] sm:text-[12px] text-[#334155]">
                  <img
                    src="/bookslot-assets/SMS Icon.svg"
                    alt=""
                    className="w-4 h-4 shrink-0"
                  />
                  <span>Your token is confirmed by SMS once the booking is paid.</span>
                </div>
              </div>

              {/* Right: Summary Card */}
              <div className="md:col-span-5 rounded-[16px] border border-[#DCE6F2] bg-[#F8FAFD] p-4 sm:p-5">
                <div className="flex items-center gap-3 pb-3.5 border-b border-slate-200/80">
                  <img
                    src={doctor.img}
                    alt={doctor.name}
                    className="w-11 h-11 rounded-full object-cover object-top shrink-0 border border-white shadow-sm"
                  />
                  <div className="min-w-0">
                    <h4 className="text-[15px] font-bold text-[#0F172A] leading-snug truncate">
                      {doctor.name}
                    </h4>
                    <p className="text-[11.5px] text-[#64748B] truncate">
                      {doctor.specialtyName}
                    </p>
                    <p className="text-[11.5px] font-semibold text-[#B45309] mt-0.5">
                      Clinic visit &bull; {doctor.rating} &#9733;
                    </p>
                  </div>
                </div>

                <div className="py-3.5 space-y-2.5 text-[12.5px] border-b border-slate-200/80">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#64748B]">Date</span>
                    <span className="font-bold text-[#0F172A] text-right">
                      {formattedDate}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#64748B]">Time</span>
                    <span className="font-bold text-[#0F172A] text-right">
                      {selectedTime}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#64748B]">Clinic</span>
                    <span className="font-bold text-[#0F172A] text-right truncate max-w-[160px]">
                      {shortClinic}
                    </span>
                  </div>
                </div>

                <div className="py-3.5 space-y-1.5">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="text-[#64748B]">Consultation fee</span>
                    <span className="font-bold text-[#0F172A]">{doctor.fee}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[14.5px] font-bold text-[#0F172A]">
                      Total to pay
                    </span>
                    <span className="text-[20px] font-bold text-[#0F172A]">
                      {doctor.fee}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    disabled={!selectedTime}
                    onClick={() => setStep('payment')}
                    className="w-full py-2.5 px-4 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[13px] font-semibold shadow-[0_6px_16px_rgba(14,133,242,0.28)] hover:brightness-105 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2"
                  >
                    <span>Continue to payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full py-2 px-4 rounded-full border border-slate-200 bg-white text-[#0F172A] text-[12.5px] font-semibold hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to clinic list</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== STEP 2: CONFIRM PAYMENT ==================== */}
      {step === 'payment' && (
        <div className="relative w-full max-w-[780px] bg-white rounded-[20px] shadow-2xl overflow-hidden max-h-[94vh] flex flex-col">
          <div className="relative bg-[linear-gradient(90deg,#0061CD_0%,#47B8F7_100%)] px-5 sm:px-7 pt-4 pb-8 text-white shrink-0 overflow-hidden">
            <img
              src="/video-consult-assets/paymentbg.png"
              alt=""
              className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none select-none opacity-85"
            />
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <img
                  src="/video-consult-assets/fluent_payment-16-filled.svg"
                  alt=""
                  className="w-5 h-5 mt-1 shrink-0"
                />
                <div>
                  <h2 className="text-[18px] sm:text-[21px] font-bold text-white leading-tight">
                    Confirm Payment
                  </h2>
                  <p className="text-[12px] sm:text-[13px] text-white/90 mt-1">
                    Review your clinic booking before you pay
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close payment"
                className="w-9 h-9 rounded-full bg-white text-[#0F172A] flex items-center justify-center shadow-sm hover:bg-slate-100 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <svg
              viewBox="0 0 1440 90"
              className="absolute bottom-0 left-0 w-full h-5 sm:h-6 pointer-events-none"
              preserveAspectRatio="none"
            >
              <path
                d="M0,24 C360,88 1080,0 1440,56 L1440,90 L0,90 Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>

          <div className="p-4 sm:px-7 sm:py-5 overflow-y-auto no-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
              <div className="md:col-span-6 space-y-4">
                <div className="rounded-[16px] border border-[#DCE6F2] p-3.5 flex items-start justify-between gap-3 bg-white">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <img
                      src={doctor.img}
                      alt={doctor.name}
                      className="w-12 h-12 rounded-full object-cover object-top shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="text-[16px] font-bold text-[#0F172A] leading-snug truncate">
                        {doctor.name}
                      </h3>
                      <p className="text-[12.5px] text-[#64748B] truncate">
                        {doctor.specialtyName}
                      </p>
                      <p className="text-[12px] text-[#64748B] mt-0.5">
                        {doctor.qualification}
                      </p>
                      <p className="text-[12px] font-semibold text-[#B45309] mt-1">
                        &#9733; {doctor.rating} ({doctor.reviewsCount} reviews)
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white border border-[#86EFAC] text-[#15803D] text-[11px] font-semibold shrink-0">
                    &#10003; Verified
                  </span>
                </div>

                <div>
                  <h4 className="text-[15px] font-bold text-[#0F172A] mb-3">
                    Your clinic booking
                  </h4>
                  <div className="space-y-2.5 text-[13px]">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#64748B]">Type</span>
                      <span className="font-bold text-[#0F172A]">In-clinic OPD visit</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#64748B]">Date &amp; Time</span>
                      <span className="font-bold text-[#0F172A]">
                        {formattedDate} &bull; {selectedTime}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#64748B]">Patient</span>
                      <span className="font-bold text-[#0F172A]">{patientFullName}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#64748B]">Clinic</span>
                      <span className="font-bold text-[#0F172A]">{shortClinic}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:col-span-6 rounded-[16px] border border-[#DCE6F2] p-4 sm:p-5 bg-white">
                <h3 className="text-[16px] font-bold text-[#0F172A]">Payment summary</h3>
                <div className="mt-3 space-y-2 text-[13px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[#64748B]">Consultation fee</span>
                    <span className="font-bold text-[#0F172A]">{doctor.fee}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#64748B]">Taxes</span>
                    <span className="text-[#64748B]">As applicable</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-[14.5px] font-bold text-[#0F172A]">Total to pay</span>
                  <span className="text-[20px] font-bold text-[#0F172A]">{doctor.fee}</span>
                </div>

                <label className="mt-4 flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={agreedTerms}
                    onChange={(e) => setAgreedTerms(e.target.checked)}
                    className="sr-only"
                  />
                  <span
                    className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      agreedTerms
                        ? 'bg-[#3CA9F5] text-white'
                        : 'border border-slate-300 bg-white'
                    }`}
                  >
                    {agreedTerms && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <span className="text-[12px] text-[#334155] leading-snug">
                    I agree to the Terms and Refund &amp; Cancellation Policy.
                  </span>
                </label>

                <button
                  type="button"
                  disabled={!agreedTerms}
                  onClick={handleConfirmPayment}
                  className="mt-4 w-full py-2.5 px-5 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[13px] font-semibold shadow-[0_6px_16px_rgba(14,133,242,0.3)] hover:brightness-105 disabled:opacity-50 inline-flex items-center justify-center gap-2"
                >
                  <span>Pay {doctor.fee} securely</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setStep('slot')}
                  className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-[#0B7CE6] hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Change date or time</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== STEP 3: BOOKING CONFIRMED ==================== */}
      {step === 'confirmed' && (
        <div className="relative w-full max-w-[460px] bg-white rounded-[20px] shadow-2xl p-6 sm:p-8 text-center">
          <div className="w-14 h-14 rounded-full bg-[#E8F7EE] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 text-[#15803D]" />
          </div>
          <h3 className="text-[20px] font-bold text-[#0F172A] mt-4">
            Clinic Slot Confirmed!
          </h3>
          <p className="text-[13px] text-[#64748B] mt-1">
            Token <span className="font-bold text-[#0F172A]">{bookingToken}</span> has been
            confirmed for {formattedDate} at {selectedTime}.
          </p>
          <div className="mt-5 flex flex-col sm:flex-row gap-2.5 justify-center">
            {onViewMyBookings && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewMyBookings();
                }}
                className="px-5 py-2.5 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[13px] font-semibold shadow-sm"
              >
                View My Bookings
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-slate-200 text-[#0F172A] text-[13px] font-semibold hover:bg-slate-50"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
