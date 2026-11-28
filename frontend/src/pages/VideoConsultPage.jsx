import React, { useState, useMemo, useEffect } from 'react';
import { 
  Video, 
  Phone, 
  MessageSquare, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  Star, 
  ChevronRight, 
  ChevronDown,
  ArrowRight, 
  Sparkles, 
  Award, 
  FileText, 
  X,
  Mic,
  MicOff,
  VideoOff,
  PhoneOff,
  User,
  HeartPulse,
  Stethoscope,
  Smile,
  AlertCircle,
  Download,
  Calendar,
  Search,
  Filter,
  Zap,
  Check,
  Activity,
  Eye,
  Wind,
  Brain,
  Apple,
  HelpCircle,
  ThumbsUp,
  Lock
} from 'lucide-react';

export default function VideoConsultPage({ 
  initialSpecialtyId = 'all',
  onBackToHome, 
  onBookInClinic, 
  onViewMyBookings 
}) {
  const [activeFaq, setActiveFaq] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(
    initialSpecialtyId && initialSpecialtyId !== 'all' ? initialSpecialtyId : 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  
  // Interactive consultation / video call modal states
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [consultStep, setConsultStep] = useState('form'); // 'form' | 'connecting' | 'active-call' | 'prescription'
  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [patientGender, setPatientGender] = useState('Male');
  const [symptoms, setSymptoms] = useState('');
  const [activeDoctor, setActiveDoctor] = useState(null);

  // Live call state controls
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'doctor', text: 'Hello! I am Dr. Sohel. Tell me, what health symptoms are you experiencing today?' },
  ]);
  const [inputChat, setInputChat] = useState('');

  // Keep selectedCategory in sync when parent passes new initialSpecialtyId
  useEffect(() => {
    if (initialSpecialtyId) {
      setSelectedCategory(initialSpecialtyId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [initialSpecialtyId]);

  // Quick symptom tags for search bar (Practo style)
  const popularSymptoms = [
    { label: 'Fever & Cold', query: 'fever' },
    { label: 'Acne & Skin', query: 'acne' },
    { label: 'Period Doubts', query: 'period' },
    { label: 'Hair Fall', query: 'hair' },
    { label: 'Stomach Ache', query: 'stomach' },
    { label: 'Depression & Stress', query: 'depression' },
    { label: 'Sexual Health', query: 'sexology' },
    { label: 'Back & Joint Pain', query: 'back' }
  ];

  // 6 Quick Health Concern Circles (Practo Consult style)
  const quickConcerns = [
    {
      id: 'gynaecology',
      title: 'Period doubts or Pregnancy',
      fee: '₹499',
      bgColor: 'bg-pink-100 text-pink-600',
      tag: 'Gynaecology'
    },
    {
      id: 'dermatology',
      title: 'Acne, pimple or skin issues',
      fee: '₹449',
      bgColor: 'bg-amber-100 text-amber-600',
      tag: 'Dermatology'
    },
    {
      id: 'sexology',
      title: 'Performance issues in bed',
      fee: '₹599',
      bgColor: 'bg-indigo-100 text-indigo-600',
      tag: 'Sexology'
    },
    {
      id: 'general-physician',
      title: 'Cold, cough or fever',
      fee: '₹399',
      bgColor: 'bg-sky-100 text-[#14BEF0]',
      tag: 'General Physician'
    },
    {
      id: 'pediatrics',
      title: 'Child not feeling well',
      fee: '₹499',
      bgColor: 'bg-purple-100 text-purple-600',
      tag: 'Pediatrics'
    },
    {
      id: 'psychiatry',
      title: 'Depression or anxiety',
      fee: '₹699',
      bgColor: 'bg-rose-100 text-rose-600',
      tag: 'Mental Health'
    }
  ];

  // 20 Comprehensive Specialties for Consultation (Practo Consult Clone + Elevated Design)
  const allSpecialties = [
    {
      id: 'general-physician',
      category: 'general',
      name: 'General Physician',
      tagline: 'Fever, cough, cold, viral infections, body ache, blood pressure, diabetes check',
      fee: '₹399',
      oldFee: '₹600',
      docName: 'Dr. Sohel Islam',
      docExp: '14+ yrs exp • MBBS, MD (Internal Medicine)',
      docImg: '/assets/img/team-member-1.jpg',
      badge: 'Available Now',
      rating: 4.95,
      reviews: 1420,
      waitTime: '⚡ Connect in ~45s',
      iconBg: 'bg-sky-100 text-[#14BEF0]',
      icon: Stethoscope
    },
    {
      id: 'gynaecology',
      category: 'women',
      name: 'Gynaecology & Pregnancy',
      tagline: 'Irregular periods, PCOD/PCOS, pregnancy doubts, fertility queries, white discharge',
      fee: '₹499',
      oldFee: '₹799',
      docName: 'Dr. Priya Sharma',
      docExp: '14+ yrs exp • MBBS, MS (OBG)',
      docImg: '/assets/img/team-member-2.jpg',
      badge: 'Most Popular',
      rating: 4.92,
      reviews: 1840,
      waitTime: '⚡ Connect in 60s',
      iconBg: 'bg-pink-100 text-pink-600',
      icon: HeartPulse
    },
    {
      id: 'dermatology',
      category: 'skin',
      name: 'Dermatology (Skin & Hair)',
      tagline: 'Acne, pimples, severe hair fall, scalp dandruff, fungal allergy, dark spots',
      fee: '₹449',
      oldFee: '₹750',
      docName: 'Dr. Sneha Roy',
      docExp: '11+ yrs exp • MBBS, MD (Dermatology)',
      docImg: '/assets/img/team-member-3.jpg',
      badge: 'Top Rated',
      rating: 4.9,
      reviews: 980,
      waitTime: '⚡ Connect in 60s',
      iconBg: 'bg-amber-100 text-amber-600',
      icon: Sparkles
    },
    {
      id: 'sexology',
      category: 'sexual',
      name: 'Sexology & Intimate Health',
      tagline: 'Performance anxiety, erectile dysfunction, premature ejaculation, personal doubts',
      fee: '₹599',
      oldFee: '₹999',
      docName: 'Dr. Rajesh Verma',
      docExp: '16+ yrs exp • MBBS, DNB',
      docImg: '/assets/img/team-member-4.jpg',
      badge: '100% Confidential',
      rating: 4.88,
      reviews: 820,
      waitTime: '⚡ Connect in 60s',
      iconBg: 'bg-indigo-100 text-indigo-600',
      icon: Lock
    },
    {
      id: 'psychiatry',
      category: 'mental',
      name: 'Psychiatry & Mental Health',
      tagline: 'Depression, panic attacks, anxiety, insomnia, chronic work stress, low mood',
      fee: '₹699',
      oldFee: '₹1,200',
      docName: 'Dr. Ananya Sen',
      docExp: '12+ yrs exp • MBBS, MD (Psychiatry)',
      docImg: '/assets/img/team-member-1.jpg',
      badge: 'Certified Care',
      rating: 4.94,
      reviews: 730,
      waitTime: '⚡ Next Available',
      iconBg: 'bg-purple-100 text-purple-600',
      icon: Smile
    },
    {
      id: 'pediatrics',
      category: 'child',
      name: 'Pediatrics (Child Health)',
      tagline: 'Child fever, baby cold, vomiting, colic, immunization advice, growth issues',
      fee: '₹499',
      oldFee: '₹750',
      docName: 'Dr. Vikram Malhotra',
      docExp: '15+ yrs exp • MBBS, DCH, DNB (Pediatrics)',
      docImg: '/assets/img/team-member-2.jpg',
      badge: 'Child Specialist',
      rating: 4.96,
      reviews: 1150,
      waitTime: '⚡ Connect in 60s',
      iconBg: 'bg-emerald-100 text-emerald-600',
      icon: User
    },
    {
      id: 'stomach',
      category: 'digestive',
      name: 'Gastroenterology & Stomach',
      tagline: 'Acid reflux, bloating, gas, chronic constipation, loose motions, stomach cramps',
      fee: '₹449',
      oldFee: '₹700',
      docName: 'Dr. Arvind Rao',
      docExp: '13+ yrs exp • MBBS, DM (Gastroenterology)',
      docImg: '/assets/img/team-member-3.jpg',
      badge: 'Fast Slot',
      rating: 4.86,
      reviews: 640,
      waitTime: '⚡ In ~60s',
      iconBg: 'bg-orange-100 text-orange-600',
      icon: Activity
    },
    {
      id: 'orthopedics',
      category: 'bones',
      name: 'Orthopedics & Joint Pain',
      tagline: 'Severe backache, neck stiffness, knee arthritis, muscle sprain, posture issues',
      fee: '₹499',
      oldFee: '₹800',
      docName: 'Dr. Tanvir Alam',
      docExp: '16+ yrs exp • MBBS, MS (Orthopedics)',
      docImg: '/assets/img/team-member-4.jpg',
      badge: 'Senior Surgeon',
      rating: 4.93,
      reviews: 990,
      waitTime: '⚡ In ~60s',
      iconBg: 'bg-blue-100 text-blue-600',
      icon: Stethoscope
    },
    {
      id: 'cardiology',
      category: 'heart',
      name: 'Cardiology (Heart Health)',
      tagline: 'Chest discomfort, heart palpitations, high BP, ECG and echo report interpretation',
      fee: '₹799',
      oldFee: '₹1,400',
      docName: 'Dr. Ramesh Kulkarni',
      docExp: '18+ yrs exp • MBBS, MD, DM (Cardiology)',
      docImg: '/assets/img/team-member-1.jpg',
      badge: 'Senior Consultant',
      rating: 4.98,
      reviews: 1410,
      waitTime: '⚡ In ~60s',
      iconBg: 'bg-rose-100 text-rose-600',
      icon: HeartPulse
    },
    {
      id: 'ent',
      category: 'heart',
      name: 'ENT (Ear, Nose & Throat)',
      tagline: 'Ear ache, sinus blockage, sore throat, tonsillitis, persistent vertigo, tinnitus',
      fee: '₹449',
      oldFee: '₹700',
      docName: 'Dr. Meera Nambiar',
      docExp: '10+ yrs exp • MBBS, MS (ENT)',
      docImg: '/assets/img/team-member-2.jpg',
      badge: 'Available',
      rating: 4.88,
      reviews: 510,
      waitTime: '⚡ Connect in 60s',
      iconBg: 'bg-teal-100 text-teal-600',
      icon: Stethoscope
    },
    {
      id: 'dental',
      category: 'general',
      name: 'Dental Care & Surgery',
      tagline: 'Tooth pain, wisdom tooth trouble, bleeding gums, bad breath, dental sensitivity',
      fee: '₹349',
      oldFee: '₹550',
      docName: 'Dr. Amit Bansal',
      docExp: '9+ yrs exp • BDS, MDS (Endodontist)',
      docImg: '/assets/img/team-member-3.jpg',
      badge: 'Dental Expert',
      rating: 4.85,
      reviews: 420,
      waitTime: '⚡ In ~60s',
      iconBg: 'bg-cyan-100 text-cyan-600',
      icon: Sparkles
    },
    {
      id: 'urology',
      category: 'general',
      name: 'Urology & Kidney Care',
      tagline: 'Burning urination, kidney stone symptoms, recurrent UTI, prostate problems',
      fee: '₹549',
      oldFee: '₹900',
      docName: 'Dr. Suresh Pathak',
      docExp: '15+ yrs exp • MBBS, MS, MCh (Urology)',
      docImg: '/assets/img/team-member-4.jpg',
      badge: 'Specialist',
      rating: 4.91,
      reviews: 580,
      waitTime: '⚡ Connect in 60s',
      iconBg: 'bg-blue-100 text-blue-600',
      icon: Activity
    },
    {
      id: 'neurology',
      category: 'bones',
      name: 'Neurology (Brain & Nerves)',
      tagline: 'Migraine, chronic headache, nerve weakness, hand numbness, tremor, dizziness',
      fee: '₹749',
      oldFee: '₹1,200',
      docName: 'Dr. Alok Nath',
      docExp: '17+ yrs exp • MBBS, DM (Neurology)',
      docImg: '/assets/img/team-member-1.jpg',
      badge: 'Super Specialist',
      rating: 4.95,
      reviews: 780,
      waitTime: '⚡ In ~60s',
      iconBg: 'bg-indigo-100 text-indigo-600',
      icon: Brain
    },
    {
      id: 'pulmonology',
      category: 'heart',
      name: 'Pulmonology & Chest Medicine',
      tagline: 'Breathing difficulty, persistent chronic cough, asthma, allergy, bronchitis',
      fee: '₹549',
      oldFee: '₹850',
      docName: 'Dr. Farhan Siddiqui',
      docExp: '12+ yrs exp • MBBS, MD (Pulmonary Medicine)',
      docImg: '/assets/img/team-member-2.jpg',
      badge: 'Available',
      rating: 4.89,
      reviews: 490,
      waitTime: '⚡ In ~60s',
      iconBg: 'bg-sky-100 text-[#14BEF0]',
      icon: Wind
    },
    {
      id: 'ophthalmology',
      category: 'general',
      name: 'Ophthalmology (Eye Care)',
      tagline: 'Eye redness, burning, digital eye strain, conjunctivitis, blurriness, dry eyes',
      fee: '₹399',
      oldFee: '₹600',
      docName: 'Dr. Shalini Gupta',
      docExp: '11+ yrs exp • MBBS, MS (Ophthalmology)',
      docImg: '/assets/img/team-member-3.jpg',
      badge: 'Eye Specialist',
      rating: 4.87,
      reviews: 380,
      waitTime: '⚡ Connect in 60s',
      iconBg: 'bg-teal-100 text-teal-600',
      icon: Eye
    },
    {
      id: 'nutrition',
      category: 'lifestyle',
      name: 'Diet & Clinical Nutrition',
      tagline: 'Weight management, diabetic diet plans, thyroid meal planning, gut nutrition',
      fee: '₹399',
      oldFee: '₹600',
      docName: 'Dt. Neha Kapoor',
      docExp: '10+ yrs exp • M.Sc. Clinical Nutrition, RD',
      docImg: '/assets/img/team-member-4.jpg',
      badge: 'Certified Dietitian',
      rating: 4.92,
      reviews: 620,
      waitTime: '⚡ Instant Slot',
      iconBg: 'bg-emerald-100 text-emerald-600',
      icon: Apple
    }
  ];

  const categoryFilters = [
    { id: 'all', label: 'All Specialities (16+)' },
    { id: 'general', label: 'General Physician' },
    { id: 'women', label: "Women's Health & Gynae" },
    { id: 'skin', label: 'Skin & Hair' },
    { id: 'sexual', label: 'Sexual Health' },
    { id: 'mental', label: 'Mental Health' },
    { id: 'child', label: 'Child Health' },
    { id: 'digestive', label: 'Digestive & Stomach' },
    { id: 'bones', label: 'Bones, Joints & Nerves' },
    { id: 'heart', label: 'Heart, ENT & Lungs' },
    { id: 'lifestyle', label: 'Diet & Lifestyle' },
  ];

  // Real-time filtering matching category, id or search
  const filteredSpecialties = useMemo(() => {
    return allSpecialties.filter(item => {
      const matchCat = 
        selectedCategory === 'all' || 
        item.category === selectedCategory || 
        item.id === selectedCategory;

      const matchSearch = !searchQuery.trim() || 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.docName.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleStartConsult = (spec) => {
    setActiveDoctor({
      name: spec.docName,
      specialty: spec.name,
      exp: spec.docExp,
      fee: spec.fee,
      img: spec.docImg
    });
    setConsultStep('form');
    setConsultModalOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!patientName.trim()) return;
    setConsultStep('connecting');
    setTimeout(() => {
      setConsultStep('active-call');
    }, 2200);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputChat.trim()) return;
    const userMsg = inputChat;
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInputChat('');
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev, 
        { sender: 'doctor', text: 'Got it. I have noted this symptom in your consultation notes and prescription.' }
      ]);
    }, 1200);
  };

  const faqs = [
    {
      q: 'How does online doctor video consultation work?',
      a: 'Select your specialty or symptom, enter patient details, and connect face-to-face with a certified doctor over high-definition video call in under 60 seconds.'
    },
    {
      q: 'Is an online prescription legally valid in India?',
      a: 'Yes, 100%! Under the official Telemedicine Practice Guidelines issued by the National Medical Commission (NMC) and Govt. of India, digital prescriptions are legally valid across all pharmacies and diagnostic labs in India.'
    },
    {
      q: 'What if the video call disconnects?',
      a: 'If a call disconnects due to poor network, the doctor immediately reconnects with you or calls you back directly on audio chat at zero extra charge.'
    },
    {
      q: 'Do I get free follow-up consultation?',
      a: 'Yes! Every online consultation comes with free 7-day chat follow-up so you can ask questions or clarify test reports with your doctor.'
    },
    {
      q: 'Can I choose my own preferred language with the doctor?',
      a: 'Yes, our doctors speak multiple languages including English, Hindi, Bengali, Tamil, Telugu, and Marathi.'
    }
  ];

  return (
    <div className="bg-[#F8F9FA] min-h-screen text-slate-800 font-sans pb-16">
      
      {/* ================= 1. PRACTO-CONSULT STYLE HERO BANNER ================= */}
      <section className="bg-white border-b border-slate-200 pt-6 pb-10 sm:pb-14 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-5">
            <button 
              onClick={onBackToHome} 
              className="hover:text-slate-700 transition-colors font-medium cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#14BEF0] font-bold">Online Doctor Video Consultation</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading & Search Box */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              
              <div className="inline-flex items-center gap-2 bg-sky-50 border border-sky-100 px-3 py-1 rounded-full text-xs font-bold text-[#14BEF0]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>India’s Leading Telehealth Network</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#1B2559] leading-tight tracking-tight">
                Skip the travel! <br />
                <span className="text-[#14BEF0]">Take Online Doctor Consultation</span>
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
                Private consultation with verified specialist doctors • Connect on HD Audio/Video Call in 60s • Legally valid digital prescription + Free 7-day chat follow-up.
              </p>

              {/* 4 Trust Badges Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <Clock className="w-4 h-4 text-[#14BEF0] flex-shrink-0" />
                  <span className="text-xs font-semibold text-slate-700">Connect in 60s</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span className="text-xs font-semibold text-slate-700">100% Private</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <FileText className="w-4 h-4 text-purple-500 flex-shrink-0" />
                  <span className="text-xs font-semibold text-slate-700">Valid Digital Rx</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span className="text-xs font-semibold text-slate-700">7-Day Free Chat</span>
                </div>
              </div>

              {/* Real-time Search Input Box */}
              <div className="pt-2 max-w-xl">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search symptoms, specialty or doctor (e.g. fever, acne, period doubts, hair fall)..."
                    className="w-full pl-11 pr-20 py-3.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#14BEF0] focus:bg-white transition-all shadow-sm"
                  />
                  <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-700"
                    >
                      CLEAR
                    </button>
                  )}
                </div>

                {/* Popular Symptom Quick Chips */}
                <div className="flex items-center gap-2 flex-wrap mt-2.5">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Popular:</span>
                  {popularSymptoms.map((sym, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSearchQuery(sym.query)}
                      className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-100 hover:bg-sky-50 hover:text-[#14BEF0] text-slate-600 transition-colors font-medium border border-slate-200/60"
                    >
                      {sym.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Live Doctor Consult Preview Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                <div className="relative h-60 sm:h-64 bg-slate-900 overflow-hidden flex items-center justify-center">
                  <img 
                    src="/assets/img/team-member-1.jpg" 
                    alt="Doctor on Call" 
                    className="w-full h-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
                  
                  {/* Floating Doctor Details */}
                  <div className="absolute bottom-3 left-3 right-3 text-white flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm flex items-center gap-1.5">
                        <span>Dr. Sohel Islam</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                      </h4>
                      <p className="text-xs text-white/80">Chief Physician • 14+ yrs exp</p>
                    </div>
                    <span className="inline-flex items-center gap-1 bg-emerald-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full animate-pulse">
                      ● 3,400+ Doctors Online
                    </span>
                  </div>

                  {/* Patient PiP preview */}
                  <div className="absolute top-3 right-3 w-16 h-20 rounded-lg bg-slate-800 border-2 border-white/80 overflow-hidden shadow-lg flex items-center justify-center">
                    <User className="w-6 h-6 text-white/60" />
                  </div>
                </div>

                <div className="p-4 bg-white">
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="text-slate-600 font-medium">⚡ Average Wait Time: <strong className="text-emerald-600">~45 seconds</strong></span>
                    <span className="text-slate-500">₹399 Consultation</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleStartConsult(allSpecialties[0])}
                    className="w-full py-3 bg-[#14BEF0] hover:bg-[#00a8dc] text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                  >
                    <Video className="w-4 h-4" />
                    <span>Instant Video Consult Now (₹399)</span>
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= 2. POPULAR CONCERNS CIRCLE CAROUSEL (PRACTO STYLE) ================= */}
      <section className="bg-white border-b border-slate-200 py-6">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm sm:text-base font-extrabold text-[#1B2559]">
              Common Health Concerns • Select & Consult Instantly
            </h3>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="text-xs font-bold text-[#14BEF0] hover:underline"
            >
              View All 16+ Specialties
            </button>
          </div>

          <div className="flex sm:grid overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 sm:grid-cols-3 lg:grid-cols-6 gap-3 no-scrollbar snap-x">
            {quickConcerns.map((qc) => (
              <button
                key={qc.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(qc.id);
                  setSearchQuery('');
                }}
                className={`flex-shrink-0 w-[140px] xs:w-[150px] sm:w-auto snap-start p-3 rounded-xl border text-left transition-all flex flex-col justify-between group cursor-pointer ${
                  selectedCategory === qc.id 
                    ? 'border-[#14BEF0] bg-sky-50/70 shadow-sm' 
                    : 'border-slate-200 hover:border-[#14BEF0] hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className={`w-9 h-9 rounded-full ${qc.bgColor} flex items-center justify-center mb-2 font-bold text-xs`}>
                    <Stethoscope className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 line-clamp-2 leading-tight group-hover:text-[#14BEF0] transition-colors">
                    {qc.title}
                  </h4>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[11px]">
                  <span className="font-extrabold text-slate-900">{qc.fee}</span>
                  <span className="text-[#14BEF0] font-bold group-hover:underline flex items-center">
                    Consult <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 3. SPECIALTY CATEGORY FILTER TABS ================= */}
      <section className="bg-white border-b border-slate-200 py-3 sticky top-[62px] sm:top-[72px] z-30 shadow-sm">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {categoryFilters.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#14BEF0] text-white shadow-sm'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 4. ALL SPECIALTIES CARDS GRID ================= */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B2559]">
              {selectedCategory === 'all' ? 'All Medical Specialities Available Online' : 'Filtered Medical Specialities'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Showing {filteredSpecialties.length} specialties with certified doctors on call
            </p>
          </div>

          <button
            onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
            className="text-xs font-bold text-[#14BEF0] hover:underline"
          >
            Reset Filters
          </button>
        </div>

        {/* Cards Grid */}
        {filteredSpecialties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredSpecialties.map((spec) => {
              const IconComponent = spec.icon || Stethoscope;
              return (
                <div
                  key={spec.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-xl hover:border-[#14BEF0] transition-all flex flex-col justify-between group"
                >
                  <div>
                    
                    {/* Top Specialty Badge & Header */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-10 h-10 rounded-xl ${spec.iconBg} flex items-center justify-center font-bold`}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-base text-[#1B2559] group-hover:text-[#14BEF0] transition-colors leading-snug">
                            {spec.name}
                          </h3>
                          <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            {spec.waitTime}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Doctor Info */}
                    <div className="p-3 bg-slate-50 rounded-xl mb-3 flex items-center gap-2.5">
                      <img 
                        src={spec.docImg} 
                        alt={spec.docName} 
                        className="w-10 h-10 rounded-full object-cover border border-slate-200"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-slate-800 truncate flex items-center gap-1">
                          <span>{spec.docName}</span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500 flex-shrink-0" />
                        </div>
                        <div className="text-[10px] text-slate-500 truncate">{spec.docExp}</div>
                        <div className="flex items-center gap-1 text-[10px] text-amber-500 font-bold mt-0.5">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span>{spec.rating}</span>
                          <span className="text-slate-400 font-normal">({spec.reviews})</span>
                        </div>
                      </div>
                    </div>

                    {/* Tagline / Symptoms */}
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                      {spec.tagline}
                    </p>

                  </div>

                  {/* Footer Price & Consult CTA */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-base font-extrabold text-slate-900">{spec.fee}</span>
                        <span className="text-xs text-slate-400 line-through">{spec.oldFee}</span>
                      </div>
                      <span className="text-[10px] text-slate-400">Inc. 7-Day Free Followup</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleStartConsult(spec)}
                      className="px-4 py-2 bg-[#14BEF0] hover:bg-[#00a8dc] text-white text-xs font-bold rounded-lg shadow-sm transition-all flex items-center gap-1.5 group-hover:shadow-md cursor-pointer active:scale-95"
                    >
                      <span>CONSULT NOW</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white p-12 text-center rounded-2xl border border-slate-200">
            <AlertCircle className="w-10 h-10 text-slate-400 mx-auto mb-2" />
            <h4 className="text-base font-bold text-slate-800">No matching specialty found</h4>
            <p className="text-xs text-slate-500 mt-1">Try searching another symptom or reset filters.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 bg-[#14BEF0] text-white text-xs font-bold rounded-lg"
            >
              Show All Specialities
            </button>
          </div>
        )}

      </section>

      {/* ================= 5. PRACTO-STYLE "WHY CONSULT ONLINE" VALUE PROPOSITIONS ================= */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-[#14BEF0] uppercase tracking-widest">
              OUR GUARANTEE TO YOU
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1B2559] mt-1">
              Why 50,000+ Patients Trust Sabka Doctor Online Consult
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              High quality healthcare accessible instantly from the comfort of your home
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-sky-50/50 border border-sky-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#14BEF0]/10 text-[#14BEF0] flex items-center justify-center mb-3">
                <ShieldCheck className="w-6 h-6 text-[#14BEF0]" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">100% Verified Doctors</h4>
              <p className="text-xs text-slate-500">
                Rigorous background verification of medical registration with NMC and experience credentials.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-purple-50/50 border border-purple-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mb-3">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">Valid Digital Prescription</h4>
              <p className="text-xs text-slate-500">
                Receive certified digital prescription with doctor registration number, valid at all pharmacies across India.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3">
                <MessageSquare className="w-6 h-6 text-emerald-600" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">Free 7 Days Follow-up</h4>
              <p className="text-xs text-slate-500">
                Chat with the same doctor for the next 7 days for questions, medicine doubts or lab report review.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-indigo-50/50 border border-indigo-100 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mb-3">
                <Lock className="w-6 h-6 text-indigo-600" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">100% Private & Safe</h4>
              <p className="text-xs text-slate-500">
                End-to-end encrypted consultations. Your medical records and chat history remain completely confidential.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 6. HOW IT WORKS 3 STEPS ================= */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-gradient-to-r from-[#1B2559] to-[#041C33] rounded-3xl p-8 sm:p-12 text-white">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
              SIMPLE 3-STEP CONSULTATION
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold mt-1">
              How Online Doctor Consultation Works
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">
              Connect with top specialists anywhere across India in 3 effortless steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10 text-center">
              <div className="w-10 h-10 rounded-full bg-[#14BEF0] text-white flex items-center justify-center font-bold text-sm mx-auto mb-3">
                1
              </div>
              <h4 className="font-bold text-sm mb-1">Pick a Medical Specialty</h4>
              <p className="text-xs text-slate-300">
                Select your health symptom or choose from 16+ medical departments to get matched with the right doctor.
              </p>
            </div>

            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10 text-center">
              <div className="w-10 h-10 rounded-full bg-[#14BEF0] text-white flex items-center justify-center font-bold text-sm mx-auto mb-3">
                2
              </div>
              <h4 className="font-bold text-sm mb-1">Live Video Call in 60s</h4>
              <p className="text-xs text-slate-300">
                Connect face-to-face with a senior doctor on high-definition encrypted video without downloading any extra app.
              </p>
            </div>

            <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10 text-center">
              <div className="w-10 h-10 rounded-full bg-[#14BEF0] text-white flex items-center justify-center font-bold text-sm mx-auto mb-3">
                3
              </div>
              <h4 className="font-bold text-sm mb-1">Digital Prescription & Follow-up</h4>
              <p className="text-xs text-slate-300">
                Receive doctor-signed digital prescription instantly and get 7 days of free chat follow-up.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 7. FAQS ACCORDION ================= */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs font-bold text-[#14BEF0] uppercase tracking-wider">HAVE QUESTIONS?</span>
            <h3 className="text-2xl font-extrabold text-[#1B2559] mt-1">Frequently Asked Questions</h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">Everything you need to know about online doctor consultations</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={index}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-800 hover:text-[#14BEF0] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-[#14BEF0]' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 8. INTERACTIVE LIVE VIDEO CONSULTATION MODAL ================= */}
      {consultModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 max-h-[92vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-[#1B2559] text-white flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#14BEF0] flex items-center justify-center text-white font-bold">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">
                    {consultStep === 'active-call' ? 'Live Doctor Consultation Room' : 'Start Video Consultation'}
                  </h3>
                  <p className="text-[11px] text-white/70">
                    {activeDoctor?.name} • {activeDoctor?.specialty}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setConsultModalOpen(false)}
                className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* STEP 1: PATIENT DETAILS FORM */}
            {consultStep === 'form' && (
              <form onSubmit={handleFormSubmit} className="p-4 sm:p-6 space-y-4 overflow-y-auto">
                <div className="p-3 bg-sky-50 border border-sky-100 rounded-lg text-xs text-sky-800 flex items-center justify-between">
                  <span className="font-medium">Consultation Fee: {activeDoctor?.fee}</span>
                  <span className="text-emerald-700 font-bold">Doctor connects in ~60 secs</span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Patient Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14BEF0]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Age
                    </label>
                    <input
                      type="number"
                      value={patientAge}
                      onChange={(e) => setPatientAge(e.target.value)}
                      placeholder="28"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14BEF0]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Gender
                    </label>
                    <select
                      value={patientGender}
                      onChange={(e) => setPatientGender(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14BEF0]"
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    What symptoms or problem are you experiencing?
                  </label>
                  <textarea
                    rows={3}
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="Describe symptoms, duration (e.g. fever for 2 days, sore throat)..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#14BEF0]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#14BEF0] hover:bg-[#00a8dc] text-white font-bold text-sm rounded-lg shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Video className="w-4 h-4" />
                    <span>Proceed to Video Room</span>
                  </button>
                </div>
              </form>
            )}

            {/* STEP 2: CONNECTING ANIMATION */}
            {consultStep === 'connecting' && (
              <div className="p-10 text-center space-y-4">
                <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#14BEF0] opacity-30"></span>
                  <div className="relative w-16 h-16 rounded-full bg-[#14BEF0] text-white flex items-center justify-center">
                    <Video className="w-8 h-8" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-800">
                  Connecting you with {activeDoctor?.name}...
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Please keep your camera and microphone enabled. The doctor is entering the room now.
                </p>
              </div>
            )}

            {/* STEP 3: LIVE ACTIVE VIDEO ROOM */}
            {consultStep === 'active-call' && (
              <div className="flex flex-col">
                <div className="relative h-72 sm:h-80 bg-slate-900 flex items-center justify-center overflow-hidden">
                  {isVideoOn ? (
                    <img
                      src={activeDoctor?.img || '/assets/img/team-member-1.jpg'}
                      alt="Doctor Cam"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-white/50">
                      <User className="w-16 h-16 mb-2" />
                      <span className="text-xs">Camera paused</span>
                    </div>
                  )}

                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-semibold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{activeDoctor?.name} (Online)</span>
                  </div>

                  <div className="absolute bottom-3 right-3 w-24 h-28 rounded-lg bg-slate-800 border-2 border-white shadow-xl overflow-hidden flex items-center justify-center text-white">
                    <div className="text-center">
                      <User className="w-6 h-6 mx-auto mb-1 text-white/70" />
                      <span className="text-[10px] text-white/80">{patientName || 'You'}</span>
                    </div>
                  </div>

                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                    <button
                      type="button"
                      onClick={() => setIsMicOn(!isMicOn)}
                      className={`p-2.5 rounded-full ${isMicOn ? 'bg-white/20 text-white' : 'bg-rose-500 text-white'}`}
                      title={isMicOn ? 'Mute Mic' : 'Unmute Mic'}
                    >
                      {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsVideoOn(!isVideoOn)}
                      className={`p-2.5 rounded-full ${isVideoOn ? 'bg-white/20 text-white' : 'bg-rose-500 text-white'}`}
                      title={isVideoOn ? 'Turn off video' : 'Turn on video'}
                    >
                      {isVideoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setConsultStep('prescription')}
                      className="p-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white"
                      title="End Consultation"
                    >
                      <PhoneOff className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* In-Call Chat */}
                <div className="p-4 bg-slate-50 border-t border-slate-200">
                  <div className="max-h-24 overflow-y-auto space-y-2 mb-2 text-xs">
                    {chatMessages.map((msg, idx) => (
                      <div 
                        key={idx} 
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <span className={`px-3 py-1.5 rounded-xl max-w-xs ${
                          msg.sender === 'user' 
                            ? 'bg-[#14BEF0] text-white rounded-tr-none' 
                            : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                        }`}>
                          {msg.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleSendMessage} className="flex gap-2">
                    <input
                      type="text"
                      value={inputChat}
                      onChange={(e) => setInputChat(e.target.value)}
                      placeholder="Type query to doctor..."
                      className="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 bg-[#14BEF0] text-white text-xs font-bold rounded-lg cursor-pointer"
                    >
                      Send
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* STEP 4: DIGITAL PRESCRIPTION DOWNLOAD */}
            {consultStep === 'prescription' && (
              <div className="p-6 space-y-5">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-2">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">
                    Consultation Completed Successfully!
                  </h3>
                  <p className="text-xs text-slate-500">
                    Your certified digital prescription is ready to download.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 text-xs space-y-2">
                  <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                    <div>
                      <span className="font-bold text-slate-800">Doctor: {activeDoctor?.name}</span>
                      <p className="text-[10px] text-slate-500">{activeDoctor?.specialty}</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      VERIFIED RX
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                    <div><span className="text-slate-400">Patient:</span> <span className="font-semibold">{patientName || 'Patient'}</span></div>
                    <div><span className="text-slate-400">Date:</span> <span className="font-semibold">{new Date().toLocaleDateString()}</span></div>
                  </div>

                  <div className="pt-2 text-slate-700 text-xs">
                    <p className="font-bold text-slate-800 mb-1">Advised Medications:</p>
                    <ul className="list-disc list-inside space-y-0.5 text-[11px]">
                      <li>Tab. Paracetamol 650mg — 1 tablet after meals (SOS)</li>
                      <li>Tab. Levocetirizine 5mg — 1 tablet before sleep for 3 days</li>
                      <li>Steam inhalation & plenty of warm fluids</li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      alert('Prescription downloaded successfully (PDF)');
                      setConsultModalOpen(false);
                    }}
                    className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Prescription (PDF)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setConsultModalOpen(false)}
                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold text-xs cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
