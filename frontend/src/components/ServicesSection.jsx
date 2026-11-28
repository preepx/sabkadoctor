import React from 'react';
import { ArrowUpRight, Activity, Stethoscope, Video, CalendarCheck, ShieldCheck } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      id: 1,
      title: 'Online Video Consultations',
      desc: 'Connect with verified specialists in 60 seconds over private video calls. Digital prescriptions and 7-day free chat follow-up.',
      badge: '24/7 Available',
      badgeColor: 'bg-sky-50 text-[#14BEF0] border-sky-100',
      icon: Video,
      iconBg: 'bg-sky-50 text-[#14BEF0]',
      href: '#video-consult'
    },
    {
      id: 2,
      title: 'Fast-Track In-Clinic OPD',
      desc: 'Book confirmed appointment slots at nearby clinics. Walk in with your digital token and bypass hospital waiting queues.',
      badge: 'Zero Waiting',
      badgeColor: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      icon: CalendarCheck,
      iconBg: 'bg-emerald-50 text-emerald-600',
      href: '#appointment'
    },
    {
      id: 3,
      title: '25+ Medical Specialities',
      desc: 'Consult experienced cardiologists, dermatologists, pediatricians, gynecologists, orthopedics, and general physicians.',
      badge: 'Certified Doctors',
      badgeColor: 'bg-indigo-50 text-indigo-600 border-indigo-100',
      icon: Stethoscope,
      iconBg: 'bg-indigo-50 text-indigo-600',
      href: '#team'
    },
    {
      id: 4,
      title: 'Emergency & Critical Care',
      desc: 'Rapid ambulance dispatch, 24/7 casualty trauma support, and emergency physician hotlines available round the clock.',
      badge: 'Instant Helpline',
      badgeColor: 'bg-rose-50 text-rose-600 border-rose-100',
      icon: Activity,
      iconBg: 'bg-rose-50 text-rose-600',
      href: 'tel:+20866660112'
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F8FAFC] relative font-sans">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#14BEF0]" />
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#14BEF0]">
              DIGITAL HEALTHCARE SERVICES
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#1B2559] leading-tight">
            Consult Online Or Visit In Person
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-3">
            Everything you need for comprehensive medical care — from instant 60-second video consultations to confirmed OPD hospital visits.
          </p>
        </div>

        {/* 4 Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-7 border border-slate-200/80 hover:border-[#14BEF0] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-14 h-14 rounded-2xl ${item.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#14BEF0] transition-colors mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 group-hover:text-[#14BEF0] transition-colors"
                  >
                    <span>EXPLORE SERVICE</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
