import React from 'react';

/**
 * Reusable segmented pill toggle for switching between Video consult and Clinic visit.
 */
export default function ConsultModeToggle({ mode, onChange }) {
  const options = [
    { id: 'video', label: 'Video now' },
    { id: 'clinic', label: 'Clinic visit' },
  ];

  return (
    <div
      role="tablist"
      aria-label="Consultation mode"
      className="inline-flex items-center bg-[#EFF6FF] rounded-full p-1 shrink-0 self-start sm:self-auto"
    >
      {options.map((option) => {
        const isActive = mode === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.id)}
            className={`px-4 sm:px-5 py-2 rounded-full text-[13px] font-semibold leading-none transition-all whitespace-nowrap ${
              isActive
                ? 'bg-gradient-to-r from-[#006FE0] to-[#34A8FF] text-white shadow-[0_4px_12px_rgba(14,133,242,0.28)]'
                : 'text-[#1E293B] hover:text-[#006FE0]'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
