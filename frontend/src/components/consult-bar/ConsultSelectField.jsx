import React from 'react';

/**
 * Reusable labeled select card matching the Figma quick-consult input box.
 */
export default function ConsultSelectField({ id, label, value, onChange, options }) {
  return (
    <label
      htmlFor={id}
      className="block bg-white border border-[#CBD5E1]/90 rounded-[12px] px-4 py-3 hover:border-[#34A8FF] focus-within:border-[#0077E6] focus-within:ring-2 focus-within:ring-[#0077E6]/15 transition-all cursor-pointer"
    >
      <span className="block text-[11px] sm:text-[12px] font-medium text-[#64748B] leading-tight mb-1">
        {label}
      </span>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent text-[14px] sm:text-[15px] font-medium text-[#0A1D37] leading-snug focus:outline-none appearance-none cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
