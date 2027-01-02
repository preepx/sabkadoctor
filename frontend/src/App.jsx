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
import { MobileHomeView, MobileBottomNav, MobileOnboardingFlow } from './mobile';
import {
  ArrowUp,
  CheckCircle2,
  AlertCircle,
  X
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
  const [mobileOnboardingSkipped, setMobileOnboardingSkipped] = useState(false);

  const handleSkipMobileOnboarding = () => {
    setMobileOnboardingSkipped(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUserChange = (nextUser) => {
    setCurrentUser(nextUser);
    if (!nextUser) {
      setMobileOnboardingSkipped(false);
    }
  };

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
    setMobileOnboardingSkipped(false);
    handleBackToHome();
  };

  const showMobileOnboarding =
    currentPage === 'home' && !currentUser && !mobileOnboardingSkipped;

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-700 selection:bg-[#0D6DFD] selection:text-white relative">
      {/* Header & Navigation (hidden on mobile during full-screen onboarding) */}
      <div className={showMobileOnboarding ? 'hidden md:block' : ''}>
        <Header
          currentPage={currentPage}
          user={currentUser}
          onUserChange={handleUserChange}
        onProfileClick={handleOpenProfile}
        onBookClick={handleOpenBookingPage}
        onMyAppointmentsClick={handleOpenMyBookings}
        onHomeClick={handleBackToHome}
        onVideoConsultClick={handleOpenVideoConsult}
        onSelectSpecialty={(specId) => handleQuickSearch({ specialty: specId, location: 'all' })}
      />
      </div>

      <main className={`flex-grow ${currentPage === 'home' && !currentUser ? 'pb-0' : 'pb-16 md:pb-0'}`}>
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
                {/* 1. Mobile-Only Onboarding Flow (< md, when not logged in & not skipped) */}
                {!currentUser && !mobileOnboardingSkipped && (
                  <MobileOnboardingFlow
                    onSkipToRoot={handleSkipMobileOnboarding}
                    onUserChange={setCurrentUser}
                  />
                )}

                {/* 2. Mobile-Only Logged-In Dashboard (< md, when logged in) */}
                {currentUser && (
                  <MobileHomeView
                    onOpenBookingPage={handleOpenBookingPage}
                    onOpenVideoConsult={handleOpenVideoConsult}
                    onQuickSearch={handleQuickSearch}
                    onViewMyBookings={handleOpenMyBookings}
                  />
                )}

                {/* 3. Root Landing Sections: Desktop/Tablet (md+) always, and Mobile (< md) when user clicked Skip */}
                <div className={currentUser || !mobileOnboardingSkipped ? 'hidden md:block' : 'block'}>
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
                </div>
              </>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Footer Section (hidden on mobile logged-in dashboard, doctors page, and video-consult page; shown on skipped guest root) */}
      {currentPage !== 'profile' && (
        <div
          className={
            (currentPage === 'home' && (currentUser || !mobileOnboardingSkipped)) ||
            currentPage === 'book-appointment' ||
            currentPage === 'video-consult'
              ? 'hidden md:block'
              : ''
          }
        >
          <Footer onTermsClick={handleOpenTerms} onPrivacyClick={handleOpenPrivacy} />
        </div>
      )}

      {/* ================= MOBILE FLOATING PILL BOTTOM NAVIGATION BAR ================= */}
      {!(currentPage === 'home' && !currentUser) && (
        <MobileBottomNav
          currentPage={currentPage}
          activeProfileTab={
            pathname.startsWith('/profile/bookings')
              ? 'bookings'
              : pathname.startsWith('/profile/video-calls')
                ? 'video-calls'
                : pathname.startsWith('/profile/prescriptions')
                  ? 'prescriptions'
                  : pathname.startsWith('/profile/settings')
                    ? 'settings'
                    : 'profile'
          }
          onHomeClick={handleBackToHome}
          onDoctorsClick={handleOpenBookingPage}
          onConsultClick={() => handleOpenVideoConsult('all')}
          onSpecialtiesClick={() => handleOpenVideoConsult('all')}
          onBookingsClick={handleOpenMyBookings}
          onProfileTabClick={(tab) => {
            navigate(tab === 'profile' ? '/profile' : `/profile/${tab}`);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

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
