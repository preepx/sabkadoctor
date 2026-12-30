import React, { useState, useMemo, useEffect } from 'react';
import {
  doctorsList
} from '../data/doctorsData';
import FindDoctorHero from '../components/find-doctor/FindDoctorHero';
import DoctorFilterCard from '../components/find-doctor/DoctorFilterCard';
import FindDoctorCard from '../components/find-doctor/FindDoctorCard';
import BookClinicSlotModal from '../components/find-doctor/BookClinicSlotModal';
import { MobileFindDoctorsView } from '../mobile';
import CustomSelect from '../components/common/CustomSelect';
import {
  Calendar as CalendarIcon,
  MapPin,
  Stethoscope,
  Clock,
  Star,
  CheckCircle2,
  User,
  Phone,
  Mail,
  ArrowRight,
  ArrowLeft,
  Printer,
  Building2,
  Video,
  ChevronRight,
  ShieldCheck,
  Award,
  CalendarCheck
} from 'lucide-react';

export default function DoctorBookingPage({
  preSelectedDoctorId = null,
  initialSpecialty = 'all',
  initialLocation = 'all',
  onBackToHome,
  onViewMyBookings,
  onVideoConsult,
}) {
  const [selectedSpecialty, setSelectedSpecialty] = useState(initialSpecialty);
  const [selectedLocation, setSelectedLocation] = useState(initialLocation);
  const [searchDoctorName, setSearchDoctorName] = useState('');
  const [quickFilterTab, setQuickFilterTab] = useState('all');

  // Selected doctor state
  const [selectedDoctor, setSelectedDoctor] = useState(() => {
    if (preSelectedDoctorId) {
      return doctorsList.find(d => d.id === preSelectedDoctorId) || null;
    }
    return null;
  });
  const [slotModalDoctor, setSlotModalDoctor] = useState(null);

  // Step: 'select-slot' or 'patient-details' or 'confirmation'
  const [step, setStep] = useState(preSelectedDoctorId ? 'select-slot' : 'doctor-list');

  // Dates
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const formatDateForInput = (d) => d.toISOString().split('T')[0];

  const [selectedDate, setSelectedDate] = useState(formatDateForInput(tomorrow));
  const [selectedSlot, setSelectedSlot] = useState('');
  const [consultType, setConsultType] = useState('in-person');

  // Patient Info
  const [patientData, setPatientData] = useState({
    fullName: '',
    phone: '',
    email: '',
    age: '',
    gender: 'Male',
    symptoms: '',
    termsAgreed: true,
  });

  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Scroll to top on doctor select or step change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step, selectedDoctor]);

  // Filtered doctors list
  const filteredDoctors = useMemo(() => {
    return doctorsList.filter(doc => {
      const matchSpecialty = selectedSpecialty === 'all' || doc.specialtyId === selectedSpecialty;
      const matchLocation = selectedLocation === 'all' || doc.locationId === selectedLocation;
      const matchName = !searchDoctorName ||
        doc.name.toLowerCase().includes(searchDoctorName.toLowerCase()) ||
        doc.specialtyName.toLowerCase().includes(searchDoctorName.toLowerCase()) ||
        doc.city.toLowerCase().includes(searchDoctorName.toLowerCase());
      return matchSpecialty && matchLocation && matchName;
    });
  }, [selectedSpecialty, selectedLocation, searchDoctorName]);

  // Upcoming 7 Days helper
  const upcomingDays = useMemo(() => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const isToday = i === 0;
      const isTomorrow = i === 1;
      const label = isToday ? 'Today' : isTomorrow ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' });
      days.push({
        dateStr: formatDateForInput(d),
        label,
        dayNum: d.getDate(),
        month: d.toLocaleDateString('en-US', { month: 'short' })
      });
    }
    return days;
  }, []);

  const handleDoctorPick = (doc) => {
    setSelectedDoctor(doc);
    setSelectedSlot('');
    setStep('select-slot');
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!patientData.fullName || !patientData.phone || !patientData.email) {
      alert('Please fill out all required patient contact fields.');
      return;
    }
    if (!selectedSlot) {
      alert('Please select an available time slot.');
      setStep('select-slot');
      return;
    }

    const bookingId = 'MED-' + Math.floor(100000 + Math.random() * 900000);
    const tokenNumber = Math.floor(1 + Math.random() * 25);

    const bookingRecord = {
      bookingId,
      tokenNumber,
      doctor: selectedDoctor,
      date: selectedDate,
      slot: selectedSlot,
      consultType,
      patient: patientData,
      createdAt: new Date().toISOString(),
    };

    // Save to localStorage
    try {
      const existing = JSON.parse(localStorage.getItem('meditics_appointments') || '[]');
      existing.unshift(bookingRecord);
      localStorage.setItem('meditics_appointments', JSON.stringify(existing));
    } catch (err) {
      console.warn('LocalStorage error:', err);
    }

    setConfirmedBooking(bookingRecord);
    setStep('confirmation');
  };

  const resetAll = () => {
    setSelectedDoctor(null);
    setSelectedSlot('');
    setConfirmedBooking(null);
    setStep('doctor-list');
  };

  const clearAllFilters = () => {
    setSelectedSpecialty('all');
    setSelectedLocation('all');
    setSearchDoctorName('');
    setQuickFilterTab('all');
  };

  return (
    <div className="bg-[#EAF3FC] min-h-screen font-inter">
      {/* Dedicated Mobile Find Doctors View (< md) */}
      {step === 'doctor-list' && (
        <MobileFindDoctorsView
          doctors={filteredDoctors}
          selectedSpecialty={selectedSpecialty}
          onSelectSpecialty={setSelectedSpecialty}
          searchQuery={searchDoctorName}
          onSearchChange={setSearchDoctorName}
          onResetFilters={clearAllFilters}
          onBookSlot={(pickedDoc) => setSlotModalDoctor(pickedDoc)}
          onVideoConsult={onVideoConsult}
        />
      )}

      {/* Desktop & Tablet View (md+) */}
      <div className={step === 'doctor-list' ? 'hidden md:block' : ''}>
      {/* Hero Banner */}
      <FindDoctorHero
        onBackToHome={onBackToHome}
        onViewMyBookings={onViewMyBookings}
      />

      {/* Floating Filter Card (shown on doctor-list step) */}
      {step === 'doctor-list' && (
        <DoctorFilterCard
          selectedSpecialty={selectedSpecialty}
          onSpecialtyChange={setSelectedSpecialty}
          selectedLocation={selectedLocation}
          onLocationChange={setSelectedLocation}
          searchQuery={searchDoctorName}
          onSearchChange={setSearchDoctorName}
          onClearAll={clearAllFilters}
          onVideoConsult={onVideoConsult}
        />
      )}

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* ================= VIEW 1: DOCTORS LIST & FILTER PAGE ================= */}
        {step === 'doctor-list' && (
          <div>
            {/* Section Header */}
            <div className="mb-6">
              <span className="block text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.06em] text-[#1D5FD6]">
                VERIFIED DOCTOR BOOKING
              </span>
              <h2 className="text-[26px] sm:text-[32px] font-bold text-[#0A1D37] tracking-[-0.02em] leading-tight mt-1">
                Available Doctors &amp; Consultants ({filteredDoctors.length})
              </h2>
              <p className="text-[13px] sm:text-[14px] text-[#64748B] mt-1">
                Select any doctor to view their live date calendar and available consultation slots.
              </p>
            </div>

            {/* Quick Filter Pill Tabs */}
            <div className="flex flex-wrap items-center gap-2.5 mb-8">
              {[
                { id: 'all', label: `All doctors (${doctorsList.length})` },
                { id: 'slots-today', label: 'Slots open today' },
                { id: 'video', label: 'Video consult' },
                { id: 'verified', label: 'Verified' },
              ].map((tab) => {
                const isActive = quickFilterTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      if (tab.id === 'video' && onVideoConsult) {
                        onVideoConsult('all');
                        return;
                      }
                      setQuickFilterTab(tab.id);
                    }}
                    className={`px-4 py-2 rounded-full text-[12px] sm:text-[13px] font-semibold transition-all ${isActive
                      ? 'bg-[#1469EE] text-white shadow-sm'
                      : 'bg-white text-[#0A1D37] border border-[#E2ECF5] hover:border-[#1469EE]/40'
                      }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Matching Doctors 2-Column Grid */}
            {filteredDoctors.length === 0 ? (
              <div className="bg-white rounded-[20px] p-12 text-center border border-[#E2ECF5] space-y-4">
                <Stethoscope className="w-12 h-12 text-slate-400 mx-auto" />
                <h4 className="text-lg font-bold text-[#0A1D37]">
                  No doctors match your selected criteria
                </h4>
                <p className="text-xs text-[#64748B] max-w-md mx-auto">
                  Try choosing &lsquo;All Health Specialties&rsquo; or another city location to find practicing specialists.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 rounded-[10px] bg-[#1469EE] text-white text-xs font-bold uppercase tracking-wider"
                >
                  Show All Doctors
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredDoctors.map((doc) => (
                  <FindDoctorCard
                    key={doc.id}
                    doctor={doc}
                    onBookSlot={(pickedDoc) => setSlotModalDoctor(pickedDoc)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================= VIEW 2: DOCTOR PROFILE & SLOT PICKER PAGE ================= */}
        {step === 'select-slot' && selectedDoctor && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Left Doctor Overview Profile Sidebar (4 Cols) */}
            <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 shadow-md border border-slate-200 space-y-6">

              <div className="text-center">
                <img
                  src={selectedDoctor.img}
                  alt={selectedDoctor.name}
                  className="w-32 h-32 rounded-3xl object-cover mx-auto border-4 border-white shadow-xl"
                />
                <h3 className="text-xl font-extrabold text-[#041C33] mt-4">
                  {selectedDoctor.name}
                </h3>
                <p className="text-xs font-bold text-[#0D6DFD]">
                  {selectedDoctor.specialtyName}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {selectedDoctor.qualification}
                </p>

                <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-amber-500 mt-2 bg-amber-50 py-1 px-3 rounded-full w-max mx-auto">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{selectedDoctor.rating} Rating</span>
                  <span className="text-slate-400">({selectedDoctor.reviewsCount} reviews)</span>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-100 text-xs">
                <div className="flex items-start gap-2.5 text-slate-700">
                  <Award className="w-4 h-4 text-[#0D6DFD] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Experience</span>
                    <span className="text-slate-500">{selectedDoctor.experience}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-slate-700">
                  <MapPin className="w-4 h-4 text-[#0D6DFD] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Hospital / Clinic</span>
                    <span className="text-slate-600 block">{selectedDoctor.clinicName}</span>
                    <span className="text-[11px] text-slate-400">
                      {locations.find(l => l.id === selectedDoctor.locationId)?.address}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-slate-700">
                  <Clock className="w-4 h-4 text-[#0D6DFD] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Available Days</span>
                    <span className="text-slate-500">{selectedDoctor.availableDays.join(', ')}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blue-50/70 rounded-2xl border border-blue-100">
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Standard Consultation Fee</span>
                <span className="text-2xl font-extrabold text-[#041C33]">{selectedDoctor.fee}</span>
                <span className="text-[11px] text-slate-500 block mt-0.5">Includes in-clinic physical checkup / digital prescription</span>
              </div>

              <button
                type="button"
                onClick={() => setStep('doctor-list')}
                className="w-full text-center text-xs font-bold text-[#0D6DFD] hover:underline"
              >
                ← Choose Another Doctor
              </button>

            </div>

            {/* Right Slot Picker & Form Area (8 Cols) */}
            <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-8">

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#0D6DFD] block mb-1">
                  Slot Booking
                </span>
                <h3 className="text-2xl font-extrabold text-[#041C33]">
                  Select Date, Mode & Available Time Slot
                </h3>
              </div>

              {/* Consultation Mode */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Step 1: Choose Consultation Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setConsultType('in-person')}
                    className={`p-4 rounded-2xl border text-left flex items-center gap-3.5 transition-all ${consultType === 'in-person'
                      ? 'border-[#0D6DFD] bg-blue-50/60 ring-2 ring-[#0D6DFD]/20 text-[#041C33]'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                      }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0D6DFD] flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">Clinic In-Person Visit</div>
                      <div className="text-xs text-slate-500">Physical consultation at {selectedDoctor.city} clinic</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setConsultType('video')}
                    className={`p-4 rounded-2xl border text-left flex items-center gap-3.5 transition-all ${consultType === 'video'
                      ? 'border-[#0D6DFD] bg-blue-50/60 ring-2 ring-[#0D6DFD]/20 text-[#041C33]'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                      }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                      <Video className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">Online Video Consultation</div>
                      <div className="text-xs text-slate-500">Secure HD call from home on phone/laptop</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Date Selection */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <CalendarIcon className="w-4 h-4 text-[#0D6DFD]" />
                    <span>Step 2: Choose Appointment Date</span>
                  </label>

                  <input
                    type="date"
                    min={formatDateForInput(today)}
                    value={selectedDate}
                    onChange={(e) => {
                      setSelectedDate(e.target.value);
                      setSelectedSlot('');
                    }}
                    className="text-xs border border-slate-300 rounded-lg px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#0D6DFD]"
                  />
                </div>

                <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
                  {upcomingDays.map((d, idx) => {
                    const isSelected = selectedDate === d.dateStr;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSelectedDate(d.dateStr);
                          setSelectedSlot('');
                        }}
                        className={`flex-shrink-0 px-4 py-3 rounded-2xl text-center border transition-all ${isSelected
                          ? 'bg-[#0D6DFD] text-white border-[#0D6DFD] shadow-lg scale-105'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                      >
                        <span className="block text-[11px] font-semibold opacity-90">{d.label}</span>
                        <span className="block text-base font-extrabold">{d.dayNum} {d.month}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots */}
              <div className="space-y-5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#0D6DFD]" />
                  <span>Step 3: Select Available Time Slot for {selectedDate}</span>
                </label>

                {/* Morning Slots */}
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                    🌅 Morning Slots (09:00 AM - 12:00 PM)
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
                    {selectedDoctor.slots.morning.map((slot, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all ${selectedSlot === slot
                          ? 'bg-[#041C33] text-[#DBE9A1] border-[#041C33] shadow-lg scale-105'
                          : 'bg-slate-50 hover:bg-blue-50 text-slate-800 border-slate-200 hover:border-[#0D6DFD]'
                          }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Afternoon Slots */}
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                    ☀️ Afternoon Slots (01:00 PM - 04:00 PM)
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
                    {selectedDoctor.slots.afternoon.map((slot, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all ${selectedSlot === slot
                          ? 'bg-[#041C33] text-[#DBE9A1] border-[#041C33] shadow-lg scale-105'
                          : 'bg-slate-50 hover:bg-blue-50 text-slate-800 border-slate-200 hover:border-[#0D6DFD]'
                          }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Evening Slots */}
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                    🌙 Evening Slots (05:00 PM - 08:00 PM)
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
                    {selectedDoctor.slots.evening.map((slot, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all ${selectedSlot === slot
                          ? 'bg-[#041C33] text-[#DBE9A1] border-[#041C33] shadow-lg scale-105'
                          : 'bg-slate-50 hover:bg-blue-50 text-slate-800 border-slate-200 hover:border-[#0D6DFD]'
                          }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Patient Form Direct Accordion */}
              <div className="pt-6 border-t border-slate-200">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#0D6DFD]" />
                  <span>Step 4: Enter Patient Details</span>
                </label>

                <form onSubmit={handleConfirmBooking} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Patient Full Name *"
                        value={patientData.fullName}
                        onChange={(e) => setPatientData({ ...patientData, fullName: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                      />
                    </div>

                    <div>
                      <input
                        type="tel"
                        required
                        placeholder="Mobile Number (for SMS & Token) *"
                        value={patientData.phone}
                        onChange={(e) => setPatientData({ ...patientData, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                      />
                    </div>

                    <div>
                      <input
                        type="email"
                        required
                        placeholder="Email Address *"
                        value={patientData.email}
                        onChange={(e) => setPatientData({ ...patientData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        min="1"
                        max="120"
                        placeholder="Age"
                        value={patientData.age}
                        onChange={(e) => setPatientData({ ...patientData, age: e.target.value })}
                        className="w-full px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                      />
                      <CustomSelect
                        value={patientData.gender}
                        onChange={(val) => setPatientData({ ...patientData, gender: val })}
                        options={['Male', 'Female', 'Other']}
                        triggerClassName="px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                      />
                    </div>
                  </div>

                  <div>
                    <textarea
                      rows={2}
                      placeholder="Briefly describe health problem / symptoms (optional)..."
                      value={patientData.symptoms}
                      onChange={(e) => setPatientData({ ...patientData, symptoms: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={patientData.termsAgreed}
                        onChange={(e) => setPatientData({ ...patientData, termsAgreed: e.target.checked })}
                        className="w-4 h-4 rounded text-[#0D6DFD] focus:ring-[#0D6DFD]"
                      />
                      <span>I agree to clinic policies and confirm accurate patient details.</span>
                    </label>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="text-xs text-slate-500">
                      Selected Slot: {selectedSlot ? <strong className="text-[#0D6DFD]">{selectedDate} at {selectedSlot}</strong> : <span className="text-red-500 font-bold">Please select a time slot above</span>}
                    </div>

                    <button
                      type="submit"
                      disabled={!selectedSlot}
                      className={`inline-flex items-center gap-2 px-8 py-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-xl ${selectedSlot
                        ? 'bg-[#0D6DFD] hover:bg-[#041C33] text-white hover:scale-105'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                    >
                      <span>CONFIRM & BOOK SLOT</span>
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </div>

            </div>

          </div>
        )}

        {/* ================= VIEW 3: CONFIRMED BOOKING PASS ================= */}
        {step === 'confirmation' && confirmedBooking && (
          <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in">

            <div className="text-center space-y-2 py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-extrabold text-[#041C33]">
                Appointment Successfully Confirmed!
              </h2>
              <p className="text-sm text-slate-500">
                Your consultation token is active. An SMS reminder has been dispatched to <strong>{confirmedBooking.patient.phone}</strong>.
              </p>
            </div>

            {/* Premium Digital Appointment Pass */}
            <div className="bg-gradient-to-br from-[#041C33] via-[#0C1B33] to-[#041C33] text-white rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-[#DBE9A1]/30 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="flex items-center select-none">
                    <span className="w-2 h-2 rounded-full bg-[#14BEF0] mr-1" />
                    <span className="text-sm font-black tracking-tight text-white">
                      sabka<span className="text-[#14BEF0]">doctor</span>
                    </span>
                  </div>
                  <span className="text-xs uppercase tracking-widest text-[#DBE9A1] font-bold">Digital Token Pass</span>
                </div>
                <div className="bg-[#0D6DFD] text-white text-xs font-extrabold px-3 py-1 rounded-full shadow">
                  Token #{confirmedBooking.tokenNumber}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Booking ID</span>
                  <span className="font-mono font-bold text-base text-white tracking-wider">{confirmedBooking.bookingId}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Consultation Type</span>
                  <span className="font-bold text-sm text-[#DBE9A1] capitalize">
                    {confirmedBooking.consultType === 'in-person' ? 'Clinic In-Person' : 'Online Video Call'}
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Doctor Name</span>
                  <span className="font-bold text-base text-white">{confirmedBooking.doctor.name}</span>
                  <span className="text-[11px] text-slate-300 block">{confirmedBooking.doctor.specialtyName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Consultation Fee</span>
                  <span className="font-bold text-base text-[#DBE9A1]">{confirmedBooking.doctor.fee}</span>
                  <span className="text-[10px] text-slate-400 block">Payable at clinic / UPI</span>
                </div>

                <div className="col-span-2 bg-white/5 p-3.5 rounded-xl border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Appointment Date</span>
                    <span className="font-bold text-sm sm:text-base text-white">{confirmedBooking.date}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Time Slot</span>
                    <span className="font-bold text-sm sm:text-base text-[#DBE9A1]">{confirmedBooking.slot}</span>
                  </div>
                </div>

                <div className="col-span-2">
                  <span className="text-slate-400 block text-[10px] uppercase">Clinic Branch & Address</span>
                  <span className="font-medium text-slate-100 block text-xs mt-0.5">
                    {confirmedBooking.doctor.clinicName}
                  </span>
                  <span className="text-[11px] text-slate-400 block">
                    {locations.find(l => l.id === confirmedBooking.doctor.locationId)?.address || 'Main Campus'}
                  </span>
                </div>

                <div className="col-span-2 border-t border-white/10 pt-3 flex items-center justify-between text-slate-300">
                  <span>Patient: <strong>{confirmedBooking.patient.fullName}</strong></span>
                  <span>Contact: <strong>{confirmedBooking.patient.phone}</strong></span>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-white/10 text-[11px] text-slate-400 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#DBE9A1] flex-shrink-0" />
                <span>Please arrive 15 minutes before your time slot. Show this Token #{confirmedBooking.tokenNumber} at the reception.</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 bg-[#041C33] hover:bg-slate-800 text-white px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save Pass</span>
              </button>

              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-2 bg-[#0D6DFD] hover:bg-[#041C33] text-white px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow"
              >
                <span>Book Another Doctor</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

      </div>
      </div>

      <BookClinicSlotModal
        isOpen={Boolean(slotModalDoctor)}
        doctor={slotModalDoctor}
        onClose={() => setSlotModalDoctor(null)}
        onViewMyBookings={onViewMyBookings}
      />
    </div>
  );
}
