import React from 'react';
import { ChevronDown, X } from 'lucide-react';
import { healthSpecialties, locations } from '../../data/doctorsData';

/**
 * Floating filter card for Specialty, Clinic Location, and Doctor/Symptom Search.
 */
export default function DoctorFilterCard({
  selectedSpecialty,
  onSpecialtyChange,
  selectedLocation,
  onLocationChange,
  searchQuery,
  onSearchChange,
  onClearAll,
  onVideoConsult,
}) {
  const activeSpecialtyLabel =
    healthSpecialties.find((s) => s.id === selectedSpecialty)?.name || 'All Health Specialties';
  const activeLocationLabel =
    locations.find((l) => l.id === selectedLocation)?.name || 'All Locations / Branches';

  return (
    <div className="max-w-[980px] mx-auto px-4 sm:px-6 -mt-9 sm:-mt-11 relative z-20 font-inter">
      <div className="bg-white rounded-[20px] shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-[#E2ECF5] overflow-hidden">
        {/* Top Blue Gradient Header */}
        <div className="bg-gradient-to-r from-[#005CE6] via-[#0B7CE6] to-[#4DB8FF] px-5 sm:px-7 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden">
          <div className="hidden sm:block absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/15 pointer-events-none" />

          <div className="relative z-10 flex items-start gap-3">
            <img
              src="/find-doctor-assets/Icon.svg"
              alt=""
              className="w-4 h-4 mt-1 shrink-0"
            />
            <div>
              <h2 className="text-[16px] sm:text-[19px] font-bold text-white leading-snug">
                Explore All Medical Specialties &amp; Departments
              </h2>
              <p className="text-[11px] sm:text-[12px] text-blue-50/90 mt-0.5">
                Select a department to view doctors, live available slots, or start instant video consult
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onVideoConsult && onVideoConsult('all')}
            className="relative z-10 bg-white hover:bg-blue-50 text-[#0045B9] text-[12px] font-semibold px-4 py-2 rounded-full shadow-sm inline-flex items-center gap-2 shrink-0 self-start sm:self-auto transition-colors"
          >
            <img src="/find-doctor-assets/Icon (1).svg" alt="" className="w-3.5 h-3.5" />
            <span>Consult Online (60s)</span>
          </button>
        </div>

        {/* Filter Controls */}
        <div className="p-5 sm:p-6 bg-white relative overflow-hidden">
          <div className="hidden sm:block absolute -bottom-10 -right-8 w-36 h-36 rounded-full bg-[#D8EBFA]/60 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
            {/* Specialty Select */}
            <div>
              <label
                htmlFor="filter-specialty"
                className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0A1D37] mb-2"
              >
                <span className="w-7 h-7 rounded-full bg-[#EDF3FD] flex items-center justify-center shrink-0">
                  <img src="/find-doctor-assets/dIcon.svg" alt="" className="w-3.5 h-3.5" />
                </span>
                <span>HEALTH SPECIALTY / CONCERN</span>
              </label>
              <div className="relative">
                <select
                  id="filter-specialty"
                  value={selectedSpecialty}
                  onChange={(e) => onSpecialtyChange(e.target.value)}
                  className="w-full bg-white border border-[#CBD5E1] rounded-full pl-4 pr-9 py-2.5 text-[13px] font-medium text-[#0A1D37] appearance-none focus:outline-none focus:border-[#0B7CE6] focus:ring-2 focus:ring-[#0B7CE6]/15 cursor-pointer"
                >
                  {healthSpecialties.map((spec) => (
                    <option key={spec.id} value={spec.id}>
                      {spec.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#475569] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Location Select */}
            <div>
              <label
                htmlFor="filter-location"
                className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0A1D37] mb-2"
              >
                <span className="w-7 h-7 rounded-full bg-[#EDF3FD] flex items-center justify-center shrink-0">
                  <img src="/find-doctor-assets/ssIcon.svg" alt="" className="w-3.5 h-3.5" />
                </span>
                <span>CLINIC LOCATION / CITY</span>
              </label>
              <div className="relative">
                <select
                  id="filter-location"
                  value={selectedLocation}
                  onChange={(e) => onLocationChange(e.target.value)}
                  className="w-full bg-white border border-[#CBD5E1] rounded-full pl-4 pr-9 py-2.5 text-[13px] font-medium text-[#0A1D37] appearance-none focus:outline-none focus:border-[#0B7CE6] focus:ring-2 focus:ring-[#0B7CE6]/15 cursor-pointer"
                >
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#475569] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Search Input */}
            <div>
              <label
                htmlFor="filter-search"
                className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0A1D37] mb-2"
              >
                <span className="w-7 h-7 rounded-full bg-[#EDF3FD] flex items-center justify-center shrink-0">
                  <img src="/find-doctor-assets/sContainer.svg" alt="" className="w-3.5 h-3.5" />
                </span>
                <span>SEARCH DOCTOR NAME / SYMPTOM</span>
              </label>
              <div className="relative">
                <img
                  src="/find-doctor-assets/sContainer.svg"
                  alt=""
                  className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none opacity-75"
                />
                <input
                  id="filter-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="e.g. Dr. Sohel, Heart, Fever, Bandra.."
                  className="w-full bg-white border border-[#CBD5E1] rounded-full pl-10 pr-4 py-2.5 text-[13px] text-[#0A1D37] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0B7CE6] focus:ring-2 focus:ring-[#0B7CE6]/15"
                />
              </div>
            </div>
          </div>

          {/* Active Filters Strip */}
          <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0A1D37]">
                <img src="/find-doctor-assets/Container.svg" alt="" className="w-3.5 h-3.5" />
                <span>Active Filters:</span>
              </span>

              <button
                type="button"
                onClick={() => onSpecialtyChange('all')}
                className="bg-[#EDF3FD] hover:bg-[#DCE9FC] text-[#185CE5] text-[11px] font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Specialty: {activeSpecialtyLabel}</span>
                <X className="w-3 h-3" />
              </button>

              <button
                type="button"
                onClick={() => onLocationChange('all')}
                className="bg-[#EDF3FD] hover:bg-[#DCE9FC] text-[#185CE5] text-[11px] font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Location: {activeLocationLabel}</span>
                <X className="w-3 h-3" />
              </button>

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="bg-[#EDF3FD] hover:bg-[#DCE9FC] text-[#185CE5] text-[11px] font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Search: {searchQuery}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onClearAll}
              className="text-[12px] font-semibold text-[#185CE5] hover:underline shrink-0"
            >
              Clear All Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
