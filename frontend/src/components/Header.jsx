import React, { useState, useEffect, useRef } from 'react';
import { 
  Phone, 
  Menu, 
  X, 
  CalendarCheck, 
  Calendar,
  Video,
  User,
  LogOut,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Stethoscope,
  HeartPulse,
  Activity,
  Baby,
  Smile,
  Zap,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function Header({ 
  onBookClick, 
  onMyAppointmentsClick, 
  onHomeClick, 
  onVideoConsultClick,
  onSelectSpecialty,
  currentPage = 'home'
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookedCount, setBookedCount] = useState(0);
  const [specialtiesDropdownOpen, setSpecialtiesDropdownOpen] = useState(false);
  const dropdownTimeoutRef = useRef(null);

  // Authentication state
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('meditics_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [loginPhone, setLoginPhone] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileSpecialtiesOpen, setMobileSpecialtiesOpen] = useState(false);

  // Sync booked appointments count
  useEffect(() => {
    const checkCount = () => {
      try {
        const stored = JSON.parse(localStorage.getItem('meditics_appointments') || '[]');
        setBookedCount(stored.length);
      } catch (e) {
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

  const handleMouseEnterSpecialties = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setSpecialtiesDropdownOpen(true);
  };

  const handleMouseLeaveSpecialties = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setSpecialtiesDropdownOpen(false);
    }, 180);
  };

  const handleSpecialtyClick = (specialtyId) => {
    setSpecialtiesDropdownOpen(false);
    setMobileMenuOpen(false);
    if (onSelectSpecialty) {
      onSelectSpecialty(specialtyId);
    } else if (onBookClick) {
      onBookClick();
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginPhone.trim()) return;

    if (!otpStep) {
      setOtpStep(true);
      return;
    }

    const userData = {
      name: signupName.trim() || 'Rahul Sharma',
      phone: loginPhone.trim(),
      email: signupEmail.trim() || 'user@example.com',
      isLoggedIn: true,
      loginTime: new Date().toISOString()
    };

    localStorage.setItem('meditics_user', JSON.stringify(userData));
    setUser(userData);
    setLoginModalOpen(false);
    setOtpStep(false);
    setLoginPhone('');
    setSignupName('');
    setSignupEmail('');
  };

  const handleDemoInstantLogin = () => {
    const userData = {
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      email: 'rahul.sharma@example.com',
      isLoggedIn: true,
      loginTime: new Date().toISOString()
    };
    localStorage.setItem('meditics_user', JSON.stringify(userData));
    setUser(userData);
    setLoginModalOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('meditics_user');
    setUser(null);
    setUserDropdownOpen(false);
  };

  // 12 Comprehensive Medical Specialties
  const allSpecialties = [
    {
      id: 'general-physician',
      name: 'General Physician',
      symptoms: 'Fever, Cold, Cough, Fatigue, BP',
      icon: Stethoscope,
      color: 'bg-sky-50 text-[#14BEF0] border-sky-100',
    },
    {
      id: 'dermatology',
      name: 'Dermatology (Skin & Hair)',
      symptoms: 'Acne, Hair Fall, Rashes, Dandruff',
      icon: Sparkles,
      color: 'bg-amber-50 text-amber-600 border-amber-100',
    },
    {
      id: 'gynecology',
      name: 'Gynecology & Maternity',
      symptoms: 'Period Doubts, Pregnancy, PCOD/PCOS',
      icon: HeartPulse,
      color: 'bg-pink-50 text-pink-600 border-pink-100',
    },
    {
      id: 'cardiology',
      name: 'Cardiology (Heart Care)',
      symptoms: 'Chest Pain, Palpitations, High BP',
      icon: HeartPulse,
      color: 'bg-rose-50 text-rose-600 border-rose-100',
    },
    {
      id: 'orthopedics',
      name: 'Orthopedics & Spine',
      symptoms: 'Joint Pain, Back Ache, Arthritis',
      icon: Activity,
      color: 'bg-blue-50 text-blue-600 border-blue-100',
    },
    {
      id: 'pediatrics',
      name: 'Pediatrics (Child Care)',
      symptoms: 'Child Fever, Vaccinations, Cough',
      icon: Baby,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    },
    {
      id: 'neurology',
      name: 'Neurology (Brain & Nerves)',
      symptoms: 'Migraine, Severe Headache, Dizziness',
      icon: ShieldCheck,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    },
    {
      id: 'dental',
      name: 'Dental Care & Surgery',
      symptoms: 'Toothache, Cavities, Root Canal',
      icon: Smile,
      color: 'bg-teal-50 text-teal-600 border-teal-100',
    },
    {
      id: 'ent',
      name: 'ENT (Ear, Nose, Throat)',
      symptoms: 'Ear Pain, Sinus, Tonsils, Throat',
      icon: Stethoscope,
      color: 'bg-purple-50 text-purple-600 border-purple-100',
    },
    {
      id: 'gastroenterology',
      name: 'Stomach & Digestion',
      symptoms: 'Acidity, Gas, Constipation, GERD',
      icon: Activity,
      color: 'bg-orange-50 text-orange-600 border-orange-100',
    },
    {
      id: 'psychiatry',
      name: 'Psychiatry & Mental Health',
      symptoms: 'Anxiety, Depression, Stress, Sleep',
      icon: Zap,
      color: 'bg-violet-50 text-violet-600 border-violet-100',
    },
    {
      id: 'urology',
      name: 'Urology & Kidney Care',
      symptoms: 'Kidney Stones, UTI, Prostate',
      icon: ShieldCheck,
      color: 'bg-cyan-50 text-cyan-600 border-cyan-100',
    },
  ];

  return (
    <>
      {/* Practo-Style Clean White Header */}
      <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shadow-[0_1px_4px_rgba(0,0,0,0.06)] font-sans">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[62px] sm:h-[72px]">
            
            {/* Left: Brand Logo & Navigation Links */}
            <div className="flex items-center h-full gap-4 sm:gap-6 lg:gap-8">
              
              {/* Logo: Sabka Doctor */}
              <button
                type="button"
                onClick={onHomeClick}
                className="flex items-center flex-shrink-0 focus:outline-none group cursor-pointer"
                aria-label="Sabka Doctor Homepage"
              >
                <div className="flex items-center select-none">
                  <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#14BEF0] mr-1 sm:mr-1.5" />
                  <span className="text-[20px] sm:text-[24px] lg:text-[26px] font-black tracking-tight text-[#1B2559]">
                    sabka<span className="text-[#14BEF0]">doctor</span>
                  </span>
                  <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#14BEF0] ml-1 sm:ml-1.5" />
                </div>
              </button>

              {/* Desktop Nav Items */}
              <nav className="hidden md:flex items-center h-full gap-1 lg:gap-2">
                
                {/* 1. Home */}
                <button
                  type="button"
                  onClick={onHomeClick}
                  className={`relative h-full flex items-center px-3 lg:px-3.5 text-[15px] font-semibold transition-colors duration-150 ${
                    currentPage === 'home'
                      ? 'text-[#1B2559] font-bold'
                      : 'text-[#414146] hover:text-[#14BEF0]'
                  }`}
                >
                  <span>Home</span>
                  {currentPage === 'home' && (
                    <span className="absolute bottom-0 left-0 right-0 h-[3.5px] bg-[#14BEF0] rounded-t-sm" />
                  )}
                </button>

                {/* 2. Find Doctors */}
                <button
                  type="button"
                  onClick={onBookClick}
                  className={`relative h-full flex items-center px-3 lg:px-3.5 text-[15px] font-semibold transition-colors duration-150 ${
                    currentPage === 'book-appointment'
                      ? 'text-[#1B2559] font-bold'
                      : 'text-[#414146] hover:text-[#14BEF0]'
                  }`}
                >
                  <span>Find Doctors</span>
                  {currentPage === 'book-appointment' && (
                    <span className="absolute bottom-0 left-0 right-0 h-[3.5px] bg-[#14BEF0] rounded-t-sm" />
                  )}
                </button>

                {/* 3. Video Consult */}
                <button
                  type="button"
                  onClick={onVideoConsultClick}
                  className={`relative h-full flex items-center px-3 lg:px-3.5 text-[15px] font-semibold transition-colors duration-150 ${
                    currentPage === 'video-consult'
                      ? 'text-[#1B2559] font-bold'
                      : 'text-[#414146] hover:text-[#14BEF0]'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span>Video Consult</span>
                    <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
                      Instant 60s
                    </span>
                  </span>
                  {currentPage === 'video-consult' && (
                    <span className="absolute bottom-0 left-0 right-0 h-[3.5px] bg-[#14BEF0] rounded-t-sm" />
                  )}
                </button>

                {/* 4. Specialties (With Rich Mega Dropdown Menu) */}
                <div
                  className="relative h-full flex items-center"
                  onMouseEnter={handleMouseEnterSpecialties}
                  onMouseLeave={handleMouseLeaveSpecialties}
                >
                  <button
                    type="button"
                    onClick={() => setSpecialtiesDropdownOpen(!specialtiesDropdownOpen)}
                    className={`relative h-full flex items-center gap-1 px-3 lg:px-3.5 text-[15px] font-semibold transition-colors duration-150 ${
                      specialtiesDropdownOpen
                        ? 'text-[#14BEF0]'
                        : 'text-[#414146] hover:text-[#14BEF0]'
                    }`}
                  >
                    <span>Specialties</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${specialtiesDropdownOpen ? 'rotate-180 text-[#14BEF0]' : 'text-slate-400'}`} />
                  </button>

                  {/* Mega Dropdown Menu for All Specialties (Centered on Screen) */}
                  {specialtiesDropdownOpen && (
                    <>
                      {/* Transparent click-outside backdrop */}
                      <div
                        className="fixed inset-0 z-40 bg-black/15 backdrop-blur-[1px]"
                        onClick={() => setSpecialtiesDropdownOpen(false)}
                      />

                      <div 
                        className="fixed top-[74px] left-1/2 -translate-x-1/2 w-[95vw] max-w-[860px] bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 z-50 animate-in fade-in zoom-in-95 duration-150 max-h-[85vh] overflow-y-auto"
                        onMouseEnter={handleMouseEnterSpecialties}
                        onMouseLeave={handleMouseLeaveSpecialties}
                      >
                        {/* Top bar of dropdown */}
                        <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
                          <div>
                            <h4 className="text-sm font-extrabold text-[#1B2559]">
                              Explore All Medical Specialties & Departments
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">
                              Select a department to view doctors, live available slots, or start instant video consult
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setSpecialtiesDropdownOpen(false);
                                if (onVideoConsultClick) onVideoConsultClick();
                              }}
                              className="text-xs font-bold text-[#14BEF0] hover:text-[#00a8dc] flex items-center gap-1 bg-sky-50 px-3 py-1.5 rounded-lg border border-sky-100"
                            >
                              <Video className="w-3.5 h-3.5" />
                              <span>Consult Online (60s)</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setSpecialtiesDropdownOpen(false)}
                              className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors ml-1"
                              aria-label="Close specialties menu"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* 12 Specialties Grid (3 Columns) */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {allSpecialties.map((spec) => {
                            const IconComp = spec.icon;
                            return (
                              <button
                                key={spec.id}
                                type="button"
                                onClick={() => handleSpecialtyClick(spec.id)}
                                className="flex items-start gap-3 p-2.5 rounded-xl border border-slate-100 hover:border-[#14BEF0] hover:bg-sky-50/50 text-left transition-all group"
                              >
                                <div className={`w-9 h-9 rounded-lg ${spec.color} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}>
                                  <IconComp className="w-4 h-4" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h5 className="font-bold text-xs text-slate-800 group-hover:text-[#14BEF0] transition-colors truncate">
                                    {spec.name}
                                  </h5>
                                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                                    {spec.symptoms}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {/* Dropdown Footer */}
                        <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-slate-500">
                            Looking for something else?
                          </span>
                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() => {
                                setSpecialtiesDropdownOpen(false);
                                if (onVideoConsultClick) onVideoConsultClick();
                              }}
                              className="font-bold text-slate-700 hover:text-[#14BEF0] flex items-center gap-1"
                            >
                              <Video className="w-3.5 h-3.5 text-[#14BEF0]" />
                              <span>Online Video Call</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setSpecialtiesDropdownOpen(false);
                                if (onBookClick) onBookClick();
                              }}
                              className="font-bold text-[#14BEF0] hover:underline flex items-center gap-1"
                            >
                              <span>Browse All Doctors & Slots</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                      </div>
                    </>
                  )}
                </div>

              </nav>

            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2.5 sm:gap-3.5">
              
              {/* USER AUTH CONDITIONAL RENDERING:
                  - If NOT logged in: Show "Login / Signup" button.
                  - If LOGGED IN: Show "My Bookings" button & User profile dropdown! */}
              {!user ? (
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setLoginModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#14BEF0] hover:border-[#14BEF0] bg-white border border-slate-300 rounded-md transition-colors shadow-sm"
                >
                  <User className="w-4 h-4 text-slate-500" />
                  <span>Login / Signup</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 relative">
                  
                  {/* My Bookings Button (Visible after Login) */}
                  <button
                    type="button"
                    onClick={onMyAppointmentsClick}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-md transition-colors"
                  >
                    <CalendarCheck className="w-4 h-4 text-[#14BEF0]" />
                    <span className="hidden sm:inline">My Bookings</span>
                    {bookedCount > 0 && (
                      <span className="ml-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#14BEF0] text-white font-bold text-xs">
                        {bookedCount}
                      </span>
                    )}
                  </button>

                  {/* Logged in User Profile Pill with Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                      className="inline-flex items-center gap-1.5 p-1.5 sm:px-3 sm:py-2 rounded-md hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-colors text-xs sm:text-sm font-bold text-slate-800"
                    >
                      <div className="w-7 h-7 rounded-full bg-[#14BEF0] text-white flex items-center justify-center font-bold text-xs uppercase">
                        {user.name ? user.name[0] : 'U'}
                      </div>
                      <span className="hidden sm:inline">{user.name.split(' ')[0]}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                    </button>

                    {/* Dropdown Menu */}
                    {userDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in">
                        <div className="px-4 py-2 border-b border-slate-100">
                          <p className="font-bold text-sm text-slate-900">{user.name}</p>
                          <p className="text-xs text-slate-500">{user.phone}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onMyAppointmentsClick();
                          }}
                          className="w-full px-4 py-2 text-left text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-medium"
                        >
                          <CalendarCheck className="w-4 h-4 text-[#14BEF0]" />
                          <span>View Booked Slots ({bookedCount})</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full px-4 py-2 text-left text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2 font-medium border-t border-slate-100 mt-1"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Log Out</span>
                        </button>
                      </div>
                    )}
                  </div>

                </div>
              )}

              {/* Book Appointment CTA (Practo Primary Button) */}
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-1.5 px-3 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-bold text-white bg-[#14BEF0] hover:bg-[#00a8dc] rounded-md shadow-sm transition-all active:scale-[0.98] cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Book Appointment</span>
                <span className="sm:hidden">Book</span>
              </button>

              {/* Mobile Menu Opener */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors md:hidden focus:outline-none"
                aria-label="Open mobile menu"
              >
                <Menu className="w-6 h-6" />
              </button>

            </div>

          </div>
        </div>
      </header>

      {/* ================= LOGIN / SIGNUP MODAL (PRACTO STYLE) ================= */}
      {loginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
            
            {/* Modal Header */}
            <div className="px-6 py-5 bg-[#1B2559] text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg text-white">
                  {authMode === 'login' ? 'Login to Sabka Doctor' : 'Create an Account'}
                </h3>
                <p className="text-xs text-white/70 mt-0.5">
                  Access your doctor consultations and medical prescriptions
                </p>
              </div>
              <button
                onClick={() => {
                  setLoginModalOpen(false);
                  setOtpStep(false);
                }}
                className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              
              {/* Tab Selector */}
              <div className="flex border-b border-slate-200 mb-5">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setOtpStep(false);
                  }}
                  className={`flex-1 pb-3 text-sm font-bold text-center border-b-2 transition-colors ${
                    authMode === 'login'
                      ? 'border-[#14BEF0] text-[#14BEF0]'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signup');
                    setOtpStep(false);
                  }}
                  className={`flex-1 pb-3 text-sm font-bold text-center border-b-2 transition-colors ${
                    authMode === 'signup'
                      ? 'border-[#14BEF0] text-[#14BEF0]'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                
                {authMode === 'signup' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14BEF0]"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-slate-500 font-semibold">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      value={loginPhone}
                      onChange={(e) => setLoginPhone(e.target.value)}
                      placeholder="98765 43210"
                      className="w-full pl-12 pr-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14BEF0]"
                    />
                  </div>
                </div>

                {authMode === 'signup' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      placeholder="rahul@example.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14BEF0]"
                    />
                  </div>
                )}

                {/* OTP Verification step */}
                {otpStep && (
                  <div className="p-3 bg-sky-50 rounded-lg border border-sky-100">
                    <label className="block text-xs font-bold text-sky-900 mb-1">
                      Enter 4-Digit OTP (Use: 1234)
                    </label>
                    <input
                      type="text"
                      maxLength={4}
                      value={otpValue}
                      onChange={(e) => setOtpValue(e.target.value)}
                      placeholder="1234"
                      className="w-full px-3.5 py-2 text-center tracking-widest text-lg font-bold border border-sky-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14BEF0]"
                      autoFocus
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-[#14BEF0] hover:bg-[#00a8dc] text-white font-bold text-sm rounded-lg shadow-md transition-colors"
                >
                  {otpStep ? 'Verify OTP & Login' : 'Send OTP'}
                </button>
              </form>

              {/* Quick 1-Click Demo Login Button */}
              <div className="mt-4 pt-4 border-t border-slate-100 text-center">
                <p className="text-xs text-slate-400 mb-2">Or test immediately with demo user:</p>
                <button
                  type="button"
                  onClick={handleDemoInstantLogin}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <User className="w-3.5 h-3.5 text-[#14BEF0]" />
                  <span>1-Click Instant Demo Login (Rahul Sharma)</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* ================= MOBILE MENU DRAWER ================= */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/50 transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="relative ml-auto w-full max-w-xs bg-white h-full shadow-2xl flex flex-col z-10 overflow-y-auto">
            
            <div className="p-5 flex items-center justify-between border-b border-slate-200">
              <div className="flex items-center select-none">
                <span className="w-2 h-2 rounded-full bg-[#14BEF0] mr-1.5" />
                <span className="text-xl font-black tracking-tight text-[#1B2559]">
                  sabka<span className="text-[#14BEF0]">doctor</span>
                </span>
                <span className="w-2 h-2 rounded-full bg-[#14BEF0] ml-1.5" />
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Nav Links */}
            <div className="p-5 space-y-1.5 flex-1">
              
              {user && (
                <div className="p-3 mb-3 bg-sky-50 rounded-lg flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">{user.name}</span>
                    <span className="text-[11px] text-slate-500">{user.phone}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-xs text-rose-600 font-bold hover:underline"
                  >
                    Logout
                  </button>
                </div>
              )}

              {/* Home */}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onHomeClick) onHomeClick();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-md text-left text-sm font-semibold transition-colors ${
                  currentPage === 'home'
                    ? 'text-[#14BEF0] bg-sky-50 font-bold border-l-4 border-[#14BEF0]'
                    : 'text-slate-700 hover:text-[#14BEF0] hover:bg-slate-50'
                }`}
              >
                <span>Home</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              {/* Find Doctors */}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onBookClick) onBookClick();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-md text-left text-sm font-semibold transition-colors ${
                  currentPage === 'book-appointment'
                    ? 'text-[#14BEF0] bg-sky-50 font-bold border-l-4 border-[#14BEF0]'
                    : 'text-slate-700 hover:text-[#14BEF0] hover:bg-slate-50'
                }`}
              >
                <span>Find Doctors</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              {/* Video Consult */}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onVideoConsultClick) onVideoConsultClick();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-md text-left text-sm font-semibold transition-colors ${
                  currentPage === 'video-consult'
                    ? 'text-[#14BEF0] bg-sky-50 font-bold border-l-4 border-[#14BEF0]'
                    : 'text-slate-700 hover:text-[#14BEF0] hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span>Video Consult</span>
                  <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-700">
                    Instant 60s
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              {/* Specialties Accordion on Mobile */}
              <div className="border border-slate-200 rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileSpecialtiesOpen(!mobileSpecialtiesOpen)}
                  className="w-full flex items-center justify-between px-3.5 py-3 bg-slate-50 text-left text-sm font-bold text-slate-800"
                >
                  <span>All Specialties ({allSpecialties.length})</span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${mobileSpecialtiesOpen ? 'rotate-180' : ''}`} />
                </button>

                {mobileSpecialtiesOpen && (
                  <div className="p-2 space-y-1 bg-white max-h-60 overflow-y-auto">
                    {allSpecialties.map((spec) => (
                      <button
                        key={spec.id}
                        type="button"
                        onClick={() => handleSpecialtyClick(spec.id)}
                        className="w-full flex items-center justify-between p-2 rounded text-left text-xs text-slate-700 hover:bg-sky-50 hover:text-[#14BEF0]"
                      >
                        <span className="font-semibold">{spec.name}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-6 space-y-2.5 border-t border-slate-100 mt-4">
                
                {!user ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAuthMode('login');
                      setLoginModalOpen(true);
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 py-2.5 rounded-md font-semibold text-sm transition-colors"
                  >
                    <User className="w-4 h-4 text-[#14BEF0]" />
                    <span>Login / Signup</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onMyAppointmentsClick();
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 py-2.5 rounded-md font-semibold text-sm transition-colors"
                  >
                    <CalendarCheck className="w-4 h-4 text-[#14BEF0]" />
                    <span>My Booked Slots ({bookedCount})</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onBookClick();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#14BEF0] hover:bg-[#00a8dc] text-white py-2.5 rounded-md font-bold text-sm shadow-sm transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book In-Clinic Visit</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onVideoConsultClick();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#1B2559] hover:bg-slate-900 text-white py-2.5 rounded-md font-bold text-sm shadow-sm transition-colors"
                >
                  <Video className="w-4 h-4 text-[#14BEF0]" />
                  <span>Instant Video Consult</span>
                </button>

              </div>

            </div>

          </div>
        </div>
      )}
    </>
  );
}
