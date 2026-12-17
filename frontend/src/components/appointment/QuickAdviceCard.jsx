import React, { useState } from 'react';
import { ArrowRight, Plus, ChevronDown } from 'lucide-react';

const SPECIALTY_OPTIONS = [
  'General Physician & Internal Medicine',
  'Cardiology & Heart Care',
  'Orthopedics & Spine',
  'Dermatology & Skin Care',
  'Pediatrics & Child Care',
  'Gynecology & Maternity',
  'Neurology & Brain Care',
];

/**
 * Reusable "Need a doctor's advice?" quick consultation card.
 */
export default function QuickAdviceCard({ onSubmit }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [specialty, setSpecialty] = useState(SPECIALTY_OPTIONS[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({ name, phone, specialty });
    }
  };

  return (
    <div className="bg-white rounded-[20px] border border-[#E2ECF5] shadow-[0_12px_36px_rgba(15,23,42,0.06)] overflow-hidden flex flex-col justify-between h-full">
      {/* Top Blue Header */}
      <div className="bg-[#2856DD] px-6 py-6 text-white rounded-b-[20px]">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-blue-100">
          INSTANT CONSULTATION
        </span>
        <h3 className="text-[22px] sm:text-[24px] font-bold text-white mt-1.5 leading-snug">
          Need a doctor&apos;s advice?
        </h3>
        <p className="text-[13px] text-blue-100/90 mt-1.5 leading-relaxed">
          Share your details and jump straight into our live slot selection portal.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-6 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          <div>
            <label
              htmlFor="advice-full-name"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1.5"
            >
              FULL NAME
            </label>
            <input
              id="advice-full-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              className="w-full bg-[#F4F7FB] border border-[#E2ECF5] rounded-[10px] px-3.5 py-2.5 text-[13px] text-[#0A1D37] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2856DD] focus:ring-2 focus:ring-[#2856DD]/15"
            />
          </div>

          <div>
            <label
              htmlFor="advice-phone"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1.5"
            >
              PHONE NUMBER
            </label>
            <input
              id="advice-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. +91 98765 43210"
              className="w-full bg-[#F4F7FB] border border-[#E2ECF5] rounded-[10px] px-3.5 py-2.5 text-[13px] text-[#0A1D37] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2856DD] focus:ring-2 focus:ring-[#2856DD]/15"
            />
          </div>

          <div>
            <label
              htmlFor="advice-specialty"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1.5"
            >
              HEALTH SPECIALTY
            </label>
            <div className="relative">
              <select
                id="advice-specialty"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full bg-[#F4F7FB] border border-[#E2ECF5] rounded-[10px] pl-3.5 pr-9 py-2.5 text-[13px] font-medium text-[#0A1D37] appearance-none focus:outline-none focus:border-[#2856DD] focus:ring-2 focus:ring-[#2856DD]/15 cursor-pointer"
              >
                {SPECIALTY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[#64748B] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-2">
          <button
            type="submit"
            className="w-full py-3 rounded-[10px] bg-[#2856DD] hover:bg-[#1E44B8] text-white text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 shadow-sm transition-all"
          >
            <span>View doctors &amp; book slots</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Direct Medical Helpline */}
          <div className="bg-[#EEF4FC] rounded-[14px] px-4 py-3.5 flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-full bg-[#2856DD] text-white flex items-center justify-center shrink-0">
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                DIRECT MEDICAL HELPLINE
              </span>
              <span className="block text-[13px] sm:text-[14px] font-bold text-[#0A1D37] mt-0.5">
                +91 XXXXX XXXXX &bull; 24/7
              </span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
