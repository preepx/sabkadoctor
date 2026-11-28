import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  Play, 
  X, 
  ShieldCheck, 
  HeartPulse, 
  Stethoscope, 
  Video, 
  Clock, 
  FileCheck2,
  Lock,
  Sparkles
} from 'lucide-react';

export default function WhyChooseUsSection() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const points = [
    {
      title: 'Consult Live on Video in Under 60 Seconds',
      desc: 'No appointments or travel needed. Talk to a specialist directly via high-definition video call from the comfort of your couch.',
      icon: Video,
      badge: 'Telemedicine'
    },
    {
      title: 'Confirmed In-Clinic OPD Slots (Zero Waiting)',
      desc: 'Pick your exact time slot and doctor branch. Walk in with an instant confirmed token and bypass lengthy hospital registration queues.',
      icon: Clock,
      badge: 'Fast-Track OPD'
    },
    {
      title: '100% Certified & Experienced Doctors',
      desc: 'Every doctor on our platform is thoroughly verified by the medical board, with 8 to 25+ years of clinical excellence.',
      icon: ShieldCheck,
      badge: 'Verified Care'
    },
    {
      title: 'Legally Valid Digital Prescriptions & 7-Day Followup',
      desc: 'Receive digital prescriptions accepted at pharmacies across India, with free 7-day chat follow-up for peace of mind.',
      icon: FileCheck2,
      badge: 'Free Followup'
    },
  ];

  return (
    <>
      <section id="why-choose" className="py-20 lg:py-28 bg-[#041C33] text-white relative overflow-hidden font-sans">
        {/* Background Vectors */}
        <img
          src="/assets/img/why-choose-vector-1.svg"
          alt=""
          className="absolute top-10 left-10 w-28 h-28 opacity-10 pointer-events-none"
        />
        <img
          src="/assets/img/why-choose-vector-2.svg"
          alt=""
          className="absolute bottom-10 right-10 w-32 h-32 opacity-10 pointer-events-none"
        />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Images + Play Video Demonstration */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                
                {/* Main Image 1 */}
                <div className="w-[82%] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
                  <img
                    src="/assets/img/why-choose-img-1.jpg"
                    alt="Doctor Patient Interaction"
                    className="w-full h-[360px] sm:h-[440px] object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Overlapping Image 2 with Play Button */}
                <div 
                  className="absolute -bottom-8 -right-2 sm:-right-4 w-[55%] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#14BEF0] group cursor-pointer"
                  onClick={() => setVideoModalOpen(true)}
                >
                  <img
                    src="/assets/img/why-choose-img-2.jpg"
                    alt="Medical Lab and Teleconsult"
                    className="w-full h-[220px] sm:h-[260px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 flex items-center justify-center transition-colors">
                    <button
                      type="button"
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#14BEF0] text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform pulse"
                      aria-label="Play video"
                    >
                      <Play className="w-6 h-6 fill-current ml-1" />
                    </button>
                  </div>
                </div>

                {/* Decorative Vector */}
                <img
                  src="/assets/img/why-choose-img-vector.svg"
                  alt=""
                  className="absolute -top-6 -right-6 w-20 h-20 opacity-30 pointer-events-none"
                />
              </div>
            </div>

            {/* Right Column: Text & Feature Points */}
            <div className="lg:col-span-6 space-y-6">
              
              <div className="inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#DBE9A1]" />
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#DBE9A1]">
                  WHY CHOOSE OUR PLATFORM
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white leading-tight">
                Designed for Convenience, Trusted for Clinical Quality
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Whether you need immediate consultation from home or preferred appointment slots at nearby clinics, our digital platform bridges the gap between top doctors and patients seamlessly.
              </p>

              {/* 4 Detailed Points */}
              <div className="space-y-3.5 pt-1">
                {points.map((pt, idx) => {
                  const Icon = pt.icon;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#14BEF0]/20 text-[#14BEF0] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h3 className="text-sm sm:text-base font-bold text-white">
                            {pt.title}
                          </h3>
                          <span className="text-[10px] font-bold text-[#DBE9A1] bg-white/10 px-2 py-0.5 rounded">
                            {pt.badge}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {pt.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#appointment"
                  className="inline-flex items-center gap-2 bg-[#DBE9A1] hover:bg-white text-[#041C33] px-7 py-3.5 rounded text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 shadow-xl group"
                >
                  <span>BOOK CLINIC SLOT</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href="#video-consult"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white text-white hover:text-[#041C33] border border-white/20 px-7 py-3.5 rounded text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300"
                >
                  <Video className="w-4 h-4 text-[#14BEF0]" />
                  <span>CONSULT ONLINE NOW</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Video Demo Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-3xl bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-white/20">
            <button
              onClick={() => setVideoModalOpen(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="p-8 text-center text-white space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#14BEF0]/20 text-[#14BEF0] flex items-center justify-center mx-auto">
                <Video className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold">How Meditics Consultation Platform Works</h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Watch how easily you can select a medical specialty, connect with doctors in 60 seconds over live video call, and receive digital prescriptions instantly.
              </p>
              <div className="pt-2">
                <a
                  href="#video-consult"
                  onClick={() => setVideoModalOpen(false)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#14BEF0] text-white font-bold text-sm rounded-lg"
                >
                  <span>Try It Live Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
