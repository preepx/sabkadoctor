import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

/**
 * Reusable "Join The Newsletter" card for the Footer.
 */
export default function NewsletterCard() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 3000);
  };

  return (
    <div className="bg-white rounded-[18px] border border-[#E2ECF5] shadow-[0_10px_30px_rgba(15,23,42,0.05)] p-6 sm:p-7">
      <h3 className="text-[18px] sm:text-[20px] font-bold text-[#0A1D37] leading-tight">
        Join The Newsletter
      </h3>
      <p className="text-[13px] text-[#64748B] leading-relaxed mt-2">
        Want to be notified about our services and health advisories? Just sign up and we&apos;ll keep you updated.
      </p>

      <form onSubmit={handleSubscribe} className="mt-4 space-y-3">
        <div className="relative">
          <img
            src="/footer-assests/Email.svg"
            alt=""
            className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your Email Address"
            className="w-full bg-[#F4F7FB] border border-[#E2ECF5] rounded-[10px] pl-10 pr-4 py-3 text-[13px] text-[#0A1D37] placeholder:text-[#64748B] focus:outline-none focus:border-[#0B7CE6] focus:ring-2 focus:ring-[#0B7CE6]/15"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-[10px] bg-gradient-to-r from-[#0066CC] via-[#0B7CE6] to-[#34AFFF] text-white text-[14px] font-semibold shadow-[0_8px_20px_-4px_rgba(11,124,230,0.35)] hover:brightness-105 active:scale-[0.995] transition-all flex items-center justify-center gap-1.5"
        >
          {subscribed ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>Subscribed!</span>
            </>
          ) : (
            <>
              <span>Subscribe</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
