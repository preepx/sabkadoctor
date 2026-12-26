import React, { useState, useEffect, useRef } from 'react';
import {
  Video,
  X,
  Check,
  Info,
  Mic,
  MicOff,
  VideoOff,
  ArrowUp,
  MessageSquare,
  FileText,
  Plus,
  Download,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';

function getInitials(name = 'PS') {
  const cleaned = String(name)
    .replace(/^Dr\.?\s+/i, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DR';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function VideoConsultationModal({
  isOpen,
  doctor,
  onClose,
}) {
  const [step, setStep] = useState('payment'); // 'payment' | 'connecting' | 'meeting' | 'summary'
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [progress, setProgress] = useState(68);
  const [doctorJoined, setDoctorJoined] = useState(false);

  // Live meeting controls
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [showChatMobile, setShowChatMobile] = useState(true);
  const [elapsedSeconds, setElapsedSeconds] = useState(402); // 06:42
  const [inputMsg, setInputMsg] = useState('');
  const [inviteCopied, setInviteCopied] = useState(false);
  const fileInputRef = useRef(null);

  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!isOpen || !doctor) return;

    setStep('payment');
    setAgreedTerms(true);
    setProgress(68);
    setDoctorJoined(false);
    setIsMicOn(true);
    setIsCameraOn(true);
    setElapsedSeconds(402);
    setInviteCopied(false);

    const savedUser = (() => {
      try {
        return JSON.parse(localStorage.getItem('meditics_user') || 'null');
      } catch {
        return null;
      }
    })();
    const firstName = (savedUser?.fullName || savedUser?.name || 'Rahul').split(' ')[0];

    setMessages([
      {
        id: 'm-1',
        sender: 'doctor',
        type: 'text',
        text: `Hello ${firstName}, can you hear me clearly?`,
      },
      {
        id: 'm-2',
        sender: 'patient',
        type: 'text',
        text: 'Yes doctor, the audio is clear.',
      },
      {
        id: 'm-3',
        sender: 'doctor',
        type: 'text',
        text: 'Please share the reports from last week.',
      },
      {
        id: 'm-4',
        sender: 'patient',
        type: 'file',
        fileName: 'blood_test_report.pdf',
        fileMeta: '1.2 MB • Uploaded just now',
      },
      {
        id: 'm-5',
        sender: 'doctor',
        type: 'text',
        text: "Thanks, I'm reviewing these now.",
      },
    ]);
  }, [isOpen, doctor]);

  useEffect(() => {
    if (!isOpen || step !== 'connecting') return;
    setProgress(68);
    setDoctorJoined(false);

    const t1 = setTimeout(() => {
      setProgress(100);
      setDoctorJoined(true);
    }, 1600);

    const t2 = setTimeout(() => {
      setStep('meeting');
    }, 2400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isOpen, step]);

  useEffect(() => {
    if (!isOpen || step !== 'meeting') return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, step]);

  if (!isOpen || !doctor) return null;

  const formatTimer = (secs) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const patientFullName = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem('meditics_user') || 'null');
      return saved?.fullName || saved?.name || 'Rahul Sharma';
    } catch {
      return 'Rahul Sharma';
    }
  })();
  const patientInitials = getInitials(patientFullName);

  const handleSendMessage = (e) => {
    e.preventDefault();
    const trimmed = inputMsg.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'patient', type: 'text', text: trimmed },
    ]);
    setInputMsg('');
  };

  const handleFileAttach = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeMb = Math.max(0.1, file.size / (1024 * 1024)).toFixed(1);
    setMessages((prev) => [
      ...prev,
      {
        id: `f-${Date.now()}`,
        sender: 'patient',
        type: 'file',
        fileName: file.name,
        fileMeta: `${sizeMb} MB • Uploaded just now`,
      },
    ]);
    e.target.value = '';
  };

  const handleInvite = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setInviteCopied(true);
    setTimeout(() => setInviteCopied(false), 2000);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center font-inter ${
        step === 'meeting'
          ? 'bg-[#F6FAFE] p-0'
          : 'p-2.5 sm:p-4 lg:p-6 bg-slate-950/75 backdrop-blur-sm'
      }`}
      role="dialog"
      aria-modal="true"
    >
      {/* ==================== SCREEN 0: CONFIRM PAYMENT OVERLAY ==================== */}
      {step === 'payment' && (
        <div className="relative w-full max-w-[780px] bg-white rounded-[20px] shadow-2xl overflow-hidden max-h-[94vh] flex flex-col">
          {/* Blue Wave Header with paymentbg.png */}
          <div className="relative bg-[linear-gradient(90deg,#0061CD_0%,#47B8F7_100%)] px-5 sm:px-7 pt-4 pb-8 text-white shrink-0 overflow-hidden">
            <img
              src="/video-consult-assets/paymentbg.png"
              alt=""
              className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none select-none opacity-85"
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <img
                  src="/video-consult-assets/fluent_payment-16-filled.svg"
                  alt=""
                  className="w-5 h-5 mt-1 shrink-0"
                />
                <div>
                  <h2 className="text-[18px] sm:text-[21px] font-bold text-white leading-tight">
                    Confirm Payment
                  </h2>
                  <p className="text-[12px] sm:text-[13px] text-white/90 mt-1">
                    Review your consultation before you pay
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close payment"
                className="w-9 h-9 rounded-full bg-white text-[#0F172A] flex items-center justify-center shadow-sm hover:bg-slate-100 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom White Wave */}
            <svg
              viewBox="0 0 1440 90"
              className="absolute bottom-0 left-0 w-full h-5 sm:h-6 pointer-events-none"
              preserveAspectRatio="none"
            >
              <path
                d="M0,24 C360,88 1080,0 1440,56 L1440,90 L0,90 Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>

          {/* Payment Body */}
          <div className="p-4 sm:px-7 sm:py-5 overflow-y-auto no-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
              {/* Left Column: Doctor Card + Consultation Summary */}
              <div className="md:col-span-6 space-y-4">
                {/* Doctor Card */}
                <div className="rounded-[16px] border border-[#DCE6F2] p-3.5 flex items-start justify-between gap-3 bg-white">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-12 h-12 rounded-full bg-[#4AAFF5] text-white font-bold text-[15px] flex items-center justify-center shrink-0">
                      {getInitials(doctor.name)}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-[16px] font-bold text-[#0F172A] leading-snug truncate">
                        {doctor.name}
                      </h3>
                      <p className="text-[12.5px] text-[#64748B] truncate">
                        {doctor.specialty}
                      </p>
                      <p className="text-[12px] text-[#64748B] mt-0.5">
                        {doctor.qual} &bull; {doctor.exp}
                      </p>
                      <p className="text-[12px] font-semibold text-[#B45309] mt-1">
                        &#9733; {doctor.rating} ({doctor.reviews} reviews)
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full bg-white border border-[#86EFAC] text-[#15803D] text-[11px] font-semibold shrink-0">
                    &#10003; Verified
                  </span>
                </div>

                {/* Your Consultation Table */}
                <div>
                  <h4 className="text-[15px] font-bold text-[#0F172A] mb-3">
                    Your consultation
                  </h4>

                  <div className="space-y-2.5 text-[13px]">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#64748B]">Type</span>
                      <span className="font-bold text-[#0F172A] text-right">
                        Video consultation
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#64748B]">When</span>
                      <span className="font-bold text-[#0F172A] text-right">
                        Connect now &bull; about 60 secs
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#64748B]">Patient</span>
                      <span className="font-bold text-[#0F172A] text-right">
                        {patientFullName}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#64748B]">Includes</span>
                      <span className="font-bold text-[#0F172A] text-right">
                        Prescription + 7-day chat follow-up
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 pt-2.5 border-t border-slate-100 text-[12px] text-[#64748B]">
                    Nothing is charged until you confirm.
                  </p>
                </div>
              </div>

              {/* Right Column: Payment Summary Card */}
              <div className="md:col-span-6 rounded-[16px] border border-[#DCE6F2] p-4 sm:p-5 bg-white">
                <h3 className="text-[16px] font-bold text-[#0F172A]">
                  Payment summary
                </h3>

                <div className="mt-3 space-y-2 text-[13px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[#64748B]">Consultation fee</span>
                    <span className="font-bold text-[#0F172A]">{doctor.fee}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#64748B]">Taxes</span>
                    <span className="text-[#64748B]">As applicable</span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-[14.5px] font-bold text-[#0F172A]">
                    Total to pay
                  </span>
                  <span className="text-[20px] font-bold text-[#0F172A]">
                    {doctor.fee}
                  </span>
                </div>

                <div className="mt-3 rounded-[12px] bg-[#F1F5FC] p-3 text-[11.5px] text-[#475569] leading-relaxed">
                  Doctor connects within about 60 seconds of payment. Cancellation and refunds
                  follow our policy.
                </div>

                <label className="mt-3 flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={agreedTerms}
                    onChange={(e) => setAgreedTerms(e.target.checked)}
                    className="sr-only"
                  />
                  <span
                    className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      agreedTerms
                        ? 'bg-[#3CA9F5] text-white'
                        : 'border border-slate-300 bg-white'
                    }`}
                  >
                    {agreedTerms && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <span className="text-[12px] text-[#334155] leading-snug">
                    I agree to the Terms and Refund &amp; Cancellation Policy.
                  </span>
                </label>

                <button
                  type="button"
                  disabled={!agreedTerms}
                  onClick={() => setStep('connecting')}
                  className="mt-3 w-full py-2.5 px-5 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[13px] font-semibold shadow-[0_6px_16px_rgba(14,133,242,0.3)] hover:brightness-105 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
                >
                  <span>Pay {doctor.fee} securely</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="mt-2.5 text-[11px] text-[#64748B] leading-relaxed">
                  Payments are processed by Razorpay. You&apos;ll see their secure payment window
                  next.
                </p>

                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-[#0B7CE6] hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Go back</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SCREEN 1: LOADING OVERLAY ==================== */}
      {step === 'connecting' && (
        <div className="relative w-full max-w-[760px] bg-white rounded-[20px] shadow-2xl overflow-hidden max-h-[94vh] flex flex-col">
          {/* Blue Wave Header */}
          <div className="relative bg-[linear-gradient(90deg,#0061CD_0%,#47B8F7_100%)] px-5 sm:px-7 pt-5 pb-10 text-white shrink-0 overflow-hidden">
            <img
              src="/profile-assets/Decorative Circle.png"
              alt=""
              className="absolute right-6 -top-8 w-[140px] h-auto pointer-events-none select-none opacity-75"
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 shrink-0">
                  <Video className="w-5 h-5 text-white fill-white" />
                </div>
                <div>
                  <h2 className="text-[18px] sm:text-[21px] font-bold text-white leading-tight">
                    Start Video Consultation
                  </h2>
                  <p className="text-[12px] sm:text-[13px] text-white/90 mt-1">
                    {doctor.name} &bull; {doctor.specialty}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close consultation"
                className="w-9 h-9 rounded-full bg-white text-[#0F172A] flex items-center justify-center shadow-sm hover:bg-slate-100 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom White Wave */}
            <svg
              viewBox="0 0 1440 90"
              className="absolute bottom-0 left-0 w-full h-5 sm:h-6 pointer-events-none"
              preserveAspectRatio="none"
            >
              <path
                d="M0,24 C360,88 1080,0 1440,56 L1440,90 L0,90 Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-8 overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
              {/* Left: Doctor Concentric Avatar */}
              <div className="md:col-span-5 flex flex-col items-center text-center md:border-r md:border-slate-100 md:pr-6">
                <div className="relative w-[150px] h-[150px] sm:w-[170px] sm:h-[170px] rounded-full bg-[#F1F5FD] flex items-center justify-center">
                  <div className="w-[116px] h-[116px] sm:w-[130px] sm:h-[130px] rounded-full bg-[#E3ECFA] flex items-center justify-center">
                    <img
                      src={doctor.img}
                      alt={doctor.name}
                      className="w-[84px] h-[84px] sm:w-[96px] sm:h-[96px] rounded-full object-cover object-top border-2 border-white shadow-sm"
                    />
                  </div>
                  <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 w-8 h-8 rounded-full bg-[#15803D] border-2 border-white flex items-center justify-center text-white shadow">
                    <Video className="w-4 h-4 fill-white" />
                  </div>
                </div>

                <h3 className="text-[17px] font-bold text-[#0F172A] mt-4">
                  {doctor.name}
                </h3>
                <p className="text-[12.5px] text-[#64748B] mt-1">
                  {doctor.qual} &bull; {doctor.exp}
                </p>
              </div>

              {/* Right: Connecting Status */}
              <div className="md:col-span-7">
                <h3 className="text-[18px] sm:text-[20px] font-bold text-[#0F172A] leading-snug">
                  Connecting you with {doctor.name}...
                </h3>
                <p className="text-[13px] text-[#64748B] mt-1.5 leading-relaxed">
                  Please keep your camera and microphone enabled. The doctor is entering the room
                  now.
                </p>

                {/* 3-Step Indicator */}
                <div className="mt-5 flex items-center justify-between">
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="w-9 h-9 rounded-full bg-[#15803D] text-white flex items-center justify-center shadow-sm">
                      <Check className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span className="text-[12px] font-semibold text-[#15803D]">Camera</span>
                  </div>

                  <div className="h-[2px] flex-1 mx-2 bg-[#15803D] -mt-5" />

                  <div className="flex flex-col items-center gap-1.5">
                    <div className="w-9 h-9 rounded-full bg-[#15803D] text-white flex items-center justify-center shadow-sm">
                      <Check className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span className="text-[12px] font-semibold text-[#15803D]">Microphone</span>
                  </div>

                  <div
                    className={`h-[2px] flex-1 mx-2 -mt-5 transition-colors duration-500 ${
                      doctorJoined ? 'bg-[#15803D]' : 'bg-slate-200'
                    }`}
                  />

                  <div className="flex flex-col items-center gap-1.5">
                    <div
                      className={`w-9 h-9 rounded-full text-white flex items-center justify-center shadow-sm transition-colors duration-500 ${
                        doctorJoined ? 'bg-[#15803D]' : 'bg-[#0B7CE6]'
                      }`}
                    >
                      {doctorJoined ? (
                        <Check className="w-4 h-4 stroke-[2.5]" />
                      ) : (
                        <span className="w-3 h-3 rounded-full border-2 border-white" />
                      )}
                    </div>
                    <span
                      className={`text-[12px] font-semibold transition-colors ${
                        doctorJoined ? 'text-[#15803D]' : 'text-[#0B7CE6]'
                      }`}
                    >
                      Doctor
                    </span>
                  </div>
                </div>

                {/* Animated Progress Bar */}
                <div className="mt-5 h-2 rounded-full bg-[#EFF4FA] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0B7CE6] to-[#34A4F6] transition-all duration-700"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Info Pill */}
                <div className="mt-4 px-4 py-2.5 rounded-full bg-[#F8FAFD] border border-[#DCE6F2] flex items-center gap-2.5 text-[12px] sm:text-[12.5px] text-[#334155]">
                  <Info className="w-4 h-4 text-[#0B7CE6] shrink-0" />
                  <span>Keep this window open while we connect you.</span>
                </div>

                {/* Bottom Row */}
                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="text-[13px] font-bold text-[#0F172A]">
                    Est. wait: ~15 sec
                  </span>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2 rounded-full border border-slate-200 bg-white text-[#0B7CE6] text-[13px] font-semibold hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SCREEN 2: LIVE MEETING FULL-SCREEN ==================== */}
      {step === 'meeting' && (
        <div className="relative w-full h-full bg-[#F6FAFE] overflow-hidden flex flex-col">
          {/* Top Header */}
          <div className="px-4 sm:px-6 py-3 sm:py-3.5 bg-[#F6FAFE] flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div>
              <h2 className="text-[15px] sm:text-[18px] font-bold text-[#0F172A] leading-tight">
                Consultation with {doctor.name}
              </h2>
              <p className="text-[12px] text-[#64748B] mt-0.5">{doctor.specialty}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#1E242C] text-white text-[11.5px] sm:text-[12px] font-semibold inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                <span>Connected</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-[#1E242C] text-white text-[11.5px] sm:text-[12px] font-semibold tabular-nums">
                {formatTimer(elapsedSeconds)}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#1E242C] text-white text-[11.5px] sm:text-[12px] font-bold">
                HD
              </span>
              <button
                type="button"
                onClick={handleInvite}
                className="px-3.5 py-1 rounded-full bg-[#1E242C] hover:bg-slate-800 text-white text-[11.5px] sm:text-[12px] font-semibold transition-colors"
              >
                {inviteCopied ? 'Link copied' : 'Invite'}
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 min-h-0 px-3 sm:px-6 pb-4 sm:pb-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch overflow-y-auto lg:overflow-hidden">
            {/* Left Video Stage + Control Dock */}
            <div
              className={`${
                showChatMobile ? 'lg:col-span-8' : 'lg:col-span-12'
              } flex flex-col gap-3.5 min-w-0`}
            >
              {/* Video Stage */}
              <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] rounded-[16px] overflow-hidden bg-[linear-gradient(135deg,#0061CD_0%,#3CA9F5_100%)] shadow-inner flex items-center justify-center">
                {/* Decorative Circles */}
                <div className="absolute -left-10 -top-10 w-44 h-44 rounded-full bg-white/10 pointer-events-none" />
                <div className="absolute -right-8 -bottom-10 w-48 h-48 rounded-full bg-white/10 pointer-events-none" />

                {/* Top-Left LIVE HD Pill */}
                <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#1E242C]/85 text-white text-[11px] font-bold inline-flex items-center gap-1.5 z-10">
                  <span className="w-2 h-2 rounded-full bg-white" />
                  <span>LIVE HD</span>
                </div>

                {/* Center Stylized Doctor Silhouette */}
                <div className="relative flex flex-col items-center justify-center pointer-events-none select-none">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-white/25 flex items-center justify-center">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-b from-[#6FA8FF] to-[#3B76F6] shadow-lg" />
                  </div>
                  <div className="w-32 sm:w-36 h-16 sm:h-20 rounded-full bg-gradient-to-b from-[#6FA8FF] to-[#3B76F6] -mt-3 shadow-lg opacity-95" />
                </div>

                {/* Bottom-Left Doctor Info Overlay */}
                <div className="absolute bottom-3.5 left-3.5 right-32 sm:right-auto max-w-[330px] bg-[#1A222D]/88 backdrop-blur-md text-white rounded-[12px] px-3.5 py-2.5 flex items-center gap-3 z-10">
                  <div className="w-10 h-10 rounded-full bg-[#0B7CE6] text-white font-bold text-[13px] flex items-center justify-center shrink-0">
                    {getInitials(doctor.name)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[13px] font-bold text-white truncate">
                        {doctor.name}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#15803D] text-white text-[10px] font-semibold">
                        &#10003; Verified
                      </span>
                    </div>
                    <p className="text-[11px] text-white/80 truncate mt-0.5">
                      {doctor.qual} &bull; {doctor.exp} experience
                    </p>
                    <p className="text-[11px] text-[#F59E0B] font-semibold mt-0.5">
                      &#9733; {doctor.rating} ({doctor.reviews} reviews)
                    </p>
                    <p className="text-[11px] text-white/85 mt-0.5">
                      Consultation fee: {doctor.fee}
                    </p>
                  </div>
                </div>

                {/* Bottom-Right Self View (You) */}
                <div className="absolute bottom-3.5 right-3.5 w-[96px] sm:w-[126px] h-[72px] sm:h-[84px] rounded-[12px] bg-[#1E242C]/90 border border-white/15 flex items-center justify-center shadow-lg z-10">
                  {isCameraOn ? (
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0B7CE6] text-white text-[12px] font-bold flex items-center justify-center">
                      {patientInitials}
                    </div>
                  ) : (
                    <VideoOff className="w-5 h-5 text-white/60" />
                  )}
                  <span className="absolute bottom-1.5 left-2 text-[10px] font-semibold text-white/90">
                    You
                  </span>
                </div>
              </div>

              {/* Bottom Control Dock */}
              <div className="mx-auto w-full max-w-[540px] bg-[#23272F] rounded-full px-3 sm:px-6 py-2 flex items-center justify-between gap-2 shadow-xl">
                <div className="flex items-center gap-1 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => setIsMicOn((v) => !v)}
                    className="flex flex-col items-center justify-center px-2 py-1 rounded-xl text-white/90 hover:bg-white/10 transition-colors"
                  >
                    {isMicOn ? (
                      <Mic className="w-4 h-4 text-white" />
                    ) : (
                      <MicOff className="w-4 h-4 text-rose-400" />
                    )}
                    <span className="text-[10px] mt-0.5">Mic</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsCameraOn((v) => !v)}
                    className="flex flex-col items-center justify-center px-2 py-1 rounded-xl text-white/90 hover:bg-white/10 transition-colors"
                  >
                    {isCameraOn ? (
                      <Video className="w-4 h-4 text-white" />
                    ) : (
                      <VideoOff className="w-4 h-4 text-rose-400" />
                    )}
                    <span className="text-[10px] mt-0.5">Camera</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex flex-col items-center justify-center px-2 py-1 rounded-xl text-white/90 hover:bg-white/10 transition-colors"
                  >
                    <ArrowUp className="w-4 h-4 text-white" />
                    <span className="text-[10px] mt-0.5 whitespace-nowrap">Share report</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowChatMobile((v) => !v)}
                    className="flex flex-col items-center justify-center px-2 py-1 rounded-xl text-white/90 hover:bg-white/10 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-white" />
                    <span className="text-[10px] mt-0.5">Chat</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('summary')}
                  className="px-3.5 sm:px-5 py-2 rounded-full bg-[#C81E1E] hover:bg-[#B91C1C] text-white text-[12px] sm:text-[12.5px] font-semibold inline-flex items-center gap-1.5 shadow-md shrink-0 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>End consultation</span>
                </button>
              </div>
            </div>

            {/* Right: Consultation Chat Panel */}
            {showChatMobile && (
              <div className="lg:col-span-4 bg-white rounded-[16px] border border-[#DCE6F2] shadow-sm flex flex-col overflow-hidden min-h-[320px] lg:min-h-0">
                <div className="px-4 py-3.5 border-b border-slate-100 shrink-0">
                  <h3 className="text-[15px] font-bold text-[#0F172A]">
                    Consultation chat
                  </h3>
                  <p className="text-[11.5px] text-[#64748B]">
                    Shared only with your doctor
                  </p>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {messages.map((msg) => {
                    if (msg.type === 'file') {
                      return (
                        <div
                          key={msg.id}
                          className="ml-auto max-w-[88%] bg-[#2C313A] text-white rounded-[12px] px-3.5 py-2.5 flex items-center gap-2.5 shadow-sm"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#2489EB] flex items-center justify-center shrink-0">
                            <FileText className="w-4 h-4 text-white" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[12px] font-semibold truncate">
                              {msg.fileName}
                            </p>
                            <p className="text-[10.5px] text-white/75 truncate">
                              {msg.fileMeta}
                            </p>
                          </div>
                        </div>
                      );
                    }

                    if (msg.sender === 'doctor') {
                      return (
                        <div
                          key={msg.id}
                          className="max-w-[86%] bg-[#2C313A] text-white text-[12px] px-3.5 py-2.5 rounded-[12px] leading-relaxed"
                        >
                          {msg.text}
                        </div>
                      );
                    }

                    return (
                      <div
                        key={msg.id}
                        className="ml-auto max-w-[82%] bg-[#2489EB] text-white text-[12px] px-3.5 py-2.5 rounded-[12px] leading-relaxed shadow-sm"
                      >
                        {msg.text}
                      </div>
                    );
                  })}
                </div>

                <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-100 shrink-0">
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileAttach}
                    className="hidden"
                  />
                  <div className="bg-[#1E242C] rounded-full pl-4 pr-1.5 py-1.5 flex items-center gap-2">
                    <input
                      type="text"
                      value={inputMsg}
                      onChange={(e) => setInputMsg(e.target.value)}
                      placeholder="Type a message..."
                      className="flex-1 bg-transparent text-white placeholder:text-slate-400 text-[12.5px] focus:outline-none min-w-0"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      aria-label="Attach file"
                      className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[11px] text-[#64748B] mt-1.5 px-1">
                    Attach a prescription or report from your files
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== SCREEN 3: CONSULTATION SUMMARY ==================== */}
      {step === 'summary' && (
        <div className="relative w-full max-w-[780px] bg-white rounded-[20px] shadow-2xl overflow-hidden max-h-[94vh] flex flex-col">
          {/* Blue Wave Header */}
          <div className="relative bg-[linear-gradient(90deg,#0061CD_0%,#47B8F7_100%)] px-5 sm:px-7 pt-5 pb-10 text-white shrink-0 overflow-hidden">
            <img
              src="/profile-assets/Decorative Circle.png"
              alt=""
              className="absolute right-6 -top-8 w-[140px] h-auto pointer-events-none select-none opacity-75"
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 shrink-0">
                  <Video className="w-5 h-5 text-white fill-white" />
                </div>
                <div>
                  <h2 className="text-[18px] sm:text-[21px] font-bold text-white leading-tight">
                    Consultation Summary
                  </h2>
                  <p className="text-[12px] sm:text-[13px] text-white/90 mt-1">
                    {doctor.name} &bull; {doctor.specialty}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close summary"
                className="w-9 h-9 rounded-full bg-white text-[#0F172A] flex items-center justify-center shadow-sm hover:bg-slate-100 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom White Wave */}
            <svg
              viewBox="0 0 1440 90"
              className="absolute bottom-0 left-0 w-full h-5 sm:h-6 pointer-events-none"
              preserveAspectRatio="none"
            >
              <path
                d="M0,24 C360,88 1080,0 1440,56 L1440,90 L0,90 Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>

          {/* Summary Body */}
          <div className="p-5 sm:p-8 overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
              {/* Left Column: Completion Status & Actions */}
              <div className="md:col-span-5">
                <div className="w-14 h-14 rounded-full bg-[#E8F7EE] flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-[#15803D] text-white flex items-center justify-center shadow-sm">
                    <Check className="w-5 h-5 stroke-[2.5]" />
                  </div>
                </div>

                <h3 className="text-[20px] font-bold text-[#0F172A] mt-4 leading-snug">
                  Consultation completed
                </h3>
                <p className="text-[13px] text-[#64748B] mt-1.5 leading-relaxed">
                  Your certified digital prescription is ready to download.
                </p>

                <div className="mt-5 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-[#0B7CE6] to-[#34A4F6] text-white text-[13px] font-semibold shadow-[0_4px_14px_rgba(14,133,242,0.28)] hover:brightness-105 transition-all inline-flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Prescription (PDF)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="w-full py-2.5 px-4 rounded-full border border-[#0F172A] bg-white text-[#0F172A] text-[13px] font-semibold hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Receipt (PDF)</span>
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2 rounded-full border border-slate-200 bg-white text-[#0F172A] text-[13px] font-semibold hover:bg-slate-50 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>

              {/* Right Column: Digital Prescription Card */}
              <div className="md:col-span-7 bg-[#F8FAFD] rounded-[16px] border border-[#DCE6F2] p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-[16px] font-bold text-[#0F172A] leading-snug">
                      {doctor.name}
                    </h4>
                    <p className="text-[12px] text-[#64748B] mt-0.5">{doctor.specialty}</p>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-white border border-[#86EFAC] text-[#15803D] text-[11px] font-bold tracking-wide shrink-0">
                    &#10003; VERIFIED RX
                  </span>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#64748B]">
                  <p>
                    Patient:{' '}
                    <span className="font-bold text-[#0F172A]">{patientFullName}</span>
                  </p>
                  <p>
                    Date: <span className="font-bold text-[#0F172A]">22 Dec 2026</span>
                  </p>
                </div>

                <h5 className="text-[14px] font-bold text-[#0F172A] mt-4 mb-3">
                  Advised medications
                </h5>

                <div className="space-y-3">
                  {[
                    {
                      num: '1',
                      name: 'Paracetamol 650 mg',
                      dosage: '1 tablet after meals, only when needed (SOS)',
                    },
                    {
                      num: '2',
                      name: 'Levocetirizine 5 mg',
                      dosage: '1 tablet before sleep for 3 days',
                    },
                    {
                      num: '3',
                      name: 'Steam inhalation',
                      dosage: 'Plenty of warm fluids through the day',
                    },
                  ].map((med) => (
                    <div key={med.num} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-[6px] bg-[#3CA9F5] text-white text-[12px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {med.num}
                      </span>
                      <div>
                        <p className="text-[13.5px] font-bold text-[#0F172A] leading-snug">
                          {med.name}
                        </p>
                        <p className="text-[12px] text-[#64748B] mt-0.5">{med.dosage}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-4 pt-3 border-t border-slate-200/80 text-[11.5px] text-[#64748B]">
                  Issued by {doctor.name}, 22 Dec 2026. Keep this for your records.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
