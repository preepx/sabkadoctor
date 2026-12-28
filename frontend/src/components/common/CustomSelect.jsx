import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

/**
 * Reusable modern custom dropdown replacing native OS <select> elements.
 */
export default function CustomSelect({
  id,
  value,
  onChange,
  options = [],
  placeholder = 'Select an option',
  triggerClassName = '',
  menuClassName = '',
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const normalizedOptions = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );

  const selectedOption =
    normalizedOptions.find((opt) => String(opt.value) === String(value)) || null;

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
        className={`w-full text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${triggerClassName}`}
      >
        <span className="truncate">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#475569] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#0077E6]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-labelledby={id}
          className={`absolute left-0 right-0 top-full mt-2 z-50 bg-white rounded-[14px] border border-[#DCE6F2] shadow-[0_14px_34px_rgba(15,23,42,0.14)] p-1.5 max-h-[240px] overflow-y-auto no-scrollbar ${menuClassName}`}
        >
          {normalizedOptions.map((opt) => {
            const isSelected = String(opt.value) === String(value);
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
                className={`w-full px-3 py-2 rounded-[10px] text-left text-[13px] flex items-center justify-between gap-2 transition-colors ${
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
