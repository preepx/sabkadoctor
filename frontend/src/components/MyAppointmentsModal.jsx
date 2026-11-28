import React, { useState, useEffect } from 'react';
import { X, CalendarCheck, Clock, MapPin, Trash2, Printer } from 'lucide-react';

export default function MyAppointmentsModal({ isOpen, onClose, onBookNew }) {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (isOpen) {
      try {
        const stored = JSON.parse(localStorage.getItem('meditics_appointments') || '[]');
        setAppointments(stored);
      } catch (e) {
        setAppointments([]);
      }
    }
  }, [isOpen]);

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this appointment slot?')) {
      const updated = appointments.filter(a => a.bookingId !== bookingId);
      setAppointments(updated);
      localStorage.setItem('meditics_appointments', JSON.stringify(updated));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 my-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0D6DFD] flex items-center justify-center">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#041C33]">My Booked Appointments</h3>
              <p className="text-xs text-slate-500">Track and manage your upcoming clinical visits & tokens</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        {appointments.length === 0 ? (
          <div className="text-center py-12 space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <Clock className="w-8 h-8" />
            </div>
            <h4 className="font-bold text-slate-800 text-base">No appointments booked yet</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Select your health issue, preferred city and doctor to schedule your first consultation.
            </p>
            <button
              onClick={() => {
                onClose();
                onBookNew();
              }}
              className="px-6 py-2.5 rounded-xl bg-[#0D6DFD] hover:bg-[#041C33] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
            >
              Book an Appointment Now
            </button>
          </div>
        ) : (
          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
            {appointments.map((item) => (
              <div 
                key={item.bookingId}
                className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-[#0D6DFD] transition-all space-y-3 relative group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img 
                      src={item.doctor.img} 
                      alt={item.doctor.name} 
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900 text-sm sm:text-base">{item.doctor.name}</h4>
                        <span className="bg-[#0D6DFD] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                          Token #{item.tokenNumber}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#0D6DFD]">{item.doctor.specialtyName}</p>
                    </div>
                  </div>

                  <span className="text-[11px] font-mono font-bold bg-slate-200 px-2 py-1 rounded text-slate-700">
                    {item.bookingId}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#0D6DFD]" />
                    <span><strong>{item.date}</strong> at <strong>{item.slot}</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0D6DFD]" />
                    <span className="truncate">{item.doctor.clinicName}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs">
                  <span className="text-slate-500">
                    Patient: <strong>{item.patient.fullName}</strong> ({item.patient.phone})
                  </span>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="text-[#0D6DFD] hover:underline font-semibold flex items-center gap-1"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCancelBooking(item.bookingId)}
                      className="text-red-500 hover:text-red-700 font-semibold flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Cancel</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
