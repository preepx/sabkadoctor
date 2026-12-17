import React from 'react';

/**
 * Reusable department tile inside the Specialties popup.
 */
export default function SpecialtyTile({ specialty, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(specialty.id)}
      className="w-full bg-white border border-[#E2ECF5] hover:border-[#0B7CE6] hover:bg-[#F4F8FE]/60 rounded-[12px] px-4 py-3.5 flex items-center gap-3.5 text-left transition-all group"
    >
      <div className="w-8 h-8 flex items-center justify-center shrink-0">
        {specialty.iconSrc ? (
          <img
            src={specialty.iconSrc}
            alt=""
            className="w-5 h-5 object-contain"
          />
        ) : (
          specialty.renderIcon && specialty.renderIcon()
        )}
      </div>

      <div className="min-w-0">
        <div className="text-[13px] sm:text-[14px] font-bold text-[#0A1D37] group-hover:text-[#0045B9] transition-colors truncate">
          {specialty.name}
        </div>
        <div className="text-[11px] sm:text-[12px] text-[#64748B] truncate mt-0.5">
          {specialty.symptoms}
        </div>
      </div>
    </button>
  );
}
