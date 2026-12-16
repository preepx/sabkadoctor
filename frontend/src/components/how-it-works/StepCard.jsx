import React from 'react';

const THEME_STYLES = {
  blue: {
    cardBg: 'bg-[#EEF4FC]',
    numberColor: 'text-[#3B5BDB]',
  },
  green: {
    cardBg: 'bg-[#EDF6F1]',
    numberColor: 'text-[#4A8B74]',
  },
};

/**
 * Reusable numbered step card for the "How It Works" section.
 */
export default function StepCard({ number, title, description, theme = 'blue' }) {
  const styles = THEME_STYLES[theme] || THEME_STYLES.blue;

  return (
    <div className={`${styles.cardBg} rounded-[16px] p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-0.5`}>
      <div className={`text-[30px] sm:text-[34px] font-bold leading-none ${styles.numberColor} mb-4`}>
        {number}
      </div>
      <h4 className="text-[16px] sm:text-[17px] font-bold text-[#0A1D37] leading-snug mb-2">
        {title}
      </h4>
      <p className="text-[13px] sm:text-[14px] font-normal text-[#64748B] leading-relaxed">
        {description}
      </p>
    </div>
  );
}
