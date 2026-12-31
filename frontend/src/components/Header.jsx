import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  User,
  LogOut,
  CalendarCheck,
  Bell,
  MapPin,
} from 'lucide-react';
import SpecialtiesDropdown from './navbar/SpecialtiesDropdown';
import AuthModal from './navbar/AuthModal';
import MobileNavDrawer from './navbar/MobileNavDrawer';
import { getUserInitials } from './profile/ProfileBannerCard';

export default function Header({
  user: controlledUser,
  onUserChange,
  onProfileClick,
  onBookClick,
  onMyAppointmentsClick,
  onHomeClick,
  onVideoConsultClick,
  onSelectSpecialty,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookedCount, setBookedCount] = useState(0);
  const [specialtiesDropdownOpen, setSpecialtiesDropdownOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const mobileLocationLabel = (() => {
    try {
      const savedLoc = JSON.parse(localStorage.getItem('sabkadoctor_location') || 'null');
      return (
        savedLoc?.city ||
        savedLoc?.formattedAddress?.split(',')?.[0] ||
        'South Delhi'
      );
    } catch {
      return 'South Delhi';
    }
  })();

  const [internalUser, setInternalUser] = useState(() => {
    try {
      const saved = localStorage.getItem('meditics_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const user = controlledUser !== undefined ? controlledUser : internalUser;
  const updateUser = (nextUser) => {
    setInternalUser(nextUser);
    if (onUserChange) onUserChange(nextUser);
  };

  useEffect(() => {
    const checkCount = () => {
      try {
        const stored = JSON.parse(localStorage.getItem('meditics_appointments') || '[]');
        setBookedCount(stored.length);
      } catch {
        setBookedCount(0);
      }
    };
    checkCount();
    window.addEventListener('storage', checkCount);
    const interval = setInterval(checkCount, 2500);
    return () => {
      window.removeEventListener('storage', checkCount);
      clearInterval(interval);
    };
  }, []);

  const handleSpecialtyClick = (specialtyId) => {
    setSpecialtiesDropdownOpen(false);
    setMobileMenuOpen(false);
    if (onSelectSpecialty) {
      onSelectSpecialty(specialtyId);
    } else if (onBookClick) {
      onBookClick();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('meditics_user');
    localStorage.removeItem('meditics_token');
    updateUser(null);
    setUserDropdownOpen(false);
    setMobileMenuOpen(false);
    if (window.location.pathname.toLowerCase().startsWith('/profile')) {
      onHomeClick && onHomeClick();
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100 font-inter">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-4">
          {/* Brand Logo (+ Mobile Location Selector on < md) */}
          <div className="flex flex-col items-start shrink-0">
            <button
              type="button"
              onClick={onHomeClick}
              className="flex items-center focus:outline-none"
              aria-label="Sabka Doctor Home"
            >
              <img
                src="/herosection-assets/Primary.svg"
                alt="Sabka Doctor"
                className="h-[30px] sm:h-[34px] xl:h-[44px] w-auto object-contain"
              />
            </button>

            <button
              type="button"
              onClick={onBookClick}
              className="md:hidden mt-0.5 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#0F172A] hover:text-[#0B7CE6] transition-colors"
            >
              <MapPin className="w-3 h-3 text-[#0B7CE6] shrink-0" />
              <span className="max-w-[160px] truncate">{mobileLocationLabel}</span>
              <ChevronDown className="w-3 h-3 text-[#64748B]" />
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-8" aria-label="Primary Navigation">
            <button
              type="button"
              onClick={onHomeClick}
              aria-label="Home"
              className="p-1.5 rounded-lg hover:bg-blue-50/70 transition-colors flex items-center justify-center"
            >
              <img
                src="/herosection-assets/akar-icons_home-alt1.svg"
                alt="Home"
                className="w-[24px] h-[24px]"
              />
            </button>

            <button
              type="button"
              onClick={onBookClick}
              className="text-[15px] font-semibold text-[#0A1D37] hover:text-[#1857D6] transition-colors whitespace-nowrap"
            >
              Find doctors
            </button>

            <button
              type="button"
              onClick={() => onVideoConsultClick && onVideoConsultClick('all')}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#0A1D37] hover:text-[#1857D6] transition-colors whitespace-nowrap"
            >
              <span>Video consult</span>
              <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold leading-none bg-[#BCEAD5] text-[#15803D] border border-[#7ED3A8]">
                60s
              </span>
            </button>

            <div>
              <button
                type="button"
                onClick={() => setSpecialtiesDropdownOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 text-[15px] font-semibold transition-colors whitespace-nowrap py-2 ${
                  specialtiesDropdownOpen
                    ? 'text-[#1857D6]'
                    : 'text-[#0A1D37] hover:text-[#1857D6]'
                }`}
              >
                <span>Specialties</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    specialtiesDropdownOpen ? 'rotate-180 text-[#1857D6]' : 'text-[#0A1D37]'
                  }`}
                />
              </button>

              <SpecialtiesDropdown
                isOpen={specialtiesDropdownOpen}
                onClose={() => setSpecialtiesDropdownOpen(false)}
                onSelectSpecialty={handleSpecialtyClick}
                onVideoConsult={onVideoConsultClick}
                onViewAll={() => {
                  setSpecialtiesDropdownOpen(false);
                  onBookClick && onBookClick();
                }}
              />
            </div>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onBookClick}
              className="px-3.5 xl:px-4 py-1.5 xl:py-2 rounded-[9px] bg-gradient-to-r from-[#0077E6] to-[#2DA8FF] text-white text-[12px] xl:text-[13px] font-semibold shadow-[0_6px_18px_rgba(14,133,242,0.35)] hover:shadow-[0_8px_22px_rgba(14,133,242,0.45)] hover:brightness-105 transition-all inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Book Appointment</span>
              <img
                src="/herosection-assets/Forward arrow.svg"
                alt=""
                className="w-4 h-4"
              />
            </button>

            {user ? (
              <div
                className="relative"
                onMouseEnter={() => setUserDropdownOpen(true)}
                onMouseLeave={() => setUserDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => {
                    setUserDropdownOpen(false);
                    onProfileClick && onProfileClick();
                  }}
                  aria-label="Account menu"
                  className="w-10 h-10 rounded-full border-[1.5px] border-[#0E85F2] bg-white text-[#0E85F2] text-[13px] font-bold flex items-center justify-center hover:bg-blue-50 transition-colors overflow-hidden"
                >
                  {user.photoUrl ? (
                    <img
                      src={user.photoUrl}
                      alt={user.fullName || user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    getUserInitials(user.fullName || user.name)
                  )}
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 top-full pt-2 z-50">
                    <div className="w-52 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onProfileClick && onProfileClick();
                        }}
                        className="w-full px-4 py-2.5 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <User className="w-4 h-4 text-[#1857D6]" />
                        <span>My Profile</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onMyAppointmentsClick && onMyAppointmentsClick();
                        }}
                        className="w-full px-4 py-2.5 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center justify-between"
                      >
                        <span className="flex items-center gap-2">
                          <CalendarCheck className="w-4 h-4 text-[#1857D6]" />
                          <span>My Appointments</span>
                        </span>
                        {bookedCount > 0 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-[#1857D6] text-white text-[10px] font-bold">
                            {bookedCount}
                          </span>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full px-4 py-2.5 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50/50 flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setLoginModalOpen(true)}
                className="px-3.5 xl:px-4 py-1.5 xl:py-2 rounded-[9px] border border-[#334155] bg-white text-[#0A1D37] text-[12px] xl:text-[13px] font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                Login / Signup
              </button>
            )}
          </div>

          {/* Mobile (< md): Logged-in shows Notification + Profile; Guest shows Book Appointment + Menu */}
          <div className="flex md:hidden items-center gap-2">
            {user ? (
              <>
                <button
                  type="button"
                  onClick={onMyAppointmentsClick}
                  aria-label="Notifications & Appointments"
                  className="relative w-10 h-10 rounded-full bg-[#F8FAFC] border border-[#E2ECF5] flex items-center justify-center text-[#0F172A] hover:bg-slate-100 transition-colors"
                >
                  <Bell className="w-4 h-4" />
                  <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#0B7CE6] border border-white" />
                </button>

                <button
                  type="button"
                  onClick={() => onProfileClick && onProfileClick()}
                  aria-label="My Profile"
                  className="w-10 h-10 rounded-full bg-[#EBF4FD] border border-[#CFE5FC] flex items-center justify-center text-[#0B7CE6] hover:bg-[#DCEBFA] transition-colors overflow-hidden"
                >
                  {user?.photoUrl ? (
                    <img
                      src={user.photoUrl}
                      alt={user.fullName || user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-4 h-4" />
                  )}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onBookClick}
                  className="px-3 py-1.5 rounded-[9px] bg-gradient-to-r from-[#0077E6] to-[#2DA8FF] text-white text-[11px] font-semibold shadow-md shadow-blue-500/25 inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <span>Book Appointment</span>
                  <img src="/herosection-assets/Forward arrow.svg" alt="" className="w-3 h-3" />
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                  className="p-2 rounded-lg text-[#0A1D37] hover:bg-slate-50 transition-colors"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </>
            )}
          </div>

          {/* Tablet (md to lg) Menu Toggle */}
          <div className="hidden md:flex lg:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={onBookClick}
              className="px-3.5 py-2 rounded-[9px] bg-gradient-to-r from-[#0077E6] to-[#2DA8FF] text-white text-xs font-semibold shadow-md shadow-blue-500/25 inline-flex items-center gap-1.5"
            >
              <span>Book</span>
              <img src="/herosection-assets/Forward arrow.svg" alt="" className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="p-2 rounded-lg border border-slate-200 text-[#0A1D37] hover:bg-slate-50 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <MobileNavDrawer
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          onHomeClick={onHomeClick}
          onBookClick={onBookClick}
          onVideoConsultClick={onVideoConsultClick}
          onSelectSpecialty={handleSpecialtyClick}
          onMyAppointmentsClick={onMyAppointmentsClick}
          onProfileClick={onProfileClick}
          onOpenAuth={() => setLoginModalOpen(true)}
          onLogout={handleLogout}
          user={user}
          bookedCount={bookedCount}
        />
      </header>

      <AuthModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onAuthSuccess={(userData) => {
          updateUser(userData);
          setLoginModalOpen(false);
          onHomeClick && onHomeClick();
        }}
      />
    </>
  );
}
