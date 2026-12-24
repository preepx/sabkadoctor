import React from 'react';

export default function AppleAuthButton({
  label = 'Apple',
  disabled = false,
  onComingSoon,
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() =>
        onComingSoon?.(
          'Apple sign-in is coming soon. Please continue with Google or Email.'
        )
      }
      className="w-full py-2.5 px-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-[#0F172A] text-[12.5px] font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
    >
      <img src="/icons/Apple Logo.svg" alt="" className="w-4 h-4 shrink-0" />
      <span className="truncate">{label}</span>
    </button>
  );
}
