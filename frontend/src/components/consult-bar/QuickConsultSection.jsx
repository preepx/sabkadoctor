import React, { useState } from 'react';
import ConsultModeToggle from './ConsultModeToggle';
import ConsultSelectField from './ConsultSelectField';

const SPECIALTY_OPTIONS = [
  { value: 'all', label: 'Select specialty' },
  { value: 'general-physician', label: 'General Physician' },
  { value: 'dermatology', label: 'Dermatology (Skin & Hair)' },
  { value: 'gynecology', label: 'Gynecology & Maternity' },
  { value: 'cardiology', label: 'Cardiology (Heart Care)' },
  { value: 'orthopedics', label: 'Orthopedics & Spine' },
  { value: 'pediatrics', label: 'Pediatrics (Child Care)' },
  { value: 'neurology', label: 'Neurology (Brain & Nerves)' },
  { value: 'dental', label: 'Dental Care & Surgery' },
];

const LANGUAGE_OPTIONS = [
  { value: 'any', label: 'Any language' },
  { value: 'english', label: 'English' },
  { value: 'hindi', label: 'Hindi' },
  { value: 'marathi', label: 'Marathi' },
  { value: 'tamil', label: 'Tamil' },
  { value: 'telugu', label: 'Telugu' },
  { value: 'bengali', label: 'Bengali' },
];

const WHEN_OPTIONS = [
  { value: 'now', label: 'Available now' },
  { value: 'today', label: 'Today' },
  { value: 'tomorrow', label: 'Tomorrow' },
  { value: 'weekend', label: 'This weekend' },
];

const PATIENT_OPTIONS = [
  { value: 'myself', label: 'Myself' },
  { value: 'spouse', label: 'Spouse' },
  { value: 'child', label: 'Child' },
  { value: 'parent', label: 'Parent' },
  { value: 'other', label: 'Other family member' },
];

/**
 * Post-hero "Start a video consult" card section matching the Figma design.
 */
export default function QuickConsultSection({ onStartVideoConsult, onFindClinicDoctors }) {
  const [mode, setMode] = useState('video');
  const [specialty, setSpecialty] = useState('all');
  const [language, setLanguage] = useState('any');
  const [when, setWhen] = useState('now');
  const [patient, setPatient] = useState('myself');

  const isVideo = mode === 'video';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isVideo) {
      if (onStartVideoConsult) onStartVideoConsult(specialty);
    } else if (onFindClinicDoctors) {
      onFindClinicDoctors({ specialty, location: 'all' });
    }
  };

  return (
    <section className="relative bg-gradient-to-b from-[#EAF4FD] to-[#EDF5FE] pt-5 sm:pt-6 lg:pt-7 pb-3 sm:pb-4 font-inter">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-[20px] sm:rounded-[24px] border border-[#E2ECF5] shadow-[0_14px_40px_rgba(15,23,42,0.06)] p-5 sm:p-8 lg:px-9 lg:py-8"
        >
          {/* Top Header & Mode Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-[#0A1D37] leading-tight tracking-[-0.02em]">
                {isVideo ? 'Start a video consult' : 'Book a clinic visit'}
              </h2>
              <p className="text-[13px] sm:text-[14px] font-normal text-[#64748B] mt-1">
                {isVideo
                  ? 'Connect with a verified doctor in about 60 seconds. Prescription included.'
                  : 'Schedule an in-person consultation with verified specialists at your preferred clinic.'}
              </p>
            </div>

            <ConsultModeToggle mode={mode} onChange={setMode} />
          </div>

          {/* 4-Column Select Fields (2x2 on mobile, 4-col on lg+) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 mt-5 sm:mt-6">
            <ConsultSelectField
              id="quick-consult-specialty"
              label="Specialty or concern"
              value={specialty}
              onChange={setSpecialty}
              options={SPECIALTY_OPTIONS}
            />
            <ConsultSelectField
              id="quick-consult-language"
              label="Language"
              value={language}
              onChange={setLanguage}
              options={LANGUAGE_OPTIONS}
            />
            <ConsultSelectField
              id="quick-consult-when"
              label="When"
              value={when}
              onChange={setWhen}
              options={WHEN_OPTIONS}
            />
            <ConsultSelectField
              id="quick-consult-patient"
              label="Patient"
              value={patient}
              onChange={setPatient}
              options={PATIENT_OPTIONS}
            />
          </div>

          {/* Full-Width Primary CTA Button */}
          <button
            type="submit"
            className="w-full mt-5 h-[48px] sm:h-[52px] rounded-[12px] bg-gradient-to-r from-[#0066CC] via-[#0B7CE6] to-[#34AFFF] text-white font-semibold text-[15px] shadow-[0_8px_20px_-4px_rgba(11,124,230,0.35)] hover:brightness-105 active:scale-[0.995] transition-all flex items-center justify-center"
          >
            {isVideo ? 'Start video consult' : 'Find clinic doctors'}
          </button>
        </form>
      </div>
    </section>
  );
}
