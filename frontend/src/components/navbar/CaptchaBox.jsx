import React, { useState, useEffect } from 'react';
import { Check, Loader2 } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || '';

/**
 * Reusable reCAPTCHA-style "I'm not a robot" verification widget backed by /api/auth/captcha.
 */
export default function CaptchaBox({
  checked = false,
  onCheckedChange,
  onTokenChange,
  refreshSignal = 0,
}) {
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    onCheckedChange(false);
    onTokenChange('');
  }, [refreshSignal]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleToggle = async () => {
    if (verifying) return;
    if (checked) {
      onCheckedChange(false);
      onTokenChange('');
      return;
    }

    setVerifying(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/captcha`);
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.captchaToken) {
        onTokenChange(data.captchaToken);
        onCheckedChange(true);
      } else {
        onCheckedChange(false);
      }
    } catch {
      onCheckedChange(false);
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div>
      <label className="block text-[11.5px] font-bold text-[#475569] mb-1">
        Verification
      </label>

      <div
        onClick={handleToggle}
        role="checkbox"
        aria-checked={checked}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            handleToggle();
          }
        }}
        className="w-full bg-[#F9F9F9] border border-[#D3D3D3] rounded-[3px] px-3.5 py-2 flex items-center justify-between cursor-pointer select-none shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:border-[#B5B5B5] transition-colors"
      >
        <div className="flex items-center gap-3">
          <span
            className={`w-[22px] h-[22px] rounded-[2px] flex items-center justify-center transition-all ${
              verifying
                ? 'border-0 bg-transparent'
                : checked
                ? 'border-0 bg-transparent text-[#0F9D58]'
                : 'border-2 border-[#4A4A4A] bg-white'
            }`}
          >
            {verifying ? (
              <Loader2 className="w-5 h-5 text-[#1A73E8] animate-spin" />
            ) : checked ? (
              <Check className="w-6 h-6 stroke-[3] text-[#0F9D58]" />
            ) : null}
          </span>

          <span className="text-[13px] font-medium text-[#222222]">
            I&apos;m not a robot
          </span>
        </div>

        {/* reCAPTCHA circular emblem + label */}
        <div className="flex flex-col items-center justify-center leading-none">
          <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M27.3 15.6C27.3 11.4 24.8 7.8 21.2 6.2L22.8 4.6L16.3 4.2L17.9 10.6L19.4 9.1C21.8 10.3 23.4 12.7 23.4 15.6H27.3Z"
              fill="#1C3AA9"
            />
            <path
              d="M16 4.7C11.8 4.7 8.2 7.2 6.6 10.8L5 9.2L4.6 15.7L11 14.1L9.5 12.6C10.7 10.2 13.1 8.6 16 8.6V4.7Z"
              fill="#4285F4"
            />
            <path
              d="M4.7 16.4C4.7 20.6 7.2 24.2 10.8 25.8L9.2 27.4L15.7 27.8L14.1 21.4L12.6 22.9C10.2 21.7 8.6 19.3 8.6 16.4H4.7Z"
              fill="#ABABAB"
            />
            <path
              d="M16 27.3C20.2 27.3 23.8 24.8 25.4 21.2L27 22.8L27.4 16.3L21 17.9L22.5 19.4C21.3 21.8 18.9 23.4 16 23.4V27.3Z"
              fill="#ABABAB"
            />
          </svg>
          <span className="text-[9px] font-medium text-[#555555] mt-0.5 tracking-tight">
            reCAPTCHA
          </span>
        </div>
      </div>
    </div>
  );
}
