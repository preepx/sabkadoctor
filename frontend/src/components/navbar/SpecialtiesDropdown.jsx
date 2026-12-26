import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { SPECIALTY_DEPARTMENTS } from './specialtiesModalData';
import SpecialtyTile from './SpecialtyTile';

/**
 * Horizontally centered Specialties modal popup whose upper border touches the Navbar.
 */
export default function SpecialtiesDropdown({
  isOpen,
  onClose,
  onSelectSpecialty,
  onViewAll,
  onVideoConsult,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-x-0 top-[76px] bottom-0 z-50 bg-slate-900/45 backdrop-blur-[1px] flex justify-center items-start font-inter"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Explore All Medical Specialties & Departments"
    >
      <div
        className="w-full max-w-[820px] mx-4 max-h-[calc(100vh-88px)] bg-white rounded-[20px] shadow-[0_24px_60px_rgba(10,29,55,0.22)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Blue Gradient Header */}
        <div className="bg-gradient-to-r from-[#005CE6] via-[#0B7CE6] to-[#4DB8FF] px-5 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-4 relative overflow-hidden shrink-0">
          {/* Decorative translucent circle */}
          <div className="hidden sm:block absolute -right-6 -top-8 w-40 h-40 rounded-full bg-white/15 pointer-events-none" />

          <div className="relative z-10 min-w-0">
            <h3 className="text-[17px] sm:text-[20px] font-bold text-white leading-snug">
              Explore All Medical Specialties &amp; Departments
            </h3>
            <p className="text-[12px] sm:text-[13px] text-blue-50/90 mt-0.5">
              Select a department to view doctors, live available slots, or start instant video consult
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                onClose();
                onVideoConsult && onVideoConsult('all');
              }}
              className="bg-white hover:bg-blue-50 text-[#0045B9] text-[12px] sm:text-[13px] font-semibold px-4 py-2 rounded-full shadow-sm inline-flex items-center gap-2 transition-colors"
            >
              <img src="/specialties-assets/Icon.svg" alt="" className="w-3.5 h-3.5" />
              <span>Consult Online (60s)</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close specialties popup"
              className="p-1.5 rounded-full bg-white/25 text-slate-900/80 hover:bg-slate-900/20 hover:text-slate-950 transition-colors"
            >
              <X className="w-4 h-4 stroke-[2.2]" />
            </button>
          </div>
        </div>

        {/* 12 Specialties 3-Column Grid */}
        <div className="p-4 sm:p-5 bg-white flex-1 min-h-0 overflow-y-auto no-scrollbar">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
            {SPECIALTY_DEPARTMENTS.map((spec) => (
              <SpecialtyTile
                key={spec.id}
                specialty={spec}
                onSelect={(id) => {
                  onClose();
                  onSelectSpecialty(id);
                }}
              />
            ))}
          </div>
        </div>

        {/* Bottom Footer Strip */}
        <div className="bg-[#F8FAFC] border-t border-[#E2ECF5] px-5 sm:px-6 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] font-medium text-[#1D5FD6] hover:underline"
          >
            <img src="/specialties-assets/Container.svg" alt="" className="w-4 h-4" />
            <span>Looking for something else?</span>
          </button>

          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onVideoConsult && onVideoConsult('all');
              }}
              className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] font-semibold text-[#0A1D37] hover:text-[#1D5FD6] transition-colors"
            >
              <img src="/specialties-assets/Icon.svg" alt="" className="w-3.5 h-3.5" />
              <span>Online Video Call</span>
            </button>

            <span className="h-4 w-px bg-slate-200 hidden sm:block" />

            <button
              type="button"
              onClick={onViewAll}
              className="inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] font-semibold text-[#0045B9] hover:text-[#1D5FD6] transition-colors"
            >
              <span>Browse All Doctors &amp; Slots</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
