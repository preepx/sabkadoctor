import React from 'react';
import { ArrowUpRight, Phone, Clock, Video, ShieldCheck, CalendarCheck } from 'lucide-react';

export default function CtaCardsSection() {
  const scheduleHours = [
    { day: 'Mon - Fri', time: '08:00 AM - 08:00 PM (OPD Slots)' },
    { day: 'Saturday', time: '08:00 AM - 06:00 PM (Specialists)' },
    { day: 'Sunday', time: '09:00 AM - 02:00 PM (Emergency & OPD)' },
    { day: 'Video Consult', time: '24 Hours / 7 Days Online' },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white relative -mt-8 sm:-mt-12 z-20 font-sans">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Card 1: Instant Video Consult */}
          <div className="relative bg-[#DBE9A1] text-[#041C33] rounded-2xl p-8 overflow-hidden shadow-xl flex flex-col justify-between group">
            <img
              src="/assets/img/cta-2-card-1-vector.svg"
              alt=""
              className="absolute -bottom-6 -right-6 w-36 h-36 opacity-30 pointer-events-none group-hover:scale-110 transition-transform duration-500"
            />
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-[#041C33] text-[#DBE9A1] px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider">
                <Video className="w-3.5 h-3.5" />
                <span>ONLINE DOCTOR VIDEO CALL</span>
              </div>
              
              <h3 className="text-2xl font-extrabold leading-snug">
                Connect With Specialist Doctors Online In 60 Seconds
              </h3>

              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                Skip hospital travel. Consult verified doctors face-to-face via private video calls, get instant digital prescriptions and free 7-day chat follow-up.
              </p>

              <div className="flex items-center gap-3 pt-1">
                <div className="w-11 h-11 rounded-full bg-[#041C33] text-white flex items-center justify-center flex-shrink-0 shadow-md">
                  <Phone className="w-4 h-4 text-[#14BEF0]" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-700">24/7 Medical Hotline</div>
                  <a href="tel:+20866660112" className="text-base font-extrabold text-[#041C33] hover:text-[#0D6DFD] transition-colors">
                    +208-6666-0112
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <a
                href="#video-consult"
                className="inline-flex items-center gap-2 bg-[#041C33] hover:bg-[#0D6DFD] text-white px-6 py-3 rounded text-xs font-bold tracking-wider uppercase transition-all shadow-md group"
              >
                <span>START VIDEO CONSULT</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Card 2: Schedule Hours */}
          <div className="bg-[#041C33] text-white rounded-2xl p-8 shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center justify-center gap-2 mb-6 text-center">
                <Clock className="w-5 h-5 text-[#DBE9A1]" />
                <h3 className="text-xl font-extrabold text-white uppercase tracking-wider">
                  OPD & Slot Timings
                </h3>
              </div>

              <div className="space-y-3.5 divide-y divide-white/10">
                {scheduleHours.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between pt-3 text-xs sm:text-sm">
                    <span className="font-semibold text-slate-300">{item.day}</span>
                    <span className="font-medium text-[#DBE9A1]">{item.time}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-white/60 mt-6 text-center">
                Pre-book your appointment slot online to get confirmed token & skip waiting queues.
              </p>
            </div>

            <div className="pt-6 text-center">
              <a
                href="#appointment"
                className="inline-flex items-center justify-center gap-2 w-full bg-white/10 hover:bg-[#DBE9A1] text-white hover:text-[#041C33] border border-white/20 px-5 py-3 rounded text-xs font-bold tracking-wider uppercase transition-all"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>BOOK IN-CLINIC VISIT</span>
              </a>
            </div>
          </div>

          {/* Card 3: 24/7 Verified Emergency & Ambulance */}
          <div className="relative bg-[#14BEF0] text-white rounded-2xl p-8 overflow-hidden shadow-xl flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-white text-[#041C33] px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-[#14BEF0]" />
                <span>24/7 EMERGENCY & OPD</span>
              </div>

              <h3 className="text-2xl font-extrabold leading-snug text-[#041C33]">
                Need Urgent Medical Care Or Doctor Assistance?
              </h3>

              <p className="text-xs sm:text-sm text-slate-900 leading-relaxed font-medium">
                Our emergency trauma units, on-call physicians, and dedicated ambulance network are operational 24 hours a day, 7 days a week.
              </p>

              <div className="bg-white/90 p-4 rounded-xl text-slate-800 space-y-1 border border-white">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Instant Dispatch</div>
                <div className="text-lg font-black text-rose-600">+208-6666-0112</div>
                <div className="text-[11px] text-slate-600">Ambulance response time ~12 minutes</div>
              </div>
            </div>

            <div className="pt-6">
              <a
                href="tel:+20866660112"
                className="inline-flex items-center gap-2 bg-[#041C33] hover:bg-white text-white hover:text-[#041C33] px-6 py-3 rounded text-xs font-bold tracking-wider uppercase transition-all shadow-md group"
              >
                <span>CALL EMERGENCY NOW</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
