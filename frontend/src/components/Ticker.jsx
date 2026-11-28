import React from 'react';

export default function Ticker() {
  const items = [
    'NEUROLOGY',
    'ORTHOPEDICS',
    'DERMATOLOGY',
    'CARDIOLOGY',
    'PEDIATRICS',
    'OPHTHALMOLOGY',
    'DENTAL SURGERY',
    'GENERAL MEDICINE',
  ];

  // Duplicate for seamless infinite loop
  const repeatedItems = [...items, ...items, ...items];

  return (
    <div className="bg-[#DBE9A1] py-4 sm:py-5 overflow-hidden border-y border-black/5 relative z-20">
      <div className="flex w-max animate-marquee space-x-8 items-center">
        {repeatedItems.map((item, index) => (
          <div key={index} className="flex items-center space-x-8 whitespace-nowrap">
            <span className="text-sm sm:text-lg lg:text-xl font-extrabold tracking-widest text-[#041C33] uppercase">
              {item}
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#0D6DFD] inline-block opacity-75" />
          </div>
        ))}
      </div>
    </div>
  );
}
