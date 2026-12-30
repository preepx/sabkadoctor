import React, { useState, useMemo, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';
import VideoConsultHero from '../components/video-consult/VideoConsultHero';
import ConcernsQuickStrip from '../components/video-consult/ConcernsQuickStrip';
import SpecialtyConsultCard from '../components/video-consult/SpecialtyConsultCard';
import GuaranteeSection from '../components/video-consult/GuaranteeSection';
import ConsultHowItWorks from '../components/video-consult/ConsultHowItWorks';
import FaqSection from '../components/faq/FaqSection';
import VideoConsultationModal from '../components/video-consult/VideoConsultationModal';
import { MobileVideoConsultView } from '../mobile';
import {
  VIDEO_SPECIALTIES,
  CATEGORY_TABS,
} from '../components/video-consult/videoConsultData';

export default function VideoConsultPage({ initialSpecialtyId = 'all' }) {
  const [selectedCategory, setSelectedCategory] = useState(
    initialSpecialtyId && initialSpecialtyId !== 'all' ? initialSpecialtyId : 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [activeDoctor, setActiveDoctor] = useState(null);

  useEffect(() => {
    if (initialSpecialtyId) {
      setSelectedCategory(initialSpecialtyId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [initialSpecialtyId]);

  const filteredSpecialties = useMemo(() => {
    return VIDEO_SPECIALTIES.filter((item) => {
      const matchCat =
        selectedCategory === 'all' ||
        item.category === selectedCategory ||
        item.id === selectedCategory;

      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.symptoms.toLowerCase().includes(q) ||
        item.doctorName.toLowerCase().includes(q);

      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleStartConsult = (spec) => {
    setActiveDoctor({
      name: spec.doctorName || 'Dr. Sohel Islam',
      specialty: spec.title || 'General Physician',
      exp: spec.doctorExp || '14+ yrs exp',
      qual: spec.doctorQual || 'MBBS, MD',
      rating: spec.rating || '4.92',
      reviews: spec.reviews || '1840',
      fee: spec.fee || '₹499',
      img: spec.doctorImg || '/appointment-assets/Full-width doctor portrait.png',
    });
    setConsultModalOpen(true);
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <div className="bg-[#EAF3FC] min-h-screen text-slate-800 font-inter">
      {/* Mobile-only Video Consult View (< md) */}
      <MobileVideoConsultView
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filteredSpecialties={filteredSpecialties}
        onStartConsult={handleStartConsult}
        onResetFilters={handleResetFilters}
      />

      {/* Desktop & Tablet Video Consult View (md+) */}
      <div className="hidden md:block">
        {/* 1. Hero Section */}
        <VideoConsultHero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onQuickSymptomClick={(q) => setSearchQuery(q)}
          onInstantConsult={() => handleStartConsult(VIDEO_SPECIALTIES[0])}
        />

        {/* 2. Common Health Concerns Strip */}
        <ConcernsQuickStrip
          onSelectConcern={(concern) => {
            const matched =
              VIDEO_SPECIALTIES.find((s) => s.id === concern.id) || VIDEO_SPECIALTIES[0];
            handleStartConsult(matched);
          }}
          onSeeAll={() => {
            handleResetFilters();
            document
              .getElementById('video-specialties-grid')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 3. Category Filter Pills + All Medical Specialities Grid */}
        <section id="video-specialties-grid" className="bg-[#EAF3FC] pt-6 pb-6 sm:pt-8 sm:pb-8">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
            {/* Category Pill Tabs */}
            <div className="flex items-center gap-2.5 overflow-x-auto pb-3 no-scrollbar mb-6">
              {CATEGORY_TABS.map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-4 py-2 rounded-full text-[12px] sm:text-[13px] font-semibold whitespace-nowrap transition-all shrink-0 ${
                      isActive
                        ? 'bg-[#1469EE] text-white shadow-sm'
                        : 'bg-white text-[#0A1D37] border border-[#E2ECF5] hover:border-[#1469EE]/40'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Grid Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <h2 className="text-[22px] sm:text-[26px] font-bold text-[#0A1D37] tracking-[-0.02em]">
                  All Medical Specialities Available Online
                </h2>
                <p className="text-[13px] text-[#64748B] mt-0.5">
                  Showing {filteredSpecialties.length} specialties with certified doctors on call
                </p>
              </div>

              <button
                type="button"
                onClick={handleResetFilters}
                className="text-[13px] font-semibold text-[#1469EE] hover:underline self-start sm:self-auto"
              >
                Reset Filters
              </button>
            </div>

            {/* 3-Column Specialty Cards Grid */}
            {filteredSpecialties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredSpecialties.map((spec) => (
                  <SpecialtyConsultCard
                    key={spec.id}
                    spec={spec}
                    onConsult={handleStartConsult}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 text-center rounded-[20px] border border-[#E2ECF5]">
                <AlertCircle className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                <h4 className="text-base font-bold text-[#0A1D37]">No matching specialty found</h4>
                <p className="text-xs text-[#64748B] mt-1">
                  Try searching another symptom or reset filters.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-4 px-5 py-2 bg-[#1469EE] text-white text-xs font-bold rounded-[8px]"
                >
                  Show All Specialities
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 4. Our Guarantee To You */}
        <GuaranteeSection />

        {/* 5. How Online Doctor Consultation Works */}
        <ConsultHowItWorks />

        {/* 6. Common Questions (FAQ) */}
        <FaqSection />
      </div>

      {/* ================= 7. INTERACTIVE LIVE VIDEO CONSULTATION MODAL ================= */}
      <VideoConsultationModal
        isOpen={consultModalOpen}
        doctor={activeDoctor}
        onClose={() => setConsultModalOpen(false)}
      />
    </div>
  );
}
