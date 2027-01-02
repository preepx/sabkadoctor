import React from 'react';
import {
  Home,
  UserRoundSearch,
  Video,
  LayoutGrid,
  CalendarCheck,
  User,
  FileText,
  Settings,
} from 'lucide-react';

export default function MobileBottomNav({
  currentPage,
  activeProfileTab = 'profile',
  onHomeClick,
  onDoctorsClick,
  onConsultClick,
  onSpecialtiesClick,
  onBookingsClick,
  onProfileTabClick,
}) {
  if (currentPage === 'profile') {
    const profileTabs = [
      { id: 'home', label: 'Home', icon: Home, onClick: onHomeClick, active: false },
      {
        id: 'profile',
        label: 'Profile',
        icon: User,
        onClick: () => onProfileTabClick?.('profile'),
        active: activeProfileTab === 'profile',
      },
      {
        id: 'bookings',
        label: 'Booking',
        icon: CalendarCheck,
        onClick: () => onProfileTabClick?.('bookings'),
        active: activeProfileTab === 'bookings',
      },
      {
        id: 'video-calls',
        label: 'Video',
        icon: Video,
        onClick: () => onProfileTabClick?.('video-calls'),
        active: activeProfileTab === 'video-calls',
      },
      {
        id: 'prescriptions',
        label: 'Presc',
        icon: FileText,
        onClick: () => onProfileTabClick?.('prescriptions'),
        active: activeProfileTab === 'prescriptions',
      },
      {
        id: 'settings',
        label: 'Setting',
        icon: Settings,
        onClick: () => onProfileTabClick?.('settings'),
        active: activeProfileTab === 'settings',
      },
    ];

    return (
      <nav
        className="md:hidden fixed bottom-3 left-2.5 right-2.5 z-40 bg-white/95 backdrop-blur-md border border-[#DCE6F2] rounded-full shadow-[0_8px_28px_rgba(15,23,42,0.12)] px-2 py-2 flex items-center justify-around font-inter"
        aria-label="Mobile Profile Navigation"
      >
        {profileTabs.map((item) => {
          const IconComponent = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`flex flex-col items-center justify-center py-0.5 px-1 transition-colors ${
                item.active
                  ? 'text-[#2EA3F2] font-bold'
                  : 'text-[#1E293B] font-medium hover:text-[#0B7CE6]'
              }`}
            >
              <IconComponent className="w-[17px] h-[17px] mb-0.5" />
              <span className="text-[9.5px] tracking-tight leading-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    );
  }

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
