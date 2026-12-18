import React from 'react';
import QuickLinkItem from './footer/QuickLinkItem';
import NewsletterCard from './footer/NewsletterCard';

const QUICK_LINKS = [
  {
    title: 'General Health Check-Ups',
    href: '#appointment',
    iconSrc: '/footer-assests/General Health Check-Ups icon.svg',
  },
  {
    title: 'Stress & Lifestyle Counseling',
    href: '#services',
    iconSrc: '/footer-assests/Stress & Lifestyle Counseling icon.svg',
  },
  {
    title: 'Vaccinations & Immunizations',
    href: '#services',
    iconSrc: '/footer-assests/Vaccinations & Immunizations icon.svg',
  },
  {
    title: 'Referral to Specialists',
    href: '#team',
    iconSrc: '/footer-assests/Referral to Specialists icon.svg',
  },
  {
    title: 'Emergency 24/7 Care',
    href: '#footer',
    iconSrc: '/footer-assests/7 Care icon.svg',
  },
];

const TOP_SOCIALS = [
  { name: 'LinkedIn', href: '#footer', iconSrc: '/footer-assests/devicon_linkedin.svg', sizeClass: 'w-5 h-5' },
  { name: 'Facebook', href: '#footer', iconSrc: '/footer-assests/Facebook logo.svg', sizeClass: 'w-5 h-5' },
  { name: 'X', href: '#footer', iconSrc: '/footer-assests/PayPal.svg', sizeClass: 'w-6 h-6' },
  { name: 'YouTube', href: '#footer', iconSrc: '/footer-assests/PayPal (1).svg', sizeClass: 'w-6 h-6' },
];

const BOTTOM_SOCIALS = [
  { name: 'Facebook', href: '#footer', iconSrc: '/footer-assests/Facebook logo.svg' },
  { name: 'X', href: '#footer', iconSrc: '/footer-assests/X (Twitter) logo.svg' },
  { name: 'YouTube', href: '#footer', iconSrc: '/footer-assests/YouTube logo.svg' },
  { name: 'LinkedIn', href: '#footer', iconSrc: '/footer-assests/LinkedIn logo.svg' },
];

export default function Footer() {
  return (
    <footer id="footer" className="font-inter">
      {/* Top Footer Area */}
      <div className="bg-gradient-to-br from-[#F3F8FD] via-[#EBF4FC] to-[#D8EBFA] pt-14 pb-12 sm:pt-16 sm:pb-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Column 1: Brand & Our Socials */}
            <div className="lg:col-span-4">
              <a href="#" className="inline-block focus:outline-none">
                <img
                  src="/footer-assests/Sabka Doctor · Navbar brand.svg"
                  alt="Sabka Doctor"
                  className="h-[42px] w-auto object-contain"
                />
              </a>

              <p className="text-[13px] sm:text-[14px] text-[#475569] leading-relaxed max-w-[330px] mt-4">
                Sabka Doctor is India&apos;s premier digital healthcare platform providing instant
                online video consultations with verified doctors in 60 seconds and seamless
                in-clinic appointment booking.
              </p>

              <div className="mt-6">
                <span className="block text-[11px] font-bold uppercase tracking-[0.06em] text-[#475569] mb-3">
                  OUR SOCIALS:
                </span>
                <div className="flex items-center gap-4">
                  {TOP_SOCIALS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      aria-label={social.name}
                      className="inline-flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <img
                        src={social.iconSrc}
                        alt={social.name}
                        className={`${social.sizeClass} object-contain`}
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-4">
              <h3 className="text-[18px] font-bold text-[#0A1D37] mb-4">
                Quick Links
              </h3>
              <div className="space-y-2.5 max-w-[340px]">
                {QUICK_LINKS.map((link) => (
                  <QuickLinkItem
                    key={link.title}
                    title={link.title}
                    href={link.href}
                    iconSrc={link.iconSrc}
                  />
                ))}
              </div>
            </div>

            {/* Column 3: Join The Newsletter */}
            <div className="lg:col-span-4 md:col-span-2 lg:col-span-4">
              <NewsletterCard />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-white border-t border-[#E2ECF5] py-5 pb-20 md:pb-5">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[12px] sm:text-[13px] text-[#64748B] text-center md:text-left">
            &copy; 2026 <span className="font-bold text-[#0A1D37]">Sabka Doctor.</span> All Rights Reserved.
          </p>

          {/* Center Blue-Tinted Social Circles */}
          <div className="flex items-center gap-3">
            {BOTTOM_SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="w-9 h-9 rounded-full bg-[#EDF3FD] hover:bg-[#DCE9FC] flex items-center justify-center transition-colors"
              >
                <img
                  src={social.iconSrc}
                  alt={social.name}
                  className="w-4 h-4 object-contain"
                />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-5 text-[12px] sm:text-[13px] text-[#64748B]">
            <a href="#footer" className="hover:text-[#0A1D37] transition-colors">
              Terms of use
            </a>
            <a href="#footer" className="hover:text-[#0A1D37] transition-colors">
              Privacy Environmental Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
