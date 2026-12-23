import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import QuickConsultSection from './components/consult-bar/QuickConsultSection';
import OnlineConsultStrip from './components/OnlineConsultStrip';
import Ticker from './components/Ticker';
import AboutSection from './components/AboutSection';
import HowItWorksSection from './components/how-it-works/HowItWorksSection';
import TeamSection from './components/TeamSection';
import FeedbackSection from './components/FeedbackSection';
import FaqSection from './components/faq/FaqSection';
import AppointmentSection from './components/AppointmentSection';
import EmergencyCareSection from './components/emergency/EmergencyCareSection';
import Footer from './components/Footer';
import DoctorBookingPage from './pages/DoctorBookingPage';
import MyBookingsPage from './pages/MyBookingsPage';
import VideoConsultPage from './pages/VideoConsultPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import ProfilePage from './pages/ProfilePage';
import {
  ArrowUp,
  Home,
  UserCheck,
  Video,
  CalendarCheck,
  Stethoscope
} from 'lucide-react';

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const [activeDoctorId, setActiveDoctorId] = useState(null);
  const [filterSpecialty, setFilterSpecialty] = useState('all');
  const [filterLocation, setFilterLocation] = useState('all');
  const [consultSpecialty, setConsultSpecialty] = useState('all');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('meditics_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const pathname = location.pathname.toLowerCase();
  const currentPage = pathname.startsWith('/book-appointment') || pathname.startsWith('/doctors')
    ? 'book-appointment'
    : pathname.startsWith('/my-bookings')
      ? 'my-bookings'
      : pathname.startsWith('/video-consult')
        ? 'video-consult'
        : pathname.startsWith('/profile')
          ? 'profile'
          : pathname.startsWith('/terms')
            ? 'terms'
            : pathname.startsWith('/privacy')
              ? 'privacy'
              : 'home';

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigate to Dedicated Booking Page for a specific doctor
  const handleSelectDoctor = (doctorId) => {
    setActiveDoctorId(doctorId);
    navigate('/book-appointment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Hero Quick Search triggers the dedicated full page with selected parameters
  const handleQuickSearch = ({ specialty, location: loc }) => {
    setFilterSpecialty(specialty);
    setFilterLocation(loc);
    setActiveDoctorId(null);
    navigate('/book-appointment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBookingPage = () => {
    setActiveDoctorId(null);
    navigate('/book-appointment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMyBookings = () => {
    navigate('/my-bookings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenVideoConsult = (specialtyId = 'all') => {
    const nextSpec = specialtyId || 'all';
    setConsultSpecialty(nextSpec);
    navigate(nextSpec !== 'all' ? `/video-consult/${nextSpec}` : '/video-consult');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTerms = () => {
    navigate('/terms');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPrivacy = () => {
    navigate('/privacy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProfile = () => {
    navigate('/profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProfileLogout = () => {
    localStorage.removeItem('meditics_user');
    localStorage.removeItem('meditics_token');
    setCurrentUser(null);
    handleBackToHome();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-700 selection:bg-[#0D6DFD] selection:text-white relative">
      {/* Header & Navigation */}
      <Header
        currentPage={currentPage}
        user={currentUser}
        onUserChange={setCurrentUser}
        onProfileClick={handleOpenProfile}
        onBookClick={handleOpenBookingPage}
        onMyAppointmentsClick={handleOpenMyBookings}
        onHomeClick={handleBackToHome}
        onVideoConsultClick={handleOpenVideoConsult}
        onSelectSpecialty={(specId) => handleQuickSearch({ specialty: specId, location: 'all' })}
      />

      <main className="flex-grow pb-16 md:pb-0">
        <Routes>
          <Route
            path="/book-appointment"
            element={
              <DoctorBookingPage
                preSelectedDoctorId={activeDoctorId}
                initialSpecialty={filterSpecialty}
                initialLocation={filterLocation}
                onBackToHome={handleBackToHome}
                onViewMyBookings={handleOpenMyBookings}
                onVideoConsult={handleOpenVideoConsult}
              />
            }
          />
          <Route
            path="/doctors"
            element={
              <DoctorBookingPage
                preSelectedDoctorId={activeDoctorId}
                initialSpecialty={filterSpecialty}
                initialLocation={filterLocation}
                onBackToHome={handleBackToHome}
                onViewMyBookings={handleOpenMyBookings}
                onVideoConsult={handleOpenVideoConsult}
              />
            }
          />
          <Route
            path="/my-bookings"
            element={
              <MyBookingsPage
                onBackToHome={handleBackToHome}
                onBookNew={handleOpenBookingPage}
              />
            }
          />
          <Route
            path="/video-consult"
            element={
              <VideoConsultPage
                initialSpecialtyId={consultSpecialty}
                onBackToHome={handleBackToHome}
                onBookInClinic={handleOpenBookingPage}
                onViewMyBookings={handleOpenMyBookings}
              />
            }
          />
          <Route
            path="/video-consult/:specialty"
            element={
              <VideoConsultPage
                initialSpecialtyId={consultSpecialty}
                onBackToHome={handleBackToHome}
                onBookInClinic={handleOpenBookingPage}
                onViewMyBookings={handleOpenMyBookings}
              />
            }
          />
          <Route path="/terms" element={<TermsOfServicePage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route
            path="/profile"
            element={
              <ProfilePage
                user={currentUser}
                onUserUpdate={setCurrentUser}
                onLogout={handleProfileLogout}
                onJoinVideoRoom={handleOpenVideoConsult}
              />
            }
          />
          <Route
            path="/profile/:tab"
            element={
              <ProfilePage
                user={currentUser}
                onUserUpdate={setCurrentUser}
                onLogout={handleProfileLogout}
                onJoinVideoRoom={handleOpenVideoConsult}
              />
            }
          />
          <Route
            path="/"
            element={
              <>
                {/* Hero Banner Section */}
                <HeroBanner
                  onBookClick={handleOpenBookingPage}
                  onQuickSearch={handleQuickSearch}
                />

                {/* Start a Video Consult / Clinic Visit Quick Action Card */}
                <QuickConsultSection
                  onStartVideoConsult={handleOpenVideoConsult}
                  onFindClinicDoctors={handleQuickSearch}
                />

                {/* Practo-Style Online Doctor Consult by Health Concern Strip */}
                <OnlineConsultStrip
                  onOpenVideoConsult={handleOpenVideoConsult}
                  onSelectSpecialty={(specId) =>
                    handleQuickSearch({ specialty: specId, location: 'all' })
                  }
                />

                {/* Ticker / Specialty Marquee */}
                <Ticker />

                {/* About Us Section */}
                <AboutSection />

                {/* How It Works Section (replaces Digital Healthcare Services) */}
                <HowItWorksSection />

                {/* Doctors Care Team Section with direct Book Slot action */}
                <TeamSection
                  onSelectDoctor={handleSelectDoctor}
                  onViewAllDoctors={handleOpenBookingPage}
                />

                {/* Preventive Health Packages & Quick Consultation Section */}
                <AppointmentSection onBookAppointment={handleOpenBookingPage} />

                {/* Need Help Now — Emergency Care & Clinic Hours */}
                <EmergencyCareSection onBookClinicVisit={handleOpenBookingPage} />

                {/* Patient Feedback / Testimonials */}
                <FeedbackSection />

                {/* FAQ — Common Questions */}
                <FaqSection />
              </>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Footer Section */}
      {currentPage !== 'profile' && (
        <Footer onTermsClick={handleOpenTerms} onPrivacyClick={handleOpenPrivacy} />
      )}

      {/* ================= PRACTO-STYLE MOBILE BOTTOM NAVIGATION BAR ================= */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-3px_12px_rgba(0,0,0,0.08)] px-2 py-1.5 flex items-center justify-around font-sans"
        aria-label="Mobile Navigation"
      >
        {/* 1. Home */}
        <button
          type="button"
          onClick={handleBackToHome}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${currentPage === 'home'
              ? 'text-[#14BEF0] font-bold scale-105'
              : 'text-slate-500 hover:text-slate-800'
            }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-tight">Home</span>
        </button>

        {/* 2. Find Doctors */}
        <button
          type="button"
          onClick={handleOpenBookingPage}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${currentPage === 'book-appointment'
              ? 'text-[#14BEF0] font-bold scale-105'
              : 'text-slate-500 hover:text-slate-800'
            }`}
        >
          <Stethoscope className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-tight">Doctors</span>
        </button>

        {/* 3. Video Consult (Prominent Center Action) */}
        <button
          type="button"
          onClick={() => handleOpenVideoConsult('all')}
          className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${currentPage === 'video-consult'
              ? 'text-[#14BEF0] font-bold scale-105'
              : 'text-slate-600 hover:text-slate-900'
            }`}
        >
          <span className="absolute -top-1.5 right-1 px-1.5 py-0.2 bg-emerald-500 text-white text-[8px] font-black rounded-full shadow-sm animate-pulse">
            60s
          </span>
          <Video className="w-5 h-5 mb-0.5 text-[#14BEF0]" />
          <span className="text-[10px] tracking-tight">Video Call</span>
        </button>

        {/* 4. My Bookings */}
        <button
          type="button"
          onClick={handleOpenMyBookings}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${currentPage === 'my-bookings'
              ? 'text-[#14BEF0] font-bold scale-105'
              : 'text-slate-500 hover:text-slate-800'
            }`}
        >
          <CalendarCheck className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-tight">Bookings</span>
        </button>
      </nav>

      {/* Floating Back To Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#14BEF0] hover:bg-[#00a8dc] text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
