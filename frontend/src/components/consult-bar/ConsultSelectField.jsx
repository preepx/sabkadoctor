import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

/**
 * Reusable labeled custom dropdown card matching the Sabka Doctor UI system.
 */
export default function ConsultSelectField({ id, label, value, onChange, options }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    if (!open) return undefined;

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full text-left bg-white border rounded-[12px] px-4 py-3 transition-all flex items-center justify-between gap-2 ${
          open
            ? 'border-[#0077E6] ring-2 ring-[#0077E6]/15'
            : 'border-[#CBD5E1]/90 hover:border-[#34A8FF]'
        }`}
      >
        <div className="min-w-0">
          <span className="block text-[11px] sm:text-[12px] font-medium text-[#64748B] leading-tight mb-1">
            {label}
          </span>
          <span className="block text-[14px] sm:text-[15px] font-medium text-[#0A1D37] leading-snug truncate">
            {selectedOption?.label}
          </span>
        </div>

        <ChevronDown
          className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#0077E6]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-labelledby={id}
          className="absolute left-0 right-0 top-full mt-2 z-40 bg-white rounded-[14px] border border-[#DCE6F2] shadow-[0_14px_34px_rgba(15,23,42,0.12)] p-1.5 max-h-[240px] overflow-y-auto no-scrollbar"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full px-3 py-2 rounded-[10px] text-left text-[13.5px] flex items-center justify-between gap-2 transition-colors ${
                  isSelected
                    ? 'bg-[#EAF4FD] text-[#0061CD] font-semibold'
                    : 'text-[#0A1D37] font-medium hover:bg-[#F4F8FD] hover:text-[#0061CD]'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#0061CD] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
