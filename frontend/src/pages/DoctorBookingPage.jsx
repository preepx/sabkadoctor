import React, { useState, useMemo, useEffect } from 'react';
import { 
  locations, 
  healthSpecialties, 
  doctorsList 
} from '../data/doctorsData';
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
  Search,
  Filter,
  CalendarCheck
} from 'lucide-react';

export default function DoctorBookingPage({ 
  preSelectedDoctorId = null, 
  initialSpecialty = 'all', 
  initialLocation = 'all',
  onBackToHome,
  onViewMyBookings
}) {
  const [selectedSpecialty, setSelectedSpecialty] = useState(initialSpecialty);
  const [selectedLocation, setSelectedLocation] = useState(initialLocation);
  const [searchDoctorName, setSearchDoctorName] = useState('');
  
  // Selected doctor state
  const [selectedDoctor, setSelectedDoctor] = useState(() => {
    if (preSelectedDoctorId) {
      return doctorsList.find(d => d.id === preSelectedDoctorId) || null;
    }
    return null;
  });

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

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* Page Header / Breadcrumb Banner */}
      <div className="bg-[#041C33] text-white pt-10 pb-12 sm:pb-16 relative overflow-hidden">
        {/* Background Vectors */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
          style={{ backgroundImage: `url('/assets/img/banner-2-bg.jpg')` }}
        />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
          
          {/* Breadcrumb links */}
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
            <button 
              onClick={onBackToHome}
              className="hover:text-white transition-colors flex items-center gap-1 font-semibold"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-slate-300">Doctors & Appointments</span>
            {selectedDoctor && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-[#DBE9A1] font-bold">{selectedDoctor.name}</span>
              </>
            )}
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#DBE9A1]" />
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#DBE9A1]">
                  HEALTHCARE APPOINTMENT PORTAL
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                {selectedDoctor ? `Book Consultation with ${selectedDoctor.name}` : 'Book Doctor Appointment & Live Slots'}
              </h1>
              <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl">
                Choose your health concern, select from verified specialist doctors across major clinic branches, pick an available slot, and receive instant token confirmation.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onViewMyBookings}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white text-white hover:text-[#041C33] px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border border-white/20"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>My Bookings</span>
              </button>

              <button
                type="button"
                onClick={onBackToHome}
                className="inline-flex items-center gap-1.5 bg-[#0D6DFD] hover:bg-[#DBE9A1] text-white hover:text-[#041C33] px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        
        {/* ================= VIEW 1: DOCTORS LIST & FILTER PAGE ================= */}
        {step === 'doctor-list' && (
          <div className="space-y-8">
            
            {/* Top Multi-Filter Search Bar Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
                <Filter className="w-4 h-4 text-[#0D6DFD]" />
                <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">
                  Filter Doctors By Health Specialty, City & Symptoms
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Specialty Select */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Stethoscope className="w-3.5 h-3.5 text-[#0D6DFD]" />
                    <span>Health Specialty / Concern</span>
                  </label>
                  <select
                    value={selectedSpecialty}
                    onChange={(e) => setSelectedSpecialty(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                  >
                    {healthSpecialties.map(sp => (
                      <option key={sp.id} value={sp.id}>{sp.name}</option>
                    ))}
                  </select>
                </div>

                {/* Location Select */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#0D6DFD]" />
                    <span>Clinic Location / City</span>
                  </label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                  >
                    {locations.map(loc => (
                      <option key={loc.id} value={loc.id}>{loc.name}</option>
                    ))}
                  </select>
                </div>

                {/* Search Input */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Search className="w-3.5 h-3.5 text-[#0D6DFD]" />
                    <span>Search Doctor Name / Symptom</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={searchDoctorName}
                      onChange={(e) => setSearchDoctorName(e.target.value)}
                      placeholder="e.g. Dr. Sohel, Heart, Fever, Bandra..."
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                    />
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              {/* Active Filter Pills Bar */}
              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-slate-400 font-semibold">Active Filters:</span>
                  <span className="px-3 py-1 bg-blue-50 text-[#0D6DFD] rounded-full font-bold">
                    Specialty: {healthSpecialties.find(s => s.id === selectedSpecialty)?.name}
                  </span>
                  <span className="px-3 py-1 bg-blue-50 text-[#0D6DFD] rounded-full font-bold">
                    Location: {locations.find(l => l.id === selectedLocation)?.name}
                  </span>
                </div>

                {(selectedSpecialty !== 'all' || selectedLocation !== 'all' || searchDoctorName) && (
                  <button
                    onClick={() => {
                      setSelectedSpecialty('all');
                      setSelectedLocation('all');
                      setSearchDoctorName('');
                    }}
                    className="text-[#0D6DFD] font-bold hover:underline"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            </div>

            {/* Matching Doctors Listing */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-extrabold text-[#041C33]">
                    Available Doctors & Consultants ({filteredDoctors.length})
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Select any doctor to view their live date calendar and available consultation slots.
                  </p>
                </div>
              </div>

              {filteredDoctors.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-slate-300 space-y-4">
                  <Stethoscope className="w-12 h-12 text-slate-400 mx-auto" />
                  <h4 className="text-lg font-bold text-slate-800">No doctors match your selected criteria</h4>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    Try choosing 'All Health Specialties' or another city location to find practicing specialists.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedSpecialty('all');
                      setSelectedLocation('all');
                      setSearchDoctorName('');
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#0D6DFD] text-white text-xs font-bold uppercase tracking-wider"
                  >
                    Show All Doctors
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                  {filteredDoctors.map((doc) => (
                    <div 
                      key={doc.id}
                      className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                    >
                      <div>
                        {/* Doctor Top: Image & Header Info */}
                        <div className="flex items-start gap-4 sm:gap-5">
                          <div className="relative flex-shrink-0">
                            <img
                              src={doc.img}
                              alt={doc.name}
                              className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-slate-100 shadow-md group-hover:scale-105 transition-transform"
                            />
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow whitespace-nowrap">
                              Slots Open
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="text-lg sm:text-xl font-extrabold text-[#041C33] group-hover:text-[#0D6DFD] transition-colors truncate">
                                {doc.name}
                              </h4>
                              <div className="flex items-center gap-1 text-amber-500 text-xs font-bold flex-shrink-0 bg-amber-50 px-2 py-0.5 rounded-full">
                                <Star className="w-3.5 h-3.5 fill-current" />
                                <span>{doc.rating}</span>
                                <span className="text-slate-400 font-normal">({doc.reviewsCount})</span>
                              </div>
                            </div>

                            <p className="text-xs sm:text-sm font-bold text-[#0D6DFD] mt-0.5">
                              {doc.specialtyName}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {doc.qualification}
                            </p>

                            <div className="flex items-center gap-3 text-xs text-slate-600 mt-2">
                              <span className="flex items-center gap-1 font-semibold text-slate-700">
                                <Award className="w-3.5 h-3.5 text-[#0D6DFD]" />
                                {doc.experience}
                              </span>
                              <span>•</span>
                              <span className="text-emerald-600 font-semibold flex items-center gap-1">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                                Verified
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-2 bg-slate-50 p-2 rounded-xl border border-slate-100">
                              <MapPin className="w-3.5 h-3.5 text-[#0D6DFD] flex-shrink-0" />
                              <span className="truncate">{doc.clinicName}</span>
                            </div>
                          </div>
                        </div>

                        {/* Doctor About excerpt */}
                        <p className="text-xs text-slate-600 mt-4 leading-relaxed line-clamp-2">
                          {doc.about}
                        </p>

                        {/* Available days pill */}
                        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
                          <Clock className="w-3 h-3 text-[#0D6DFD]" />
                          <span>Practicing Days: <strong>{doc.availableDays.join(', ')}</strong></span>
                        </div>
                      </div>

                      {/* Card Bottom: Fee and Action */}
                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase font-semibold block">Consultation Fee</span>
                          <span className="text-xl font-extrabold text-[#041C33]">{doc.fee}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDoctorPick(doc)}
                          className="inline-flex items-center gap-2 bg-[#0D6DFD] hover:bg-[#041C33] text-white px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-md group-hover:shadow-lg"
                        >
                          <CalendarIcon className="w-4 h-4" />
                          <span>Book Slot</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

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
                    className={`p-4 rounded-2xl border text-left flex items-center gap-3.5 transition-all ${
                      consultType === 'in-person'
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
                    className={`p-4 rounded-2xl border text-left flex items-center gap-3.5 transition-all ${
                      consultType === 'video'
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
                        className={`flex-shrink-0 px-4 py-3 rounded-2xl text-center border transition-all ${
                          isSelected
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
                        className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                          selectedSlot === slot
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
                        className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                          selectedSlot === slot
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
                        className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                          selectedSlot === slot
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
                      <select
                        value={patientData.gender}
                        onChange={(e) => setPatientData({ ...patientData, gender: e.target.value })}
                        className="w-full px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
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
                      className={`inline-flex items-center gap-2 px-8 py-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-xl ${
                        selectedSlot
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
  );
}
