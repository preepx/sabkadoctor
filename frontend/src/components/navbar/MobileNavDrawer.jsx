import React, { useState } from 'react';
import { ChevronDown, CalendarCheck, LogOut, User } from 'lucide-react';
import { ALL_SPECIALTIES } from './specialtiesList';

/**
 * Responsive Mobile Navigation Drawer matching the Sabka Doctor Navbar design.
 */
export default function MobileNavDrawer({
  isOpen,
  onClose,
  onHomeClick,
  onBookClick,
  onVideoConsultClick,
  onSelectSpecialty,
  onMyAppointmentsClick,
  onProfileClick,
  onOpenAuth,
  onLogout,
  user,
  bookedCount,
}) {
  const [specialtiesOpen, setSpecialtiesOpen] = useState(false);

  if (!isOpen) return null;

  const handleAction = (cb) => {
    onClose();
    if (cb) cb();
  };

  return (
    <div className="lg:hidden bg-white border-t border-slate-100 shadow-xl px-4 py-4 space-y-2 font-inter">
      <button
        type="button"
        onClick={() => handleAction(onHomeClick)}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-[#0A1D37] hover:bg-slate-50 transition-colors"
      >
        <img src="/herosection-assets/akar-icons_home-alt1.svg" alt="" className="w-5 h-5" />
        <span>Home</span>
      </button>

      <button
        type="button"
        onClick={() => handleAction(onBookClick)}
        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-[#0A1D37] hover:bg-slate-50 transition-colors"
      >
        <span>Find doctors</span>
      </button>

      <button
        type="button"
        onClick={() => handleAction(() => onVideoConsultClick && onVideoConsultClick('all'))}
        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-[#0A1D37] hover:bg-slate-50 transition-colors"
      >
        <span className="flex items-center gap-2">
          <span>Video consult</span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#BCEAD5] text-[#15803D] border border-[#7ED3A8]">
            60s
          </span>
        </span>
      </button>

      <div>
        <button
          type="button"
          onClick={() => setSpecialtiesOpen((prev) => !prev)}
          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-[#0A1D37] hover:bg-slate-50 transition-colors"
        >
          <span>Specialties</span>
          <ChevronDown
            className={`w-4 h-4 text-slate-500 transition-transform ${
              specialtiesOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {specialtiesOpen && (
          <div className="mt-1 pl-3 pr-1 space-y-1 max-h-56 overflow-y-auto">
            {ALL_SPECIALTIES.map((spec) => (
              <button
                key={spec.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectSpecialty(spec.id);
                }}
                className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-[#1857D6] transition-colors"
              >
                {spec.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {bookedCount > 0 && (
        <button
          type="button"
          onClick={() => handleAction(onMyAppointmentsClick)}
          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-[#1857D6] bg-blue-50/60"
        >
          <span className="flex items-center gap-2">
            <CalendarCheck className="w-4 h-4" />
            <span>My Appointments</span>
          </span>
          <span className="px-2 py-0.5 rounded-full bg-[#1857D6] text-white text-xs font-bold">
            {bookedCount}
          </span>
        </button>
      )}

      <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
        {user ? (
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50">
            <button
              type="button"
              onClick={() => handleAction(onProfileClick)}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="w-8 h-8 rounded-full bg-[#1857D6] text-white flex items-center justify-center text-xs font-bold">
                <User className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#0A1D37]">{user.fullName || user.name}</p>
                <p className="text-[11px] text-slate-500">{user.email || user.phone || 'View Profile'}</p>
              </div>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="text-xs font-semibold text-rose-600 flex items-center gap-1"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => handleAction(onOpenAuth)}
            className="w-full py-2.5 rounded-[10px] border border-[#334155] text-[#0A1D37] font-semibold text-sm hover:bg-slate-50 transition-colors"
          >
            Login / Signup
          </button>
        )}

        <button
          type="button"
          onClick={() => handleAction(onBookClick)}
          className="w-full py-2.5 rounded-[10px] bg-gradient-to-r from-[#0077E6] to-[#2DA8FF] text-white font-semibold text-sm shadow-[0_6px_18px_rgba(14,133,242,0.3)] flex items-center justify-center gap-2"
        >
          <span>Book Appointment</span>
          <img src="/herosection-assets/Forward arrow.svg" alt="" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
