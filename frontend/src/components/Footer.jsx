import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 3000);
  };

  const quickLinks = [
    { title: 'General Health Check-Ups', href: '#services' },
    { title: 'Stress & Lifestyle Counseling', href: '#services' },
    { title: 'Vaccinations & Immunizations', href: '#services' },
    { title: 'Referral to Specialists', href: '#services' },
    { title: 'Emergency 24/7 Care', href: '#services' },
  ];

  return (
    <footer id="footer" className="relative bg-[#041C33] text-white pt-16 sm:pt-20 pb-20 md:pb-8 overflow-hidden">
      {/* Background overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{ backgroundImage: `url('/assets/img/footer-2-bg.jpg')` }}
      />

      {/* Decorative Vector */}
      <img
        src="/assets/img/footer-2-vector.svg"
        alt=""
        className="absolute bottom-4 right-4 w-48 h-48 opacity-15 pointer-events-none"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Top Footer: 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/10">
          
          {/* Col 1: About & Payment Partners */}
          <div className="lg:col-span-5 space-y-6">
            <a href="#" className="inline-block select-none">
              <div className="flex items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-[#14BEF0] mr-1.5" />
                <span className="text-2xl font-black tracking-tight text-white">
                  sabka<span className="text-[#14BEF0]">doctor</span>
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#14BEF0] ml-1.5" />
              </div>
            </a>

            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              Sabka Doctor is India's premier digital healthcare platform providing instant online video consultations with verified doctors in 60 seconds and seamless in-clinic appointment booking.
            </p>

            {/* Payment Partners */}
            <div className="pt-2">
              <span className="text-xs uppercase font-bold tracking-wider text-[#DBE9A1] block mb-3">
                Payment Partners:
              </span>
              <div className="flex flex-wrap items-center gap-3">
                {[1, 2, 3, 4, 5].map((idx) => (
                  <div key={idx} className="bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-colors">
                    <img
                      src={`/assets/img/payment-method-${idx}.png`}
                      alt={`Payment method ${idx}`}
                      className="h-5 w-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-lg font-bold text-white tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-[#DBE9A1] text-sm transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-[#0D6DFD]">›</span> {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-lg font-bold text-white tracking-wide">
              Join The Newsletter
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Want to be notified about our services and health advisories? Just sign up and we'll keep you updated.
            </p>

            {subscribed ? (
              <div className="bg-[#DBE9A1] text-[#041C33] p-3 rounded-lg text-xs font-bold">
                Thank you! You have successfully subscribed to our newsletter.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email Address"
                    className="w-full px-4 py-3.5 bg-white/10 border border-white/20 rounded-xl text-sm placeholder-slate-400 text-white focus:outline-none focus:ring-2 focus:ring-[#0D6DFD]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0D6DFD] hover:bg-[#DBE9A1] text-white hover:text-[#041C33] px-6 py-3.5 rounded text-xs font-bold tracking-wider uppercase transition-all shadow-lg group"
                >
                  <span>SUBSCRIBE</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar: Copyright, Socials, Legal */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} <span className="text-white font-semibold">Sabka Doctor</span>. All Rights Reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-2.5">
            {['FB', 'TW', 'YT', 'IN'].map((soc, i) => (
              <a
                key={i}
                href="#"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#0D6DFD] text-white flex items-center justify-center text-[11px] font-bold transition-colors"
              >
                {soc}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-white transition-colors">Terms of use</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Environmental Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
