import React, { useState, useMemo } from 'react';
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
  AlertCircle,
  Video,
  Building2,
  CalendarCheck
} from 'lucide-react';

export default function BookingWizard({ preSelectedDoctorId = null, initialSpecialty = 'all', initialLocation = 'all', onBookingComplete }) {
  // Step: 1 = Select Doctor & Filters, 2 = Select Date & Slot, 3 = Patient Details, 4 = Confirmation
  const [currentStep, setCurrentStep] = useState(preSelectedDoctorId ? 2 : 1);
  
  // Filter state
  const [selectedSpecialty, setSelectedSpecialty] = useState(initialSpecialty);
  const [selectedLocation, setSelectedLocation] = useState(initialLocation);
  
  // Selected doctor
  const [selectedDoctor, setSelectedDoctor] = useState(() => {
    if (preSelectedDoctorId) {
      return doctorsList.find(d => d.id === preSelectedDoctorId) || doctorsList[0];
    }
    return null;
  });

  // Date selection (defaults to tomorrow)
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const formatDateForInput = (d) => d.toISOString().split('T')[0];

  const [selectedDate, setSelectedDate] = useState(formatDateForInput(tomorrow));
  const [selectedSlot, setSelectedSlot] = useState('');
  const [consultType, setConsultType] = useState('in-person'); // 'in-person' or 'video'

  // Patient Details
  const [patientData, setPatientData] = useState({
    fullName: '',
    phone: '',
    email: '',
    age: '',
    gender: 'Male',
    symptoms: '',
    termsAgreed: true,
  });

  // Booking receipt
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Filtered doctors list
  const filteredDoctors = useMemo(() => {
    return doctorsList.filter(doc => {
      const matchSpecialty = selectedSpecialty === 'all' || doc.specialtyId === selectedSpecialty;
      const matchLocation = selectedLocation === 'all' || doc.locationId === selectedLocation;
      return matchSpecialty && matchLocation;
    });
  }, [selectedSpecialty, selectedLocation]);

  // Upcoming 7 Days helper for convenient quick pill selection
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

  // Handle slot booking submission
  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!patientData.fullName || !patientData.phone || !patientData.email) {
      alert('Please fill out all required patient contact fields.');
      return;
    }
    if (!selectedSlot) {
      alert('Please select a preferred time slot.');
      setCurrentStep(2);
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

    // Save to localStorage for user history
    try {
      const existing = JSON.parse(localStorage.getItem('meditics_appointments') || '[]');
      existing.unshift(bookingRecord);
      localStorage.setItem('meditics_appointments', JSON.stringify(existing));
    } catch (err) {
      console.warn('LocalStorage error:', err);
    }

    setConfirmedBooking(bookingRecord);
    setCurrentStep(4);
    if (onBookingComplete) onBookingComplete(bookingRecord);
  };

  const resetBooking = () => {
    setSelectedDoctor(null);
    setSelectedSlot('');
    setConfirmedBooking(null);
    setCurrentStep(1);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">
      
      {/* Wizard Progress Stepper Header */}
      <div className="bg-[#041C33] text-white p-5 sm:p-6 border-b border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#DBE9A1] block mb-1">
              Online Appointment System
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              {currentStep === 1 && 'Step 1: Choose Your Health Concern & Location'}
              {currentStep === 2 && `Step 2: Select Date & Slot for ${selectedDoctor?.name}`}
              {currentStep === 3 && 'Step 3: Patient Information & Health Details'}
              {currentStep === 4 && 'Appointment Confirmed!'}
            </h3>
          </div>

          {/* Step indicators */}
          <div className="flex items-center gap-2 text-xs font-bold">
            {[
              { num: 1, label: 'Doctor' },
              { num: 2, label: 'Slot' },
              { num: 3, label: 'Patient' },
              { num: 4, label: 'Confirm' }
            ].map(s => (
              <div 
                key={s.num}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors ${
                  currentStep === s.num 
                    ? 'bg-[#0D6DFD] text-white ring-2 ring-[#DBE9A1]' 
                    : currentStep > s.num
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white/10 text-slate-400'
                }`}
              >
                <span>{s.num}</span>
                <span className="hidden sm:inline">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8">

        {/* ================= STEP 1: DOCTORS FILTER & SELECTION ================= */}
        {currentStep === 1 && (
          <div className="space-y-6">
            
            {/* Filter Bar */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#F8FAFC] p-4 sm:p-5 rounded-2xl border border-slate-200">
              {/* Health Specialty Select */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Stethoscope className="w-4 h-4 text-[#0D6DFD]" />
                  <span>Select Health Concern / Specialty</span>
                </label>
                <select
                  value={selectedSpecialty}
                  onChange={(e) => setSelectedSpecialty(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                >
                  {healthSpecialties.map(sp => (
                    <option key={sp.id} value={sp.id}>
                      {sp.name}
                    </option>
                  ))}
                </select>
                <span className="text-[11px] text-slate-500 mt-1 block">
                  {healthSpecialties.find(s => s.id === selectedSpecialty)?.symptomSummary}
                </span>
              </div>

              {/* Location Select */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#0D6DFD]" />
                  <span>Select Clinic Location / City</span>
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                >
                  {locations.map(loc => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name}
                    </option>
                  ))}
                </select>
                <span className="text-[11px] text-slate-500 mt-1 block">
                  Showing specialists practicing in this area
                </span>
              </div>
            </div>

            {/* Doctors Grid matching filters */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-800">
                  Available Doctors ({filteredDoctors.length})
                </span>
                {(selectedSpecialty !== 'all' || selectedLocation !== 'all') && (
                  <button 
                    onClick={() => { setSelectedSpecialty('all'); setSelectedLocation('all'); }}
                    className="text-xs text-[#0D6DFD] font-bold hover:underline"
                  >
                    Reset Filters
                  </button>
                )}
              </div>

              {filteredDoctors.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-8 space-y-3">
                  <AlertCircle className="w-10 h-10 text-amber-500 mx-auto" />
                  <h4 className="font-bold text-slate-800">No doctors found for this exact combination</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Try choosing 'All Health Specialties' or another location to find available specialists.
                  </p>
                  <button
                    onClick={() => { setSelectedSpecialty('all'); setSelectedLocation('all'); }}
                    className="mt-2 px-5 py-2 rounded-lg bg-[#0D6DFD] text-white text-xs font-bold uppercase"
                  >
                    View All Doctors
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {filteredDoctors.map((doc) => (
                    <div 
                      key={doc.id}
                      className="p-5 sm:p-6 bg-white rounded-2xl border border-slate-200 hover:border-[#0D6DFD] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                    >
                      <div className="flex items-start gap-4">
                        {/* Doctor Thumbnail */}
                        <div className="relative flex-shrink-0">
                          <img 
                            src={doc.img} 
                            alt={doc.name} 
                            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-slate-100 shadow-md group-hover:scale-105 transition-transform"
                          />
                          <span className="absolute -bottom-2 -right-1 bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5 shadow">
                            Available
                          </span>
                        </div>

                        {/* Doctor Basic Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-base sm:text-lg font-bold text-[#041C33] group-hover:text-[#0D6DFD] transition-colors truncate">
                              {doc.name}
                            </h4>
                            <div className="flex items-center gap-1 text-amber-500 text-xs font-bold flex-shrink-0">
                              <Star className="w-3.5 h-3.5 fill-current" />
                              <span>{doc.rating}</span>
                              <span className="text-slate-400 font-normal">({doc.reviewsCount})</span>
                            </div>
                          </div>

                          <p className="text-xs font-semibold text-[#0D6DFD] mt-0.5">
                            {doc.specialtyName}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate mt-0.5">
                            {doc.qualification} • {doc.experience}
                          </p>

                          <div className="flex items-center gap-1 text-[11px] text-slate-600 mt-2">
                            <MapPin className="w-3.5 h-3.5 text-[#0D6DFD] flex-shrink-0" />
                            <span className="truncate">{doc.clinicName}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-2 mt-3 leading-relaxed">
                        {doc.about}
                      </p>

                      {/* Doctor Bottom Bar: Fee & Action */}
                      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase font-semibold block">Consultation Fee</span>
                          <span className="text-base font-extrabold text-[#041C33]">{doc.fee}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedDoctor(doc);
                            setCurrentStep(2);
                          }}
                          className="inline-flex items-center gap-1.5 bg-[#0D6DFD] hover:bg-[#041C33] text-white px-5 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-md group-hover:shadow-lg"
                        >
                          <span>Select & Book Slot</span>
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

        {/* ================= STEP 2: DATE & TIME SLOT SELECTION ================= */}
        {currentStep === 2 && selectedDoctor && (
          <div className="space-y-6">
            
            {/* Selected Doctor Summary Card */}
            <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-2xl flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img 
                  src={selectedDoctor.img} 
                  alt={selectedDoctor.name} 
                  className="w-14 h-14 rounded-xl object-cover border-2 border-white shadow"
                />
                <div>
                  <h4 className="font-bold text-[#041C33] text-base">{selectedDoctor.name}</h4>
                  <p className="text-xs text-[#0D6DFD] font-semibold">{selectedDoctor.specialtyName}</p>
                  <p className="text-[11px] text-slate-600 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#0D6DFD]" />
                    <span>{selectedDoctor.clinicName}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-slate-700">Fee: {selectedDoctor.fee}</span>
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="text-xs font-bold text-[#0D6DFD] hover:underline"
                >
                  Change Doctor
                </button>
              </div>
            </div>

            {/* Consultation Mode Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Consultation Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setConsultType('in-person')}
                  className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all ${
                    consultType === 'in-person'
                      ? 'border-[#0D6DFD] bg-blue-50/60 ring-2 ring-[#0D6DFD]/20 text-[#041C33]'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <Building2 className={`w-5 h-5 ${consultType === 'in-person' ? 'text-[#0D6DFD]' : 'text-slate-400'}`} />
                  <div>
                    <div className="text-xs font-bold">In-Person Clinic Visit</div>
                    <div className="text-[11px] text-slate-500">Visit doctor at {selectedDoctor.city} clinic branch</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setConsultType('video')}
                  className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all ${
                    consultType === 'video'
                      ? 'border-[#0D6DFD] bg-blue-50/60 ring-2 ring-[#0D6DFD]/20 text-[#041C33]'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <Video className={`w-5 h-5 ${consultType === 'video' ? 'text-[#0D6DFD]' : 'text-slate-400'}`} />
                  <div>
                    <div className="text-xs font-bold">Online Video Consultation</div>
                    <div className="text-[11px] text-slate-500">Join secure video call from your home or mobile</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Quick Date Pills Selector */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <CalendarIcon className="w-4 h-4 text-[#0D6DFD]" />
                  <span>Select Preferred Date</span>
                </label>
                
                {/* Specific Custom Date Picker */}
                <input
                  type="date"
                  min={formatDateForInput(today)}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="text-xs border border-slate-300 rounded-lg px-2.5 py-1 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#0D6DFD]"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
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
                      className={`flex-shrink-0 px-4 py-2.5 rounded-xl text-center border transition-all ${
                        isSelected
                          ? 'bg-[#0D6DFD] text-white border-[#0D6DFD] shadow-md scale-105'
                          : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      <span className="block text-[11px] font-semibold opacity-90">{d.label}</span>
                      <span className="block text-base font-extrabold">{d.dayNum} {d.month}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Slots Section */}
            <div className="space-y-4 pt-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#0D6DFD]" />
                <span>Available Time Slots for {selectedDate}</span>
              </label>

              {/* Morning Slots */}
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                  Morning Slots (9:00 AM - 12:00 PM)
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
                  Afternoon Slots (1:00 PM - 4:00 PM)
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
                  Evening Slots (5:00 PM - 8:00 PM)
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

            {/* Stepper Buttons */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Doctors</span>
              </button>

              <button
                type="button"
                disabled={!selectedSlot}
                onClick={() => setCurrentStep(3)}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md ${
                  selectedSlot
                    ? 'bg-[#0D6DFD] hover:bg-[#041C33] text-white'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>Continue to Patient Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

        {/* ================= STEP 3: PATIENT INFORMATION FORM ================= */}
        {currentStep === 3 && selectedDoctor && (
          <form onSubmit={handleConfirmBooking} className="space-y-6">
            
            {/* Booking Summary Pill */}
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-900">
              <div className="flex items-center gap-2">
                <CalendarCheck className="w-5 h-5 text-emerald-600" />
                <span>
                  Booking with <strong>{selectedDoctor.name}</strong> on <strong>{selectedDate}</strong> at <strong>{selectedSlot}</strong> ({consultType === 'in-person' ? 'Clinic Visit' : 'Video Consultation'})
                </span>
              </div>
              <span className="font-extrabold text-sm">{selectedDoctor.fee}</span>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-[#0D6DFD]" />
                  <span>Patient Full Name *</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar / Sneha Sharma"
                  value={patientData.fullName}
                  onChange={(e) => setPatientData({ ...patientData, fullName: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                />
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-[#0D6DFD]" />
                  <span>Mobile Phone Number *</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={patientData.phone}
                  onChange={(e) => setPatientData({ ...patientData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">SMS token & slot reminder will be sent here</span>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-[#0D6DFD]" />
                  <span>Email Address *</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. patient@gmail.com"
                  value={patientData.email}
                  onChange={(e) => setPatientData({ ...patientData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                />
              </div>

              {/* Age & Gender */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Age
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    placeholder="e.g. 32"
                    value={patientData.age}
                    onChange={(e) => setPatientData({ ...patientData, age: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Gender
                  </label>
                  <select
                    value={patientData.gender}
                    onChange={(e) => setPatientData({ ...patientData, gender: e.target.value })}
                    className="w-full px-3 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Health Symptoms description */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Describe Symptoms / Health Problem (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Mention key symptoms, duration, previous prescriptions or queries for the doctor..."
                value={patientData.symptoms}
                onChange={(e) => setPatientData({ ...patientData, symptoms: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
              />
            </div>

            {/* Terms checkbox */}
            <div>
              <label className="flex items-center gap-2.5 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={patientData.termsAgreed}
                  onChange={(e) => setPatientData({ ...patientData, termsAgreed: e.target.checked })}
                  className="w-4 h-4 rounded text-[#0D6DFD] focus:ring-[#0D6DFD] border-slate-300"
                />
                <span>I confirm that the details provided are accurate and agree to clinic booking guidelines.</span>
              </label>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Slot Selection</span>
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#0D6DFD] hover:bg-[#041C33] text-white px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-xl"
              >
                <span>Confirm & Lock My Slot</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>

          </form>
        )}

        {/* ================= STEP 4: INSTANT BOOKING RECEIPT / CONFIRMATION ================= */}
        {currentStep === 4 && confirmedBooking && (
          <div className="space-y-6 animate-in fade-in">
            
            {/* Success Banner */}
            <div className="text-center space-y-2 py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#041C33]">
                Appointment Successfully Booked!
              </h3>
              <p className="text-sm text-slate-500">
                A confirmation SMS and email have been sent to <strong>{confirmedBooking.patient.phone}</strong>.
              </p>
            </div>

            {/* Digital Appointment Pass Card */}
            <div className="max-w-xl mx-auto bg-gradient-to-br from-[#041C33] to-[#0C1B33] text-white rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-[#DBE9A1]/30 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <img src="/assets/img/logo-white-2.svg" alt="Meditics" className="h-6 w-auto" />
                  <span className="text-xs uppercase tracking-widest text-[#DBE9A1] font-bold">Appointment Pass</span>
                </div>
                <div className="bg-[#0D6DFD] text-white text-xs font-extrabold px-3 py-1 rounded-full">
                  Token #{confirmedBooking.tokenNumber}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Booking ID</span>
                  <span className="font-bold text-sm text-white tracking-wider">{confirmedBooking.bookingId}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Consultation Mode</span>
                  <span className="font-bold text-sm text-[#DBE9A1] capitalize">
                    {confirmedBooking.consultType === 'in-person' ? 'Clinic In-Person' : 'Online Video Call'}
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Doctor Name</span>
                  <span className="font-bold text-sm text-white">{confirmedBooking.doctor.name}</span>
                  <span className="text-[11px] text-slate-300 block">{confirmedBooking.doctor.specialtyName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Consultation Fee</span>
                  <span className="font-bold text-sm text-[#DBE9A1]">{confirmedBooking.doctor.fee}</span>
                  <span className="text-[10px] text-slate-400 block">Payable at clinic / online</span>
                </div>

                <div className="col-span-2 bg-white/5 p-3 rounded-xl border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Appointment Date</span>
                    <span className="font-bold text-sm text-white">{confirmedBooking.date}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Selected Slot</span>
                    <span className="font-bold text-sm text-[#DBE9A1]">{confirmedBooking.slot}</span>
                  </div>
                </div>

                <div className="col-span-2">
                  <span className="text-slate-400 block text-[10px] uppercase">Clinic Location & Address</span>
                  <span className="font-medium text-slate-200 block text-xs mt-0.5">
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

              {/* Instructions */}
              <div className="mt-4 pt-3 border-t border-white/10 text-[11px] text-slate-400 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#DBE9A1] flex-shrink-0" />
                <span>Please arrive 15 minutes prior to your scheduled time slot with any previous reports.</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 bg-[#041C33] hover:bg-slate-800 text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save Pass</span>
              </button>

              <button
                type="button"
                onClick={resetBooking}
                className="inline-flex items-center gap-2 bg-[#0D6DFD] hover:bg-[#041C33] text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow"
              >
                <span>Book Another Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
