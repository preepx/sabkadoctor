import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function VideoCallSection({ onOpenVideoConsult }) {
  return (
    <section className="relative py-20 lg:py-28 bg-[#041C33] overflow-hidden text-white">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: `url('/assets/img/video-call-bg.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#041C33] via-[#041C33]/90 to-transparent" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-2xl space-y-6">
          
          <div className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#DBE9A1]" />
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#DBE9A1]">
              YOUR HEALTH, YOUR CONVENIENCE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Online Doctor Consultation — Trusted Care from Anywhere
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Connect with board-certified physicians from the comfort of your home. Get instant prescriptions, professional advice, and follow-up support 24/7.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenVideoConsult}
              className="inline-flex items-center gap-2 bg-[#14BEF0] hover:bg-white hover:text-[#041C33] text-white px-7 py-4 rounded text-sm font-bold tracking-wider uppercase transition-all duration-300 shadow-xl group"
            >
              <span>START VIDEO CONSULT</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
