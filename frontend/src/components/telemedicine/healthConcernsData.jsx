import React from 'react';

export const HEALTH_CONCERNS = [
  {
    id: 'gynecology',
    title: 'Period or pregnancy',
    fee: '₹499',
    renderIcon: () => (
      <svg viewBox="0 0 88 88" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="44" cy="44" r="44" fill="#FCE7F3" />
        {/* Fallopian tubes */}
        <path
          d="M27 37C22 35 19 40 22 44C24 46 28 45 30 42"
          stroke="#06B6D4"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M61 37C66 35 69 40 66 44C64 46 60 45 58 42"
          stroke="#06B6D4"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Uterus */}
        <path
          d="M44 30C35 30 29 35 29 42C29 49 35 53 40 57C42 59 44 63 44 63C44 63 46 59 48 57C53 53 59 49 59 42C59 35 53 30 44 30Z"
          fill="#FFF1F2"
          stroke="#EC4899"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="44" cy="43" r="4.5" fill="#F43F5E" />
        <path d="M41 47L44 53L47 47" stroke="#F43F5E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'dermatology',
    title: 'Skin or acne issues',
    fee: '₹449',
    renderIcon: () => (
      <svg viewBox="0 0 88 88" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="44" cy="44" r="44" fill="#CBEAFE" />
        {/* Droplet / Skin magnifying badge */}
        <path
          d="M44 20C44 20 28 36 28 47C28 55.8366 35.1634 63 44 63C52.8366 63 60 55.8366 60 47C60 36 44 20 44 20Z"
          fill="#FFF1F2"
          stroke="#E11D48"
          strokeWidth="2.5"
        />
        <path
          d="M31 48C33 43 38 40 44 40C50 40 55 43 57 48C55 55 50 59 44 59C38 59 33 55 31 48Z"
          fill="#FDBA74"
        />
        <circle cx="44" cy="42" r="3.5" fill="#F59E0B" />
        <circle cx="38" cy="49" r="2" fill="#EF4444" />
        <circle cx="49" cy="48" r="2.2" fill="#EF4444" />
        <circle cx="44" cy="53" r="1.8" fill="#EF4444" />
      </svg>
    ),
  },
  {
    id: 'sexology',
    title: 'Sexual health',
    fee: '₹599',
    renderIcon: () => (
      <svg viewBox="0 0 88 88" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="44" cy="44" r="44" fill="#EDE9FE" />
        {/* Venus (Female) symbol */}
        <circle cx="36" cy="46" r="12" stroke="#EC4899" strokeWidth="3.5" />
        <path d="M36 58V69M30 64H42" stroke="#EC4899" strokeWidth="3.5" strokeLinecap="round" />
        {/* Mars (Male) symbol */}
        <circle cx="51" cy="39" r="12" stroke="#2563EB" strokeWidth="3.5" />
        <path
          d="M59.5 30.5L68 22M68 22H59M68 22V31"
          stroke="#2563EB"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'general-physician',
    title: 'Cold, Cough or Fever',
    fee: '₹399',
    renderIcon: () => (
      <svg viewBox="0 0 88 88" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="44" cy="44" r="44" fill="#FEF3C7" />
        {/* Coughing silhouette */}
        <path
          d="M42 22C34 22 28 28 28 36C28 41 30 44 33 46L31 54L25 65H55L53 54C50 51 47 47 47 42C51 40 53 36 53 31C53 25 48 22 42 22Z"
          fill="#F59E0B"
        />
        {/* Hand near mouth + cough lines */}
        <path
          d="M49 41L56 44L52 54"
          stroke="#D97706"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M58 38L65 35M59 43L67 43M58 48L65 51" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'pediatrics',
    title: 'Child not well',
    fee: '₹499',
    renderIcon: () => (
      <svg viewBox="0 0 88 88" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="44" cy="44" r="44" fill="#CBEAFE" />
        {/* Shirt */}
        <path
          d="M28 56C28 51 34 49 44 49C54 49 60 51 60 56L62 68H26L28 56Z"
          fill="#A855F7"
          stroke="#7E22CE"
          strokeWidth="2"
        />
        {/* Ears */}
        <circle cx="27" cy="37" r="4" fill="#FDBA74" stroke="#EA580C" strokeWidth="1.5" />
        <circle cx="61" cy="37" r="4" fill="#FDBA74" stroke="#EA580C" strokeWidth="1.5" />
        {/* Face */}
        <circle cx="44" cy="37" r="16" fill="#FED7AA" stroke="#EA580C" strokeWidth="2" />
        {/* Hair curl */}
        <path d="M44 21C41 17 48 16 46 21" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" />
        {/* Eyes & cheeks */}
        <circle cx="38.5" cy="36" r="2" fill="#7C2D12" />
        <circle cx="49.5" cy="36" r="2" fill="#7C2D12" />
        <circle cx="35" cy="40" r="2.2" fill="#FCA5A5" />
        <circle cx="53" cy="40" r="2.2" fill="#FCA5A5" />
        <path d="M40.5 43C42 45 46 45 47.5 43" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'psychiatry',
    title: 'Stress or anxiety',
    fee: '₹699',
    renderIcon: () => (
      <svg viewBox="0 0 88 88" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="44" cy="44" r="44" fill="#FEE2E2" />
        {/* Lightning bolts above head */}
        <path d="M31 24L34 29L30 30L33 34" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M44 20L46 26L42 27L45 32" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M57 24L54 29L58 30L55 34" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Head */}
        <circle cx="44" cy="44" r="9.5" fill="#DC2626" />
        {/* Arms raised in stress */}
        <path
          d="M27 36C24 44 27 54 34 58V67H54V58C61 54 64 44 61 36"
          stroke="#DC2626"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="34" y="55" width="20" height="12" rx="3" fill="#DC2626" />
      </svg>
    ),
  },
];
