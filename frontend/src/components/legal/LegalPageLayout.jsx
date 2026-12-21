import React from 'react';

export default function LegalPageLayout({
  title,
  subtitle,
  lastUpdated,
  introNote,
  children,
}) {
  return (
    <div className="font-inter bg-gradient-to-b from-[#E8F3FC] via-[#EFF7FE] to-[#E8F3FC] min-h-screen">
      {/* Top Hero Header */}
      <section className="relative bg-[#E2F1FC] overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24">
        {/* Background Image + Soft Translucent Overlay */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <img
            src="/herosection-assets/Hero Section (1).png"
            alt=""
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#E4F2FD]/80 via-[#E4F2FD]/75 to-[#E8F3FC]/95" />
        </div>

        <div className="relative z-10 max-w-[780px] mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-[34px] sm:text-[44px] lg:text-[48px] font-bold text-[#2393F5] tracking-tight leading-tight">
            {title}
          </h1>

          <p className="mt-4 text-[13.5px] sm:text-[15px] text-[#475569] leading-relaxed max-w-[620px] mx-auto">
            {subtitle}
          </p>

          <p className="mt-4 text-[13px] sm:text-[14px] text-[#334155]">
            <span className="font-bold text-[#0F172A]">Last Updated:</span>{' '}
            <span>{lastUpdated}</span>
          </p>

          {introNote && (
            <p className="mt-5 text-[13px] sm:text-[14px] text-[#64748B] leading-relaxed max-w-[600px] mx-auto">
              {introNote}
            </p>
          )}
        </div>
      </section>

      {/* Main White Document Card */}
      <section className="relative z-10 max-w-[960px] mx-auto px-4 sm:px-6 pb-16 sm:pb-20 -mt-10 sm:-mt-12">
        <div className="bg-white rounded-[16px] sm:rounded-[20px] shadow-[0_12px_40px_rgba(15,23,42,0.06)] border border-[#E2ECF5] px-6 py-8 sm:px-12 sm:py-12 md:px-14 md:py-14">
          <div className="space-y-6 text-[13.5px] sm:text-[14.5px] text-[#334155] leading-[1.68]">
            {children}
          </div>
        </div>
      </section>
    </div>
  );
}
