import React, { useState, useMemo, useEffect } from 'react';
import {
  Video,
  CheckCircle2,
  X,
  Mic,
  MicOff,
  VideoOff,
  PhoneOff,
  User,
  AlertCircle,
  Download,
} from 'lucide-react';
import VideoConsultHero from '../components/video-consult/VideoConsultHero';
import ConcernsQuickStrip from '../components/video-consult/ConcernsQuickStrip';
import SpecialtyConsultCard from '../components/video-consult/SpecialtyConsultCard';
import GuaranteeSection from '../components/video-consult/GuaranteeSection';
import ConsultHowItWorks from '../components/video-consult/ConsultHowItWorks';
import FaqSection from '../components/faq/FaqSection';
import {
  VIDEO_SPECIALTIES,
  CATEGORY_TABS,
} from '../components/video-consult/videoConsultData';

export default function VideoConsultPage({ initialSpecialtyId = 'all' }) {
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
    {
      sender: 'doctor',
      text: 'Hello! I am Dr. Sohel. Tell me, what health symptoms are you experiencing today?',
    },
  ]);
  const [inputChat, setInputChat] = useState('');

  useEffect(() => {
    if (initialSpecialtyId) {
      setSelectedCategory(initialSpecialtyId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [initialSpecialtyId]);

  const filteredSpecialties = useMemo(() => {
    return VIDEO_SPECIALTIES.filter((item) => {
      const matchCat =
        selectedCategory === 'all' ||
        item.category === selectedCategory ||
        item.id === selectedCategory;

      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.symptoms.toLowerCase().includes(q) ||
        item.doctorName.toLowerCase().includes(q);

      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleStartConsult = (spec) => {
    setActiveDoctor({
      name: spec.doctorName || 'Dr. Sohel Islam',
      specialty: spec.title || 'General Physician',
      exp: `${spec.doctorExp || '14+ yrs exp'} • ${spec.doctorQual || 'MBBS, MD'}`,
      fee: spec.fee || '₹399',
      img: spec.doctorImg || '/appointment-assets/Full-width doctor portrait.png',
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
    setChatMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInputChat('');
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'doctor',
          text: 'Got it. I have noted this symptom in your consultation notes and prescription.',
        },
      ]);
    }, 1200);
  };

  return (
    <div className="bg-[#EAF3FC] min-h-screen text-slate-800 font-inter">
      {/* 1. Hero Section */}
      <VideoConsultHero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onQuickSymptomClick={(q) => setSearchQuery(q)}
        onInstantConsult={() => handleStartConsult(VIDEO_SPECIALTIES[0])}
      />

      {/* 2. Common Health Concerns Strip */}
      <ConcernsQuickStrip
        onSelectConcern={(concern) => {
          const matched =
            VIDEO_SPECIALTIES.find((s) => s.id === concern.id) || VIDEO_SPECIALTIES[0];
          handleStartConsult(matched);
        }}
        onSeeAll={() => {
          setSelectedCategory('all');
          setSearchQuery('');
          document
            .getElementById('video-specialties-grid')
            ?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 3. Category Filter Pills + All Medical Specialities Grid */}
      <section id="video-specialties-grid" className="bg-[#EAF3FC] py-8 sm:py-10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Pill Tabs */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-3 no-scrollbar mb-6">
            {CATEGORY_TABS.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-4 py-2 rounded-full text-[12px] sm:text-[13px] font-semibold whitespace-nowrap transition-all shrink-0 ${
                    isActive
                      ? 'bg-[#1469EE] text-white shadow-sm'
                      : 'bg-white text-[#0A1D37] border border-[#E2ECF5] hover:border-[#1469EE]/40'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Grid Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <h2 className="text-[22px] sm:text-[26px] font-bold text-[#0A1D37] tracking-[-0.02em]">
                All Medical Specialities Available Online
              </h2>
              <p className="text-[13px] text-[#64748B] mt-0.5">
                Showing {filteredSpecialties.length} specialties with certified doctors on call
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="text-[13px] font-semibold text-[#1469EE] hover:underline self-start sm:self-auto"
            >
              Reset Filters
            </button>
          </div>

          {/* 3-Column Specialty Cards Grid */}
          {filteredSpecialties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredSpecialties.map((spec) => (
                <SpecialtyConsultCard
                  key={spec.id}
                  spec={spec}
                  onConsult={handleStartConsult}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 text-center rounded-[20px] border border-[#E2ECF5]">
              <AlertCircle className="w-10 h-10 text-slate-400 mx-auto mb-2" />
              <h4 className="text-base font-bold text-[#0A1D37]">No matching specialty found</h4>
              <p className="text-xs text-[#64748B] mt-1">
                Try searching another symptom or reset filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-5 py-2 bg-[#1469EE] text-white text-xs font-bold rounded-[8px]"
              >
                Show All Specialities
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Our Guarantee To You */}
      <GuaranteeSection />

      {/* 5. How Online Doctor Consultation Works */}
      <ConsultHowItWorks />

      {/* 6. Common Questions (FAQ) */}
      <FaqSection />

      {/* ================= 7. INTERACTIVE LIVE VIDEO CONSULTATION MODAL ================= */}
      {consultModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 max-h-[92vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-[#0A1D37] text-white flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#1469EE] flex items-center justify-center text-white font-bold">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">
                    {consultStep === 'active-call'
                      ? 'Live Doctor Consultation Room'
                      : 'Start Video Consultation'}
                  </h3>
                  <p className="text-[11px] text-white/70">
                    {activeDoctor?.name} &bull; {activeDoctor?.specialty}
                  </p>
                </div>
              </div>

              <button
                type="button"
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
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1469EE]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Age</label>
                    <input
                      type="number"
                      value={patientAge}
                      onChange={(e) => setPatientAge(e.target.value)}
                      placeholder="28"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1469EE]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Gender</label>
                    <select
                      value={patientGender}
                      onChange={(e) => setPatientGender(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1469EE]"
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
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1469EE]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#1469EE] hover:bg-[#0F56C9] text-white font-bold text-sm rounded-lg shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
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
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1469EE] opacity-30" />
                  <div className="relative w-16 h-16 rounded-full bg-[#1469EE] text-white flex items-center justify-center">
                    <Video className="w-8 h-8" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-800">
                  Connecting you with {activeDoctor?.name}...
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Please keep your camera and microphone enabled. The doctor is entering the room
                  now.
                </p>
              </div>
            )}

            {/* STEP 3: LIVE ACTIVE VIDEO ROOM */}
            {consultStep === 'active-call' && (
              <div className="flex flex-col">
                <div className="relative h-72 sm:h-80 bg-slate-900 flex items-center justify-center overflow-hidden">
                  {isVideoOn ? (
                    <img
                      src={activeDoctor?.img || '/appointment-assets/Full-width doctor portrait.png'}
                      alt="Doctor Cam"
                      className="w-full h-full object-cover object-top"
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
                      className={`p-2.5 rounded-full ${
                        isMicOn ? 'bg-white/20 text-white' : 'bg-rose-500 text-white'
                      }`}
                      title={isMicOn ? 'Mute Mic' : 'Unmute Mic'}
                    >
                      {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsVideoOn(!isVideoOn)}
                      className={`p-2.5 rounded-full ${
                        isVideoOn ? 'bg-white/20 text-white' : 'bg-rose-500 text-white'
                      }`}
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
                        className={`flex ${
                          msg.sender === 'user' ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <span
                          className={`px-3 py-1.5 rounded-xl max-w-xs ${
                            msg.sender === 'user'
                              ? 'bg-[#1469EE] text-white rounded-tr-none'
                              : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                          }`}
                        >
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
                      className="px-3 py-1.5 bg-[#1469EE] text-white text-xs font-bold rounded-lg cursor-pointer"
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
                      <span className="font-bold text-slate-800">
                        Doctor: {activeDoctor?.name}
                      </span>
                      <p className="text-[10px] text-slate-500">{activeDoctor?.specialty}</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      VERIFIED RX
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                    <div>
                      <span className="text-slate-400">Patient:</span>{' '}
                      <span className="font-semibold">{patientName || 'Patient'}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Date:</span>{' '}
                      <span className="font-semibold">{new Date().toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="pt-2 text-slate-700 text-xs">
                    <p className="font-bold text-slate-800 mb-1">Advised Medications:</p>
                    <ul className="list-disc list-inside space-y-0.5 text-[11px]">
                      <li>Tab. Paracetamol 650mg &mdash; 1 tablet after meals (SOS)</li>
                      <li>Tab. Levocetirizine 5mg &mdash; 1 tablet before sleep for 3 days</li>
                      <li>Steam inhalation &amp; plenty of warm fluids</li>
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
