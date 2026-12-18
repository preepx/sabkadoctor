import React from 'react';
import { 
  ArrowUpRight, 
  CheckCircle2, 
  Video, 
  CalendarCheck, 
  ShieldCheck, 
  Clock, 
  FileText, 
  Sparkles,
  Users,
  Award
} from 'lucide-react';

export default function AboutSection({ onOpenVideoConsult, onBookAppointment }) {
  const platformBenefits = [
    {
      title: 'Live 1-on-1 Video Consultation',
      desc: 'Connect with senior specialist doctors face-to-face in under 60 seconds from your home.'
    },
    {
      title: 'Zero Hospital Waiting Lines',
      desc: 'Pre-book your confirmed OPD slot and walk straight into the doctor’s chamber.'
    },
    {
      title: '100% Verified Specialists',
      desc: 'Over 150+ NMC-certified doctors across 25+ medical and surgical departments.'
    },
    {
      title: 'Valid Digital Prescriptions',
      desc: 'Get instant doctor-signed prescriptions legally accepted at all pharmacies & labs.'
    },
    {
      title: 'Free 7-Day Follow-Up Support',
      desc: 'Ask follow-up questions to your doctor via free chat for 7 days post-consultation.'
    },
    {
      title: 'Safe, Private & Confidential',
      desc: 'End-to-end encrypted video calls and medical records adhering to HIPAA standards.'
    },
  ];

  return (
    <section id="about" className="pt-14 pb-10 lg:pt-20 lg:pb-12 bg-white relative overflow-hidden font-sans">
      {/* Background Decorative Vector */}
      <img
        src="/assets/img/about-2-vector.svg"
        alt=""
        className="absolute top-1/2 right-4 -translate-y-1/2 w-64 h-64 opacity-20 pointer-events-none"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Overlapping Doctor Images with Platform Live Stats Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Primary Large Image */}
              <div className="relative z-10 w-[84%] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="/assets/img/about-2-img-1.jpg"
                  alt="Doctor Video Consultation"
                  className="w-full h-[380px] sm:h-[460px] object-cover hover:scale-105 transition-transform duration-700"
                />
                
                {/* Platform Live Stats Card Overlaid */}
                <div className="absolute bottom-6 left-6 right-6 bg-[#041C33]/95 backdrop-blur-md text-white p-4 sm:p-5 rounded-2xl border border-white/10 shadow-xl">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                        Online & In-Clinic Platform
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-300 font-medium">Pan-India Access</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <div className="text-xl sm:text-2xl font-extrabold text-[#14BEF0]">50K+</div>
                      <div className="text-[10px] sm:text-xs text-slate-300 font-medium">Happy Patients</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-extrabold text-[#DBE9A1]">150+</div>
                      <div className="text-[10px] sm:text-xs text-slate-300 font-medium">Top Doctors</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-extrabold text-white">4.9 ★</div>
                      <div className="text-[10px] sm:text-xs text-slate-300 font-medium">Avg Rating</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Overlapping Image (Video Call Preview) */}
              <div className="absolute -bottom-8 -right-2 sm:-right-4 w-[54%] z-20 rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900">
                <img
                  src="/assets/img/about-2-img-2.jpg"
                  alt="Doctor In Clinic Examination"
                  className="w-full h-[210px] sm:h-[260px] object-cover hover:scale-105 transition-transform duration-700 opacity-90"
                />
                <div className="absolute top-3 left-3 bg-[#14BEF0] text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1 shadow-md">
                  <Video className="w-3 h-3" />
                  <span>Instant 60s Video Call</span>
                </div>
              </div>

              {/* Ambient blur */}
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-sky-100 rounded-full -z-10 blur-2xl opacity-70" />
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="inline-flex items-center gap-2 bg-sky-50 border border-sky-100 px-3.5 py-1 rounded-full text-xs font-bold text-[#14BEF0]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ABOUT OUR HEALTHCARE PLATFORM</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#1B2559] leading-tight">
              India’s Smarter Way to See a Doctor — Online & In-Clinic
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Sabka Doctor is an all-in-one digital healthcare platform designed to solve the hassle of hospital queues and sudden medical doubts. Patients can directly book <strong>confirmed in-clinic OPD appointments</strong> to save hours of waiting, or start an <strong>instant face-to-face video consultation</strong> with verified doctors from anywhere within 60 seconds.
            </p>

            {/* 6 Key Platform Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {platformBenefits.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#14BEF0] hover:bg-sky-50/50 transition-all group">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-[#14BEF0] flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <h4 className="font-bold text-xs sm:text-sm text-slate-800">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-500 pl-6 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* CTAs: In-Clinic Booking & Video Call */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <a
                href="#appointment"
                className="inline-flex items-center gap-2 bg-[#14BEF0] hover:bg-[#00a8dc] text-white px-6 py-3.5 rounded-md text-xs sm:text-sm font-bold tracking-wide uppercase transition-all shadow-md group"
              >
                <span>BOOK CLINIC APPOINTMENT</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#video-consult"
                className="inline-flex items-center gap-2 bg-[#1B2559] hover:bg-slate-900 text-white px-6 py-3.5 rounded-md text-xs sm:text-sm font-bold tracking-wide uppercase transition-all shadow-md group"
              >
                <Video className="w-4 h-4 text-[#14BEF0]" />
                <span>START VIDEO CONSULT NOW</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
