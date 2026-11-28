import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  Phone, 
  CheckCircle2, 
  Calendar, 
  Stethoscope, 
  Activity, 
  Heart, 
  ShieldCheck, 
  Clock, 
  Sparkles,
  Users
} from 'lucide-react';
import { healthSpecialties } from '../data/doctorsData';

export default function AppointmentSection({ onBookAppointment }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    specialty: 'general-physician',
    date: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onBookAppointment) {
      onBookAppointment();
    }
  };

  const checkupPackages = [
    {
      id: 1,
      title: 'Full Body Wellness Checkup',
      tests: '64 Parameters • Complete Blood Count, Liver, Kidney, Lipid, Sugar & Vitamin D',
      originalPrice: '₹2,999',
      price: '₹1,299',
      badge: 'Most Popular',
      icon: Activity,
      color: 'border-blue-500 bg-blue-50/40',
    },
    {
      id: 2,
      title: 'Advanced Heart Care Package',
      tests: 'ECG, 2D Echo, Lipid Profile, Blood Pressure Profiling & Senior Cardiologist Consultation',
      originalPrice: '₹4,500',
      price: '₹2,199',
      badge: 'Cardiac Special',
      icon: Heart,
      color: 'border-red-400 bg-red-50/40',
    },
    {
      id: 3,
      title: 'Women’s Wellness & Hormonal Panel',
      tests: 'Thyroid, Iron Profile, PCOD Screening, Calcium, Vitamin B12 & Gynecologist Review',
      originalPrice: '₹3,500',
      price: '₹1,699',
      badge: 'Women Health',
      icon: Sparkles,
      color: 'border-purple-400 bg-purple-50/40',
    },
    {
      id: 4,
      title: 'Senior Citizen Comprehensive Health',
      tests: 'Bone Density, Joint Screening, Diabetic Profile, Cardiac & Neuro Consultation',
      originalPrice: '₹3,800',
      price: '₹1,799',
      badge: 'Senior Care',
      icon: ShieldCheck,
      color: 'border-amber-400 bg-amber-50/40',
    },
  ];

  const clientLogos = [1, 2, 3, 4, 5, 6];

  return (
    <section id="appointment" className="py-20 lg:py-28 bg-[#F8FAFC] relative overflow-hidden">
      
      {/* Decorative Vector */}
      <img
        src="/assets/img/blogs-2-vector.svg"
        alt=""
        className="absolute top-10 right-10 w-44 h-44 opacity-10 pointer-events-none"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0D6DFD]" />
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#0D6DFD]">
              PREVENTIVE HEALTH & APPOINTMENTS
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#041C33] leading-tight">
            Comprehensive Health Packages & Fast-Track Booking
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-3">
            Choose all-inclusive preventive health screenings or connect with our clinical coordinators for priority doctor appointments.
          </p>
        </div>

        {/* 2-Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
          
          {/* Left Column (7 Cols): Curated Preventive Health Packages */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-extrabold text-[#041C33]">
                Popular Health Checkup Packages
              </h3>
              <span className="text-xs text-slate-500 font-semibold">
                NABL Certified Labs • Free Home Sample Pickup
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {checkupPackages.map((pkg) => {
                const Icon = pkg.icon;
                return (
                  <div
                    key={pkg.id}
                    className={`p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[#0D6DFD] transition-all flex flex-col justify-between group`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#0D6DFD]/10 text-[#0D6DFD]">
                          {pkg.badge}
                        </span>
                        <div className="w-9 h-9 rounded-xl bg-slate-50 group-hover:bg-[#0D6DFD] group-hover:text-white text-slate-700 flex items-center justify-center transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      <h4 className="text-base font-bold text-[#041C33] group-hover:text-[#0D6DFD] transition-colors leading-snug">
                        {pkg.title}
                      </h4>

                      <p className="text-xs text-slate-500 mt-2 leading-relaxed line-clamp-2">
                        {pkg.tests}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-[11px] text-slate-400 line-through block">{pkg.originalPrice}</span>
                        <span className="text-lg font-extrabold text-[#041C33]">{pkg.price}</span>
                      </div>

                      <button
                        type="button"
                        onClick={onBookAppointment}
                        className="inline-flex items-center gap-1.5 bg-[#0D6DFD] hover:bg-[#041C33] text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
                      >
                        <span>Book Slot</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column (5 Cols): Clean Quick Consultation Form + Helpline */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xl space-y-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#0D6DFD] block mb-1">
                INSTANT CONSULTATION
              </span>
              <h3 className="text-2xl font-extrabold text-[#041C33]">
                Need a Doctor's Advice?
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Share your details and jump directly into our live slot selection portal.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Health Specialty
                </label>
                <select
                  value={formData.specialty}
                  onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                >
                  {healthSpecialties.map(sp => (
                    <option key={sp.id} value={sp.id}>{sp.name}</option>
                  ))}
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0D6DFD] hover:bg-[#041C33] text-white py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-xl group"
                >
                  <span>VIEW DOCTORS & BOOK SLOTS</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </form>

            {/* Helpline bar */}
            <div className="pt-4 border-t border-slate-100 flex items-center gap-3.5 text-xs text-slate-600">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0D6DFD] flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="font-semibold text-slate-400 block text-[10px] uppercase">Direct Medical Helpline</span>
                <a href="tel:+1234567890" className="font-extrabold text-[#041C33] text-sm hover:text-[#0D6DFD]">
                  +1 234 567 890 (24/7 Available)
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Client / Partner Insurance Logos */}
        <div className="pt-10 border-t border-slate-200">
          <div className="text-center text-xs font-bold tracking-widest text-slate-400 uppercase mb-8">
            Empanelled With Top Healthcare Insurers & Cashless Mediclaim Partners
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-8 opacity-70 grayscale hover:grayscale-0 transition-all">
            {clientLogos.map((c) => (
              <img
                key={c}
                src="/assets/img/client-logo.svg"
                alt="Partner Organization"
                className="h-8 w-auto object-contain hover:scale-110 transition-transform"
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
