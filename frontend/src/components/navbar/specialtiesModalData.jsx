import React from 'react';
import { Brain } from 'lucide-react';

export const SPECIALTY_DEPARTMENTS = [
  {
    id: 'general-physician',
    name: 'General Physician',
    symptoms: 'Fever, Cold, Cough, Fatigue, BP',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#0F172A]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
        <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
        <circle cx="20" cy="10" r="2" />
      </svg>
    ),
  },
  {
    id: 'dermatology',
    name: 'Dermatology (Skin & Hair)',
    symptoms: 'Acne, Hair Fall, Rashes, Dandruff',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#8E2F00]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 16c4-3 14-3 18 0" />
        <path d="M12 13V5" />
        <path d="M9 8l3-3 3 3" />
        <circle cx="7" cy="19" r="1" fill="currentColor" />
        <circle cx="12" cy="19" r="1" fill="currentColor" />
        <circle cx="17" cy="19" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'gynecology',
    name: 'Gynecology & Maternity',
    symptoms: 'Period Doubts, Pregnancy, PCOD/PCOS',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#BA1A1A]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 18v-5" />
        <path d="M8 6c0 4 1.5 7 4 7s4-3 4-7" />
        <path d="M8 7c-2.5-1-4.5 1-4 3.5.3 1.5 1.8 2 3 1.5" />
        <path d="M16 7c2.5-1 4.5 1 4 3.5-.3 1.5-1.8 2-3 1.5" />
      </svg>
    ),
  },
  {
    id: 'cardiology',
    name: 'Cardiology (Heart Care)',
    symptoms: 'Chest Pain, Palpitations, High BP',
    iconSrc: '/specialties-assets/Vector-3.svg',
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics & Spine',
    symptoms: 'Joint Pain, Back Ache, Arthritis',
    iconSrc: '/specialties-assets/Vector-6.svg',
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics (Child Care)',
    symptoms: 'Child Fever, Vaccinations, Cough',
    iconSrc: '/specialties-assets/Vector-5.svg',
  },
  {
    id: 'neurology',
    name: 'Neurology (Brain & Nerves)',
    symptoms: 'Migraine, Severe Headache, Dizziness',
    renderIcon: () => <Brain className="w-5 h-5 text-[#495C95]" />,
  },
  {
    id: 'dental',
    name: 'Dental Care & Surgery',
    symptoms: 'Toothache, Cavities, Root Canal',
    iconSrc: '/specialties-assets/Vector-7.svg',
  },
  {
    id: 'ent',
    name: 'ENT (Ear, Nose, Throat)',
    symptoms: 'Ear Pain, Sinus, Tonsils, Throat',
    iconSrc: '/specialties-assets/Vector-8.svg',
  },
  {
    id: 'gastroenterology',
    name: 'Stomach & Digestion',
    symptoms: 'Acidity, Gas, Constipation, GERD',
    iconSrc: '/specialties-assets/Vector-9.svg',
  },
  {
    id: 'psychiatry',
    name: 'Psychiatry & Mental Health',
    symptoms: 'Anxiety, Depression, Stress, Sleep',
    iconSrc: '/specialties-assets/Vector-10.svg',
  },
  {
    id: 'urology',
    name: 'Urology & Kidney Care',
    symptoms: 'Kidney Stones, UTI, Prostate',
    iconSrc: '/specialties-assets/Vector-11.svg',
  },
];
