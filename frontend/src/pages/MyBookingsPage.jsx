import React, { useState, useEffect } from 'react';
import { 
  CalendarCheck, 
  Clock, 
  MapPin, 
  Trash2, 
  Printer, 
  ArrowLeft, 
  PlusCircle, 
  ChevronRight,
  Building2,
  Video
} from 'lucide-react';
import { locations } from '../data/doctorsData';

export default function MyBookingsPage({ onBackToHome, onBookNew }) {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('meditics_appointments') || '[]');
      setAppointments(stored);
    } catch (e) {
      setAppointments([]);
    }
  }, []);

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this appointment slot?')) {
      const updated = appointments.filter(a => a.bookingId !== bookingId);
      setAppointments(updated);
      localStorage.setItem('meditics_appointments', JSON.stringify(updated));
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* Header Banner */}
      <div className="bg-[#041C33] text-white pt-10 pb-14 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
          
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
            <button 
              onClick={onBackToHome}
              className="hover:text-white transition-colors flex items-center gap-1 font-semibold"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#DBE9A1] font-bold">My Booked Appointments</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
                My Booked Appointments & Tokens
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm mt-1 sm:mt-2">
                View, manage, or print passes for your upcoming doctor consultations.
              </p>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={onBookNew}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#0D6DFD] hover:bg-[#DBE9A1] text-white hover:text-[#041C33] px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Book New Slot</span>
              </button>

              <button
                type="button"
                onClick={onBackToHome}
                className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white text-white hover:text-[#041C33] px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Home</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        
        {appointments.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 sm:p-16 text-center border border-slate-200 shadow-sm space-y-4 max-w-lg mx-auto">
            <div className="w-20 h-20 rounded-full bg-blue-50 text-[#0D6DFD] flex items-center justify-center mx-auto">
              <CalendarCheck className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">No active bookings found</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              You haven't scheduled any doctor consultations yet. Select your health concern and pick a doctor to book your slot.
            </p>
            <div className="pt-2">
              <button
                onClick={onBookNew}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0D6DFD] hover:bg-[#041C33] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Book Doctor Appointment</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-700">
                Active Appointments ({appointments.length})
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {appointments.map((item) => (
                <div 
                  key={item.bookingId}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-md hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Top Row: Doctor info + Token Badge */}
                    <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-3.5">
                        <img 
                          src={item.doctor.img} 
                          alt={item.doctor.name} 
                          className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-100 shadow"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-extrabold text-slate-900 text-lg">{item.doctor.name}</h4>
                            <span className="bg-[#0D6DFD] text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shadow">
                              Token #{item.tokenNumber}
                            </span>
                          </div>
                          <p className="text-xs font-bold text-[#0D6DFD]">{item.doctor.specialtyName}</p>
                          <span className="text-[11px] text-slate-400 font-mono mt-0.5 block">
                            ID: {item.bookingId}
                          </span>
                        </div>
                      </div>

                      <span className="text-sm font-extrabold text-[#041C33] bg-blue-50 px-2.5 py-1 rounded-lg">
                        {item.doctor.fee}
                      </span>
                    </div>

                    {/* Consultation details badge */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Date & Time Slot</span>
                        <div className="flex items-center gap-1.5 mt-1 font-bold text-slate-800">
                          <Clock className="w-3.5 h-3.5 text-[#0D6DFD]" />
                          <span>{item.date}</span>
                        </div>
                        <span className="text-xs font-extrabold text-[#0D6DFD] block mt-0.5">{item.slot}</span>
                      </div>

                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Consultation Mode</span>
                        <div className="flex items-center gap-1.5 mt-1 font-bold text-slate-800 capitalize">
                          {item.consultType === 'in-person' ? (
                            <>
                              <Building2 className="w-3.5 h-3.5 text-[#0D6DFD]" />
                              <span>Clinic Visit</span>
                            </>
                          ) : (
                            <>
                              <Video className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Video Call</span>
                            </>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-500 block mt-0.5 truncate">
                          {item.doctor.city}
                        </span>
                      </div>
                    </div>

                    {/* Clinic Address */}
                    <div className="flex items-start gap-2 text-xs text-slate-600 bg-slate-50/70 p-3 rounded-xl">
                      <MapPin className="w-3.5 h-3.5 text-[#0D6DFD] flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800 block">{item.doctor.clinicName}</span>
                        <span className="text-[11px] text-slate-500">
                          {locations.find(l => l.id === item.doctor.locationId)?.address}
                        </span>
                      </div>
                    </div>

                    {/* Patient info */}
                    <div className="text-xs text-slate-600 pt-2 flex items-center justify-between border-t border-slate-100">
                      <span>Patient: <strong>{item.patient.fullName}</strong></span>
                      <span>Phone: <strong>{item.patient.phone}</strong></span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D6DFD] hover:underline"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Print Pass</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCancelBooking(item.bookingId)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Cancel Slot</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
