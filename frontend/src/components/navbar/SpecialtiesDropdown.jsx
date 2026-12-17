import React from 'react';
import { ChevronRight } from 'lucide-react';
import { ALL_SPECIALTIES } from './specialtiesList';

/**
 * Reusable Specialties mega-dropdown for the desktop Navbar.
 */
export default function SpecialtiesDropdown({ isOpen, onSelectSpecialty, onViewAll }) {
  if (!isOpen) return null;

  return (
    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50 w-[640px] max-w-[92vw]">
      <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(10,29,55,0.12)] border border-slate-100 p-5">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
          <div>
            <h4 className="text-sm font-bold text-[#0A1D37]">Medical Specialties</h4>
            <p className="text-xs text-slate-500">Choose a specialty to find verified doctors</p>
          </div>
          <button
            type="button"
            onClick={onViewAll}
            className="text-xs font-semibold text-[#1857D6] hover:text-[#0B7CE6] inline-flex items-center gap-1 transition-colors"
          >
            View all doctors
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {ALL_SPECIALTIES.map((spec) => {
            const IconComponent = spec.icon;
            return (
              <button
                key={spec.id}
                type="button"
                onClick={() => onSelectSpecialty(spec.id)}
                className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left group"
              >
                <span className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${spec.color}`}>
                  <IconComponent className="w-4 h-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold text-[#0A1D37] group-hover:text-[#1857D6] transition-colors truncate">
                    {spec.name}
                  </span>
                  <span className="block text-[11px] text-slate-500 truncate">
                    {spec.symptoms}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
