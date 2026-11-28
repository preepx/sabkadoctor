import React from 'react';
import { X } from 'lucide-react';
import BookingWizard from './BookingWizard';

export default function AppointmentModal({ 
  isOpen, 
  onClose, 
  preSelectedDoctorId = null,
  initialSpecialty = 'all',
  initialLocation = 'all'
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/75 backdrop-blur-md overflow-y-auto animate-in fade-in">
      <div className="relative w-full max-w-4xl my-auto">
        {/* Close Button Floating */}
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 z-20 w-10 h-10 rounded-full bg-white hover:bg-red-50 text-slate-700 hover:text-red-600 flex items-center justify-center shadow-2xl transition-colors border border-slate-200"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Wizard inside Modal */}
        <BookingWizard 
          preSelectedDoctorId={preSelectedDoctorId}
          initialSpecialty={initialSpecialty}
          initialLocation={initialLocation}
          onBookingComplete={() => {}}
        />
      </div>
    </div>
  );
}
