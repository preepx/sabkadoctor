import React, { useState } from 'react';
import { ArrowUpRight, Search, MapPin, Stethoscope, Calendar as CalendarIcon } from 'lucide-react';
import { locations, healthSpecialties } from '../data/doctorsData';

export default function HeroBanner({ onQuickSearch }) {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const formatDateForInput = (d) => d.toISOString().split('T')[0];

  const [specialty, setSpecialty] = useState('all');
  const [location, setLocation] = useState('all');
  const [date, setDate] = useState(formatDateForInput(tomorrow));

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onQuickSearch) {
      onQuickSearch({ specialty, location, date });
    } else {
      const el = document.getElementById('appointment');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-[#041C33] text-white overflow-hidden min-h-[680px] lg:min-h-[760px] flex flex-col justify-center">
      {/* Background image overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none opacity-10"
        style={{ backgroundImage: `url('/assets/img/banner-2-bg.jpg')` }}
      />

      {/* Decorative Vector Badges / Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        <img 
          src="/assets/img/banner-2-vector-1.svg" 
          alt="" 
          className="absolute top-12 left-[15%] w-14 h-14 opacity-20 animate-float-slow"
        />
        <img 
          src="/assets/img/banner-2-vector-2.svg" 
          alt="" 
          className="absolute top-28 left-[38%] w-10 h-10 opacity-25 animate-float-reverse"
        />
        <img 
          src="/assets/img/banner-2-vector-3.svg" 
          alt="" 
          className="absolute bottom-32 left-[30%] w-12 h-12 opacity-20 animate-float-slow"
        />
        <img 
          src="/assets/img/banner-2-vector-4.svg" 
          alt="" 
          className="absolute bottom-20 left-[8%] w-16 h-16 opacity-15"
        />
        <img 
          src="/assets/img/banner-2-vector-5.svg" 
          alt="" 
          className="absolute top-10 right-10 w-24 h-24 opacity-20"
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 w-full pt-12 pb-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Banner Left: Text */}
          <div className="lg:col-span-6 xl:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#DBE9A1]" />
              <span className="text-[#DBE9A1] font-bold text-xs sm:text-sm tracking-widest uppercase">
                HEALTHCARE AT YOUR DOORSTEP
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-extrabold text-white leading-tight sm:leading-[1.15] tracking-tight">
              Preserve Your Health And Happiness.
            </h1>

            <p className="text-white/80 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl font-normal">
              Book verified specialist doctors by your specific health condition, preferred clinic branch, and live available date & time slots. Fast, confirmed, and hassle-free.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#appointment"
                className="inline-flex items-center gap-2 bg-[#0D6DFD] hover:bg-[#DBE9A1] text-white hover:text-[#041C33] px-7 py-3.5 rounded text-sm font-bold tracking-wider uppercase transition-all duration-300 shadow-xl group"
              >
                <span>BOOK APPOINTMENT NOW</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/30 hover:border-white px-7 py-3.5 rounded text-sm font-bold tracking-wider uppercase transition-all duration-300"
              >
                <span>OUR SPECIALTIES</span>
              </a>
            </div>
          </div>

          {/* Banner Right: Doctor Images & Graphic */}
          <div className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-lg lg:max-w-none flex items-end justify-center lg:justify-end">
              
              {/* Doctor 1 (Female Doctor with stethoscope) */}
              <div className="relative z-10 w-[55%] sm:w-[50%] max-w-[320px] transform hover:scale-105 transition-transform duration-500">
                <img 
                  src="/assets/img/banner-2-img-1.png" 
                  alt="Doctor" 
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </div>

              {/* Doctor 2 (Male Doctor with tablet) */}
              <div className="relative z-20 w-[58%] sm:w-[54%] max-w-[340px] -ml-16 sm:-ml-24 transform hover:scale-105 transition-transform duration-500">
                <img 
                  src="/assets/img/banner-2-img-2.png" 
                  alt="Doctor Specialist" 
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </div>

              {/* Live Availability Badge */}
              <div className="absolute -bottom-4 sm:bottom-6 left-2 sm:left-6 z-30 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 shadow-2xl flex items-center gap-3 border border-slate-100 text-[#041C33]">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-50 flex items-center justify-center font-extrabold text-[#0D6DFD]">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-extrabold text-slate-900 leading-tight">Instant Slot Booking</div>
                  <div className="text-[11px] sm:text-xs text-emerald-600 font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-ping" />
                    Doctors Available Today
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Quick Search Widget Bar */}
        <div className="mt-12 bg-white/95 backdrop-blur-md rounded-3xl p-4 sm:p-6 shadow-2xl border border-white/20 text-slate-800">
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            
            {/* Health Specialty */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Stethoscope className="w-3.5 h-3.5 text-[#0D6DFD]" />
                <span>Health Issue / Specialty</span>
              </label>
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
              >
                {healthSpecialties.map(sp => (
                  <option key={sp.id} value={sp.id}>{sp.name}</option>
                ))}
              </select>
            </div>

            {/* Location / City */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#0D6DFD]" />
                <span>Clinic Location / City</span>
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
              >
                {locations.map(loc => (
                  <option key={loc.id} value={loc.id}>{loc.name}</option>
                ))}
              </select>
            </div>

            {/* Preferred Date */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <CalendarIcon className="w-3.5 h-3.5 text-[#0D6DFD]" />
                <span>Preferred Date</span>
              </label>
              <input
                type="date"
                min={formatDateForInput(today)}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
              />
            </div>

            {/* Find Button */}
            <div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0D6DFD] hover:bg-[#041C33] text-white px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-xl"
              >
                <Search className="w-4 h-4" />
                <span>FIND DOCTORS & SLOTS</span>
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}
