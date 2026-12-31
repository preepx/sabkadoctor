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
    <section id="about" className="py-10 sm:py-12 lg:py-14 bg-white relative overflow-hidden font-sans">
      {/* Background Decorative Vector */}
      <img
        src="/assets/img/about-2-vector.svg"
        alt=""
        className="hidden sm:block absolute top-1/2 right-4 -translate-y-1/2 w-48 lg:w-64 h-48 lg:h-64 opacity-20 pointer-events-none"
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left: Overlapping Doctor Images with Platform Live Stats Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[540px] lg:max-w-none pb-0 sm:pb-6">
              {/* Primary Large Image */}
              <div className="relative z-10 w-full sm:w-[84%] rounded-2xl overflow-hidden shadow-xl border-2 sm:border-4 border-white">
                <img
                  src="/assets/img/about-2-img-1.jpg"
                  alt="Doctor Video Consultation"
                  className="w-full h-[250px] sm:h-[340px] md:h-[380px] lg:h-[400px] xl:h-[430px] object-cover hover:scale-105 transition-transform duration-700"
                />

                {/* Platform Live Stats Card Overlaid */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto sm:w-[78%] bg-[#041C33]/95 backdrop-blur-md text-white p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-white/10 shadow-xl">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[10px] sm:text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                        Online &amp; In-Clinic Platform
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-300 font-medium hidden xs:inline">
                      Pan-India Access
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-center">
                    <div>
                      <div className="text-base sm:text-xl font-extrabold text-[#14BEF0]">50K+</div>
                      <div className="text-[9.5px] sm:text-[11px] text-slate-300 font-medium">
                        Happy Patients
                      </div>
                    </div>
                    <div>
                      <div className="text-base sm:text-xl font-extrabold text-[#DBE9A1]">150+</div>
                      <div className="text-[9.5px] sm:text-[11px] text-slate-300 font-medium">
                        Top Doctors
                      </div>
                    </div>
                    <div>
                      <div className="text-base sm:text-xl font-extrabold text-white">4.9 ★</div>
                      <div className="text-[9.5px] sm:text-[11px] text-slate-300 font-medium">
                        Avg Rating
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Overlapping Image (Stacked on mobile, overlapping cleanly on sm+) */}
              <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-0 sm:right-0 w-full sm:w-[44%] z-20 rounded-2xl overflow-hidden shadow-xl border-2 sm:border-4 border-white bg-slate-900">
                <img
                  src="/assets/img/about-2-img-2.jpg"
                  alt="Doctor In Clinic Examination"
                  className="w-full h-[150px] sm:h-[185px] md:h-[205px] lg:h-[220px] object-cover hover:scale-105 transition-transform duration-700 opacity-90"
                />
                <div className="absolute top-2.5 left-2.5 bg-[#14BEF0] text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1 shadow-md">
                  <Video className="w-3 h-3" />
                  <span>Instant 60s Video Call</span>
                </div>
              </div>

              {/* Ambient blur */}
              <div className="hidden sm:block absolute -top-6 -left-6 w-32 h-32 bg-sky-100 rounded-full -z-10 blur-2xl opacity-70" />
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-1.5 bg-sky-50 border border-sky-100 px-3 py-1 rounded-full text-[10.5px] sm:text-xs font-bold text-[#14BEF0]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ABOUT OUR HEALTHCARE PLATFORM</span>
            </div>

            <h2 className="text-[24px] sm:text-[30px] lg:text-[34px] xl:text-[38px] font-extrabold text-[#1B2559] leading-[1.2]">
              India’s Smarter Way to See a Doctor — Online &amp; In-Clinic
            </h2>

            <p className="text-slate-600 text-[13px] sm:text-[14px] lg:text-[15px] leading-relaxed">
              Sabka Doctor is an all-in-one digital healthcare platform designed to solve the hassle
              of hospital queues and sudden medical doubts. Patients can directly book{' '}
              <strong>confirmed in-clinic OPD appointments</strong> to save hours of waiting, or
              start an <strong>instant face-to-face video consultation</strong> with verified
              doctors from anywhere within 60 seconds.
            </p>

            {/* 6 Key Platform Benefits Grid */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3.5 pt-1">
              {platformBenefits.map((item, idx) => (
                <div
                  key={idx}
                  className="p-2.5 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#14BEF0] hover:bg-sky-50/50 transition-all group"
                >
                  <div className="flex items-start gap-1.5 sm:gap-2 mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#14BEF0] flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <h4 className="font-bold text-[11.5px] sm:text-[13px] text-slate-800 leading-snug">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-[10.5px] sm:text-xs text-slate-500 pl-5 sm:pl-6 leading-snug sm:leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* CTAs: In-Clinic Booking & Video Call */}
            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <a
                href="/book-appointment"
                onClick={(e) => {
                  if (onBookAppointment) {
                    e.preventDefault();
                    onBookAppointment();
                  }
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#14BEF0] hover:bg-[#00a8dc] text-white px-5 py-2.5 sm:py-3 rounded-md text-[11.5px] sm:text-[12.5px] font-bold tracking-wide uppercase transition-all shadow-md group"
              >
                <span>BOOK CLINIC APPOINTMENT</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="/video-consult"
                onClick={(e) => {
                  if (onOpenVideoConsult) {
                    e.preventDefault();
                    onOpenVideoConsult('all');
                  }
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#1B2559] hover:bg-slate-900 text-white px-5 py-2.5 sm:py-3 rounded-md text-[11.5px] sm:text-[12.5px] font-bold tracking-wide uppercase transition-all shadow-md group"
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
