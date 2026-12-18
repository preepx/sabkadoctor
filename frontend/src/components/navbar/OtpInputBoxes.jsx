import React, { useRef } from 'react';

/**
 * Reusable 6-box OTP input with auto-advance, backspace navigation, and paste support.
 */
export default function OtpInputBoxes({ value = '', onChange, length = 6 }) {
  const inputsRef = useRef([]);
  const digits = Array.from({ length }, (_, idx) => value[idx] || '');

  const handleDigitChange = (idx, raw) => {
    const clean = raw.replace(/\D/g, '');
    if (!clean) {
      const next = [...digits];
      next[idx] = '';
      onChange(next.join(''));
      return;
    }

    // Handle multi-digit paste or fast typing
    if (clean.length > 1) {
      const next = [...digits];
      for (let i = 0; i < clean.length && idx + i < length; i += 1) {
        next[idx + i] = clean[i];
      }
      onChange(next.join(''));
      const focusIdx = Math.min(idx + clean.length, length - 1);
      inputsRef.current[focusIdx]?.focus();
      return;
    }

    const next = [...digits];
    next[idx] = clean;
    onChange(next.join(''));
    if (idx < length - 1) {
      inputsRef.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (!pasted) return;
    onChange(pasted);
    const focusIdx = Math.min(pasted.length, length - 1);
    inputsRef.current[focusIdx]?.focus();
  };

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-2.5" onPaste={handlePaste}>
      {digits.map((digit, idx) => (
        <input
          key={idx}
          ref={(el) => {
            inputsRef.current[idx] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          autoFocus={idx === 0}
          aria-label={`OTP digit ${idx + 1}`}
          onChange={(e) => handleDigitChange(idx, e.target.value)}
          onKeyDown={(e) => handleKeyDown(idx, e)}
          className="w-10 h-11 sm:w-11 sm:h-12 text-center text-[17px] font-bold text-[#0A1D37] bg-white border border-slate-200 rounded-[12px] focus:outline-none focus:border-[#0066E6] focus:ring-2 focus:ring-[#0066E6]/20 transition-all"
        />
      ))}
    </div>
  );
}
