import React from 'react';

const GUARANTEES = [
  {
    title: '100% Verified Doctors',
    description:
      'Rigorous background verification of medical registration with NMC and experience credentials.',
    iconSrc: '/video-consult-assets/Container (2).svg',
    cardBg: 'bg-[#F4F7FE]',
    iconBg: 'bg-[#E4ECFD]',
  },
  {
    title: 'Valid Digital Prescription',
    description:
      'Receive certified digital prescription with doctor registration number, valid at all pharmacies across India.',
    iconSrc: '/video-consult-assets/Icon Container.svg',
    cardBg: 'bg-[#F4F7FE]',
    iconBg: 'bg-[#E4ECFD]',
  },
  {
    title: 'Free 7 Days Follow-up',
    description:
      'Chat with the same doctor for the next 7 days for questions, medicine doubts or lab report review.',
    iconSrc: '/video-consult-assets/Icon Container (1).svg',
    cardBg: 'bg-[#EDF6F1]',
    iconBg: 'bg-[#D6EDE2]',
  },
  {
    title: '100% Private & Safe',
    description:
      'End-to-end encrypted consultations. Your medical records and chat history remain completely confidential.',
    iconSrc: '/video-consult-assets/Icon Container (2).svg',
    cardBg: 'bg-[#F4F7FE]',
    iconBg: 'bg-[#E4ECFD]',
  },
];

/**
 * "OUR GUARANTEE TO YOU — Why 50,000+ Patients Trust Sabka Doctor Online Consult" section.
 */
export default function GuaranteeSection() {
  return (
    <section className="bg-white py-10 sm:py-14 font-inter">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[24px] border border-[#E2ECF5] p-6 sm:p-10 lg:p-12">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="block text-[11px] font-bold uppercase tracking-[0.06em] text-[#1D5FD6]">
              OUR GUARANTEE TO YOU
            </span>
            <h2 className="text-[24px] sm:text-[30px] lg:text-[34px] font-bold text-[#0A1D37] tracking-[-0.02em] leading-tight mt-2">
              Why 50,000+ Patients Trust
              <br />
              Sabka Doctor Online Consult
            </h2>
            <p className="text-[13px] sm:text-[14px] text-[#64748B] mt-2">
              High quality healthcare accessible instantly from the comfort of your home
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {GUARANTEES.map((item) => (
              <div
                key={item.title}
                className={`${item.cardBg} border border-[#E2ECF5]/70 rounded-[16px] p-5 sm:p-6 text-center flex flex-col items-center`}
              >
                <div
                  className={`w-11 h-11 rounded-full ${item.iconBg} flex items-center justify-center mb-4`}
                >
                  <img src={item.iconSrc} alt="" className="w-5 h-5" />
                </div>
                <h3 className="text-[14px] sm:text-[15px] font-bold text-[#0A1D37] mb-2">
                  {item.title}
                </h3>
                <p className="text-[11.5px] sm:text-[12px] text-[#64748B] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
