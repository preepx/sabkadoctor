import React from 'react';
import {
  Home,
  UserRoundSearch,
  Video,
  LayoutGrid,
  CalendarCheck,
} from 'lucide-react';

export default function MobileBottomNav({
  currentPage,
  onHomeClick,
  onDoctorsClick,
  onConsultClick,
  onSpecialtiesClick,
  onBookingsClick,
}) {
  return (
    <nav
      className="md:hidden fixed bottom-3 left-3 right-3 z-40 bg-white/95 backdrop-blur-md border border-[#DCE6F2] rounded-full shadow-[0_8px_28px_rgba(15,23,42,0.12)] px-2 py-2 flex items-center justify-around font-inter"
      aria-label="Mobile Navigation"
    >
      {/* 1. Home */}
      <button
        type="button"
        onClick={onHomeClick}
        className={`flex flex-col items-center justify-center py-0.5 px-2 transition-colors ${
          currentPage === 'home'
            ? 'text-[#2EA3F2] font-bold'
            : 'text-[#1E293B] font-medium hover:text-[#0B7CE6]'
        }`}
      >
        <Home className="w-[18px] h-[18px] mb-0.5" />
        <span className="text-[10.5px] tracking-tight">Home</span>
      </button>

      {/* 2. Doctors */}
      <button
        type="button"
        onClick={onDoctorsClick}
        className={`flex flex-col items-center justify-center py-0.5 px-2 transition-colors ${
          currentPage === 'book-appointment'
            ? 'text-[#2EA3F2] font-bold'
            : 'text-[#1E293B] font-medium hover:text-[#0B7CE6]'
        }`}
      >
        <UserRoundSearch className="w-[18px] h-[18px] mb-0.5" />
        <span className="text-[10.5px] tracking-tight">Doctors</span>
      </button>

      {/* 3. Consult */}
      <button
        type="button"
        onClick={onConsultClick}
        className={`flex flex-col items-center justify-center py-0.5 px-2 transition-colors ${
          currentPage === 'video-consult'
            ? 'text-[#2EA3F2] font-bold'
            : 'text-[#1E293B] font-medium hover:text-[#0B7CE6]'
        }`}
      >
        <Video className="w-[18px] h-[18px] mb-0.5" />
        <span className="text-[10.5px] tracking-tight">Consult</span>
      </button>

      {/* 4. Specialties */}
      <button
        type="button"
        onClick={onSpecialtiesClick}
        className="flex flex-col items-center justify-center py-0.5 px-2 text-[#1E293B] font-medium hover:text-[#0B7CE6] transition-colors"
      >
        <LayoutGrid className="w-[18px] h-[18px] mb-0.5" />
        <span className="text-[10.5px] tracking-tight">Specialties</span>
      </button>

      {/* 5. Bookings */}
      <button
        type="button"
        onClick={onBookingsClick}
        className={`flex flex-col items-center justify-center py-0.5 px-2 transition-colors ${
          currentPage === 'my-bookings'
            ? 'text-[#2EA3F2] font-bold'
            : 'text-[#1E293B] font-medium hover:text-[#0B7CE6]'
        }`}
      >
        <CalendarCheck className="w-[18px] h-[18px] mb-0.5" />
        <span className="text-[10.5px] tracking-tight">Bookings</span>
      </button>
    </nav>
  );
}
