import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function OnlineConsultStrip({ onOpenVideoConsult }) {
  const healthConcerns = [
    {
      id: 'gynaecology',
      title: 'Period doubts or Pregnancy',
      category: 'Gynaecology',
      fee: '₹499',
      bgColor: 'bg-pink-50 hover:bg-pink-100/70',
      borderColor: 'border-pink-200/60',
      iconBg: 'bg-[#FDF2F8]',
      badge: 'Available Now',
      renderIcon: () => (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="40" r="38" fill="#FCE7F3" />
          <path d="M40 24C32 24 26 29 26 36C26 43 32 46 36 50C38 52 40 56 40 56C40 56 42 52 44 50C48 46 54 43 54 36C54 29 48 24 40 24Z" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="#FDF2F8" />
          <path d="M26 33C21 31 18 36 21 40C23 42 26 41 27 38" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M54 33C59 31 62 36 59 40C57 42 54 41 53 38" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="40" cy="38" r="4" fill="#F43F5E" />
          <path d="M37 42C37 42 39 46 40 48C41 46 43 42 43 42" stroke="#F43F5E" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: 'dermatology',
      title: 'Acne, pimple or skin issues',
      category: 'Dermatology',
      fee: '₹449',
      bgColor: 'bg-amber-50 hover:bg-amber-100/70',
      borderColor: 'border-amber-200/60',
      iconBg: 'bg-[#FEF3C7]',
      badge: 'Top Rated',
      renderIcon: () => (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="40" r="38" fill="#FEF3C7" />
          <path d="M32 20C24 23 20 31 22 41C23 46 27 50 31 52L33 60H47L49 52C53 50 57 46 58 41C60 31 56 23 48 20C43 18 37 18 32 20Z" fill="#FDE68A" stroke="#F59E0B" strokeWidth="2" strokeLinejoin="round" />
          <path d="M28 24C32 19 46 19 51 24C53 28 50 33 50 33C47 28 42 27 36 29C32 30 30 33 30 33C30 33 27 28 28 24Z" fill="#78350F" />
          <circle cx="48" cy="38" r="2.5" fill="#EF4444" />
          <circle cx="44" cy="43" r="2" fill="#EF4444" />
          <circle cx="51" cy="44" r="1.8" fill="#EF4444" />
          <circle cx="34" cy="42" r="2" fill="#EF4444" />
          <path d="M22 28L24 24L26 28L30 30L26 32L24 36L22 32L18 30L22 28Z" fill="#F59E0B" />
        </svg>
      )
    },
    {
      id: 'sexology',
      title: 'Performance issues in bed',
      category: 'Sexology',
      fee: '₹599',
      bgColor: 'bg-indigo-50 hover:bg-indigo-100/70',
      borderColor: 'border-indigo-200/60',
      iconBg: 'bg-[#EEF2FF]',
      badge: '100% Private',
      renderIcon: () => (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="40" r="38" fill="#E0E7FF" />
          <circle cx="34" cy="38" r="12" stroke="#EC4899" strokeWidth="3" />
          <path d="M34 50V62M28 56H40" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" />
          <circle cx="46" cy="32" r="12" stroke="#3B82F6" strokeWidth="3" />
          <path d="M54 24L64 14M64 14H55M64 14V23" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      id: 'general-physician',
      title: 'Cold, cough or fever',
      category: 'General Physician',
      fee: '₹399',
      bgColor: 'bg-sky-50 hover:bg-sky-100/70',
      borderColor: 'border-sky-200/60',
      iconBg: 'bg-[#E0F2FE]',
      badge: '60s Connect',
      renderIcon: () => (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="40" r="38" fill="#E0F2FE" />
          <path d="M48 20C42 20 37 24 37 30C37 34 39 37 42 39L40 45C37 47 34 52 34 57L33 60H61L60 57C60 51 56 46 52 44L52 39C56 37 59 34 59 30C59 24 54 20 48 20Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <path d="M44 20C48 20 56 22 58 28C56 26 52 26 49 28C46 29 44 32 44 32C44 32 42 27 41 24C42 21 43 20 44 20Z" fill="#0369A1" />
          <path d="M28 36C25 36 22 38 20 40M30 42C26 42 24 45 22 47M32 48C28 49 26 52 24 55" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 22L28 28M20 20L26 26" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: 'pediatrics',
      title: 'Child not feeling well',
      category: 'Pediatrics',
      fee: '₹499',
      bgColor: 'bg-purple-50 hover:bg-purple-100/70',
      borderColor: 'border-purple-200/60',
      iconBg: 'bg-[#F3E8FF]',
      badge: 'Pediatrician',
      renderIcon: () => (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="40" r="38" fill="#F3E8FF" />
          <circle cx="40" cy="34" r="16" fill="#FED7AA" stroke="#F97316" strokeWidth="2" />
          <path d="M39 18C37 15 42 14 41 18" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="35" cy="33" r="2" fill="#7C2D12" />
          <circle cx="45" cy="33" r="2" fill="#7C2D12" />
          <path d="M37 39C38 41 42 41 43 39" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="36" r="2" fill="#FCA5A5" />
          <circle cx="48" cy="36" r="2" fill="#FCA5A5" />
          <path d="M27 50C27 46 32 44 40 44C48 44 53 46 53 50L55 60H25L27 50Z" fill="#C084FC" stroke="#9333EA" strokeWidth="2" />
          <path d="M34 44C34 48 37 51 40 51C43 51 46 48 46 44" stroke="#F97316" strokeWidth="2" fill="#FED7AA" />
        </svg>
      )
    },
    {
      id: 'psychiatry',
      title: 'Depression or anxiety',
      category: 'Mental Health',
      fee: '₹699',
      bgColor: 'bg-rose-50 hover:bg-rose-100/70',
      borderColor: 'border-rose-200/60',
      iconBg: 'bg-[#FFE4E6]',
      badge: 'Confidential',
      renderIcon: () => (
        <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="40" r="38" fill="#FFE4E6" />
          <path d="M36 22C44 22 52 26 54 34C55 38 53 42 50 45L51 58H33L34 50C31 48 29 44 29 38C29 29 32 22 36 22Z" fill="#FECDD3" stroke="#E11D48" strokeWidth="2" />
          <path d="M48 24C52 20 58 23 58 28C58 32 54 36 50 38" stroke="#F43F5E" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M40 28C38 26 35 26 34 28C33 30 34 32 37 35L40 38L43 35C46 32 47 30 46 28C45 26 42 26 40 28Z" fill="#E11D48" />
        </svg>
      )
    },
  ];

  return (
    <section className="bg-white border-b border-slate-200 py-10 sm:py-14 font-sans relative z-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Row (Exact Practo Style) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#14BEF0]" />
              <span className="text-[11px] font-bold text-[#14BEF0] uppercase tracking-wider">
                INSTANT ONLINE TELEMEDICINE
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#1B2559] tracking-tight">
              Consult top doctors online for any health concern
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Private 1-on-1 online consultations with verified specialist doctors in 60 seconds
            </p>
          </div>

          {/* View All Specialities button -> Opens Practo-Consult Page! */}
          <div className="flex items-center">
            <a
              href="#consult"
              onClick={(e) => {
                e.preventDefault();
                if (onOpenVideoConsult) onOpenVideoConsult('all');
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 border-1.5 border-[#14BEF0] text-[#14BEF0] hover:bg-[#14BEF0] hover:text-white rounded-lg text-xs sm:text-sm font-bold tracking-wide transition-all shadow-sm active:scale-95 flex-shrink-0 cursor-pointer"
            >
              <span>View All Specialities</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 6 Circular Illustration Cards Grid -> Mobile swipeable carousel / Desktop 6-col grid */}
        <div className="flex sm:grid overflow-x-auto sm:overflow-visible pb-4 sm:pb-0 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-6 no-scrollbar snap-x">
          {healthConcerns.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenVideoConsult?.(item.id)}
              className="flex-shrink-0 w-[140px] xs:w-[155px] sm:w-auto snap-start group flex flex-col items-center text-center p-2.5 sm:p-3 rounded-2xl cursor-pointer hover:bg-slate-50/80 transition-all duration-300 border border-slate-100 sm:border-transparent bg-slate-50/40 sm:bg-transparent"
            >
              
              {/* Circular Avatar / Illustration Container */}
              <div className="relative mb-3.5 transform transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1">
                
                {/* Glow ring on hover */}
                <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-cyan-400 to-sky-300 opacity-0 group-hover:opacity-40 blur transition-opacity duration-300" />
                
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
                  {item.renderIcon()}
                </div>

                {/* Floating fee badge */}
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-slate-800 border border-slate-200 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm group-hover:border-[#14BEF0] group-hover:text-[#14BEF0] transition-colors">
                  {item.fee}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-[#14BEF0] transition-colors line-clamp-2 min-h-[36px] flex items-center justify-center leading-tight">
                {item.title}
              </h3>

              {/* Action Link: CONSULT NOW */}
              <div className="mt-2 inline-flex items-center gap-1 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#14BEF0] group-hover:text-[#00a8dc] transition-colors">
                <span>CONSULT NOW</span>
                <ChevronRight className="w-3.5 h-3.5 transform transition-transform group-hover:translate-x-1" />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
