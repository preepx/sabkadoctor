import React from 'react';
import { 
  ArrowUpRight, 
  Star, 
  MapPin, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Sparkles,
  Users,
  Building2,
  Stethoscope
} from 'lucide-react';
import { doctorsList } from '../data/doctorsData';

export default function TeamSection({ onSelectDoctor, onViewAllDoctors }) {
  // Prominently feature the top 3 doctors
  const doctors = doctorsList.slice(0, 3);

  const trustStats = [
    {
      label: 'Verified Doctors',
      value: '999+',
      desc: 'Across 15+ Clinical Specialties',
      icon: Stethoscope,
      color: 'text-[#0D6DFD] bg-blue-50',
    },
    {
      label: 'Instant Confirmation',
      value: '< 15 Mins',
      desc: 'Guaranteed SMS Token Pass',
      icon: Clock,
      color: 'text-emerald-600 bg-emerald-50',
    },
    {
      label: 'Metro Clinic Hubs',
      value: '8+ Branches',
      desc: 'Delhi, Mumbai, Bengaluru & more',
      icon: Building2,
      color: 'text-purple-600 bg-purple-50',
    },
    {
      label: 'Patient Satisfaction',
      value: '4.95 / 5',
      desc: '50,000+ Verified Patient Visits',
      icon: Star,
      color: 'text-amber-500 bg-amber-50',
    },
  ];

  return (
    <section id="team" className="py-20 lg:py-28 bg-[#F8FAFC] relative overflow-hidden">
      {/* Decorative Vectors */}
      <img
        src="/assets/img/team-vector.svg"
        alt=""
        className="absolute top-12 left-6 w-28 h-28 opacity-15 pointer-events-none"
      />
      <img
        src="/assets/img/team-vector-2.svg"
        alt=""
        className="absolute bottom-10 right-8 w-32 h-32 opacity-15 pointer-events-none"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0D6DFD]" />
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#0D6DFD]">
              VERIFIED DOCTOR BOOKING PLATFORM
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#041C33] leading-tight">
            The Heart Behind Our Care: Book Top Specialists
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-3">
            Select your doctor, view live real-time slots, and book your confirmed clinical token in under 60 seconds with zero queue waiting.
          </p>
        </div>

        {/* 4 Trust Highlights Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-14">
          {trustStats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div 
                key={idx}
                className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/90 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-[#041C33] leading-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-0.5">{stat.label}</div>
                  <div className="text-[11px] text-slate-400 hidden sm:block">{stat.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3 Prominent Featured Doctor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doc) => {
            // Take 3 sample slots to display right on card
            const sampleSlots = [
              doc.slots.morning[1] || '09:30 AM',
              doc.slots.morning[2] || '11:00 AM',
              doc.slots.afternoon[1] || '02:15 PM',
              doc.slots.evening[0] || '05:30 PM',
            ];

            return (
              <div
                key={doc.id}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-2 relative"
              >
                <div>
                  {/* Top Doctor Image Banner */}
                  <div className="relative overflow-hidden bg-gradient-to-b from-slate-100 to-slate-200 aspect-[4/3.8]">
                    <img
                      src={doc.img}
                      alt={doc.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041C33]/90 via-transparent to-black/30 pointer-events-none" />

                    {/* Live Availability Badge */}
                    <div className="absolute top-4 left-4 bg-emerald-600/90 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-white inline-block animate-ping" />
                      <span>Slots Available Today</span>
                    </div>

                    {/* Star Rating Badge */}
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-lg flex items-center gap-1 text-xs font-extrabold text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{doc.rating}</span>
                      <span className="text-slate-400 font-medium">({doc.reviewsCount})</span>
                    </div>

                    {/* Bottom Experience Pill on Image */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                      <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-xl font-bold border border-white/20">
                        {doc.experience}
                      </span>
                      <span className="flex items-center gap-1 text-[#DBE9A1] font-bold text-xs">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <span>Verified Specialist</span>
                      </span>
                    </div>
                  </div>

                  {/* Doctor Info Details */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-2xl font-extrabold text-[#041C33] group-hover:text-[#0D6DFD] transition-colors leading-snug">
                        {doc.name}
                      </h3>
                      <p className="text-sm font-bold text-[#0D6DFD] mt-0.5">
                        {doc.specialtyName}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        {doc.qualification}
                      </p>
                    </div>

                    {/* Clinic Location */}
                    <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-2xl border border-slate-100 text-xs text-slate-700">
                      <MapPin className="w-4 h-4 text-[#0D6DFD] flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-900 block truncate">{doc.clinicName}</span>
                        <span className="text-[11px] text-slate-400">{doc.city} Clinic Hub</span>
                      </div>
                    </div>

                    {/* Live Time Slots Quick Chips */}
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                        <span className="flex items-center gap-1 text-[#041C33]">
                          <Clock className="w-3.5 h-3.5 text-[#0D6DFD]" />
                          <span>Today's Live Slots:</span>
                        </span>
                        <span className="text-emerald-600 font-semibold">Available</span>
                      </div>

                      <div className="grid grid-cols-4 gap-2">
                        {sampleSlots.map((slot, sIdx) => (
                          <button
                            key={sIdx}
                            type="button"
                            onClick={() => onSelectDoctor && onSelectDoctor(doc.id)}
                            className="px-2 py-1.5 rounded-lg text-center text-xs font-bold bg-blue-50/70 hover:bg-[#0D6DFD] text-[#0D6DFD] hover:text-white border border-blue-200 hover:border-[#0D6DFD] transition-all"
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Bottom: Fee and Instant Book Action Button */}
                <div className="p-6 pt-0">
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold block">Consultation Fee</span>
                      <span className="text-2xl font-extrabold text-[#041C33]">{doc.fee}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectDoctor && onSelectDoctor(doc.id)}
                      className="inline-flex items-center gap-2 bg-[#0D6DFD] hover:bg-[#041C33] text-white px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md group-hover:shadow-xl group-hover:scale-105"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book Slot</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner: View All 100+ Doctors & Live Slots */}
        <div className="mt-14 bg-gradient-to-r from-[#041C33] via-[#0C1B33] to-[#041C33] text-white rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#0D6DFD] text-white flex items-center justify-center flex-shrink-0 shadow-lg">
              <Users className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                Looking for a specialist in another department or city?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Explore our full clinical directory with 100+ doctors across Cardiology, Neurology, Orthopedics, Pediatrics, Gynecology & Dental care.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onViewAllDoctors}
            className="relative z-10 inline-flex items-center gap-2 bg-[#DBE9A1] hover:bg-white text-[#041C33] px-8 py-4 rounded-2xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-xl hover:scale-105 flex-shrink-0"
          >
            <span>VIEW ALL DOCTORS & SLOTS</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
