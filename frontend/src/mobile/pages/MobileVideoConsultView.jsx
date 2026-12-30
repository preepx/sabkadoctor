import React from 'react';
import {
  Search,
  Video,
  Stethoscope,
  ArrowRight,
  BadgeCheck,
  Star,
  AlertCircle,
} from 'lucide-react';
import {
  POPULAR_SYMPTOMS,
  QUICK_CONCERNS,
  VIDEO_SPECIALTIES,
} from '../../components/video-consult/videoConsultData';

const MOBILE_CATEGORY_TABS = [
  { id: 'all', label: 'All (4+)' },
  { id: 'general-physician', label: 'Physician' },
  { id: 'gynaecology', label: "Women's" },
  { id: 'dermatology', label: 'Skin & Hair' },
  { id: 'sexology', label: 'Sexual Health' },
  { id: 'psychiatry', label: 'Mental Health' },
  { id: 'pediatrics', label: 'Child Care' },
];

const CONCERN_STYLE_MAP = {
  gynaecology: { bg: 'bg-[#E0F2FE]', text: 'text-[#0B7CE6]' },
  dermatology: { bg: 'bg-[#E0F2FE]', text: 'text-[#0B7CE6]' },
  sexology: { bg: 'bg-[#EDE9FE]', text: 'text-[#7C3AED]' },
  psychiatry: { bg: 'bg-[#FEE2E2]', text: 'text-[#DC2626]' },
};

export default function MobileVideoConsultView({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  filteredSpecialties,
  onStartConsult,
  onResetFilters,
}) {
  const featuredDoctor = VIDEO_SPECIALTIES[0];
  const topConcerns = QUICK_CONCERNS.slice(0, 4);

  const handleSeeAllConcerns = () => {
    onSelectCategory('all');
    onSearchChange('');
    document
      .getElementById('mobile-specialists-online')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="md:hidden bg-[#F7FAFE] min-h-screen pb-24 pt-2 font-inter">
      <div className="max-w-md mx-auto px-4">
        {/* 1. Header Row */}
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-[23px] font-extrabold text-[#0F172A] tracking-[-0.02em] leading-tight">
            Video Consult
          </h1>

          <span className="px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#86EFAC] text-[#15803D] text-[11.5px] font-bold inline-flex items-center gap-1.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
            <span>~45s wait</span>
          </span>
        </div>

        {/* 2. Search Bar */}
        <div className="mt-3">
          <div className="bg-white border border-[#DCE6F2] rounded-full px-4 py-2.5 flex items-center gap-2.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
            <Search className="w-4 h-4 text-[#64748B] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search symptoms, specialty or doctor..."
              className="w-full bg-transparent text-[13px] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
            />
          </div>
        </div>

        {/* 3. Horizontal Symptom Pills */}
        <div className="mt-3 flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {POPULAR_SYMPTOMS.map((symptom) => {
            const isActive =
              searchQuery.trim().toLowerCase() === symptom.query.toLowerCase();
            return (
              <button
                key={symptom.label}
                type="button"
                onClick={() =>
                  onSearchChange(isActive ? '' : symptom.query)
                }
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap shrink-0 transition-all border ${
                  isActive
                    ? 'bg-[#0B7CE6] text-white border-[#0B7CE6] shadow-sm'
                    : 'bg-white border-[#DCE6F2] text-[#0F172A] hover:border-[#0B7CE6]'
                }`}
              >
                {symptom.label}
              </button>
            );
          })}
        </div>

        {/* 4. Instant Doctor Card */}
        <div className="mt-4 bg-white rounded-[20px] border border-[#E2ECF5] shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-[52px] h-[52px] rounded-full overflow-hidden border border-[#DCE6F2] bg-[#EAF3FC] shrink-0">
                <img
                  src={featuredDoctor.doctorImg}
                  alt={featuredDoctor.doctorName}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[#0B7CE6] leading-tight">
                  Instant Doctor • Online
                </p>
                <h2 className="text-[15.5px] font-bold text-[#0F172A] truncate mt-0.5">
                  {featuredDoctor.doctorName}
                </h2>
                <p className="text-[11.5px] text-[#64748B] truncate mt-0.5">
                  Physician • 14+ yrs • ★ {featuredDoctor.rating}
                </p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <p className="text-[17px] font-extrabold text-[#0F172A] leading-tight">
                {featuredDoctor.fee}
              </p>
              <p className="text-[11px] text-[#64748B] mt-0.5">7-day chat</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onStartConsult(featuredDoctor)}
            className="mt-3.5 w-full py-2.5 px-4 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[13px] font-semibold shadow-[0_6px_16px_rgba(14,133,242,0.28)] inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <Video className="w-4 h-4 fill-white" />
            <span>Start Instant Consult</span>
          </button>
        </div>

        {/* 5. Common Concerns */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[16px] font-bold text-[#0F172A]">
              Common Concerns
            </h2>
            <button
              type="button"
              onClick={handleSeeAllConcerns}
              className="text-[12.5px] font-semibold text-[#0B7CE6]"
            >
              See all
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {topConcerns.map((concern) => {
              const style = CONCERN_STYLE_MAP[concern.id] || {
                bg: 'bg-[#E0F2FE]',
                text: 'text-[#0B7CE6]',
              };
              const matchedSpec =
                VIDEO_SPECIALTIES.find((s) => s.id === concern.id) ||
                VIDEO_SPECIALTIES[0];

              return (
                <button
                  key={concern.id}
                  type="button"
                  onClick={() => onStartConsult(matchedSpec)}
                  className="text-left bg-white rounded-[16px] border border-[#E2ECF5] p-3.5 shadow-[0_4px_14px_rgba(15,23,42,0.03)] flex flex-col justify-between min-h-[118px] active:scale-[0.98] transition-transform"
                >
                  <div>
                    <div
                      className={`w-9 h-9 rounded-full ${style.bg} flex items-center justify-center`}
                    >
                      <Stethoscope className={`w-4 h-4 ${style.text}`} />
                    </div>
                    <p className="text-[13px] font-bold text-[#0F172A] mt-2.5 leading-snug">
                      {concern.title}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[12px]">
                    <span className="font-bold text-[#0F172A]">
                      {concern.fee}
                    </span>
                    <span className="font-semibold text-[#0B7CE6] inline-flex items-center gap-1">
                      <span>Consult</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 6. Specialists Online */}
        <div id="mobile-specialists-online" className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[16px] font-bold text-[#0F172A]">
              Specialists Online
            </h2>
            <button
              type="button"
              onClick={onResetFilters}
              className="text-[12.5px] font-semibold text-[#0B7CE6]"
            >
              Reset
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            {MOBILE_CATEGORY_TABS.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectCategory(tab.id)}
                  className={`px-4 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap shrink-0 transition-all ${
                    isActive
                      ? 'bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white shadow-[0_4px_12px_rgba(14,133,242,0.25)]'
                      : 'bg-white border border-[#DCE6F2] text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Specialist Cards */}
          {filteredSpecialties.length > 0 ? (
            <div className="mt-2 space-y-3">
              {filteredSpecialties.map((spec) => (
                <div
                  key={spec.id}
                  className="bg-white rounded-[18px] border border-[#E2ECF5] shadow-[0_4px_16px_rgba(15,23,42,0.04)] p-2.5 flex items-center justify-between gap-2.5"
                >
                  {/* Left Doctor Info Panel */}
                  <div className="flex-1 min-w-0 bg-[#F8FAFD] rounded-[14px] p-2.5 flex items-center gap-2.5">
                    <div className="w-[56px] h-[64px] rounded-[12px] overflow-hidden bg-[#DBEAFE] shrink-0">
                      <img
                        src={spec.doctorImg}
                        alt={spec.doctorName}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <h3 className="text-[13.5px] font-bold text-[#0F172A] truncate">
                          {spec.doctorName}
                        </h3>
                        <BadgeCheck className="w-3.5 h-3.5 text-[#0B7CE6] shrink-0" />
                      </div>

                      <p className="text-[10.5px] text-[#64748B] truncate mt-0.5">
                        {spec.doctorExp} • {spec.doctorQual}
                      </p>

                      <div className="flex items-center gap-1 mt-0.5 text-[11px] font-bold text-[#D97706]">
                        <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
                        <span>
                          {spec.rating} ({spec.reviews})
                        </span>
                      </div>

                      <p className="text-[11px] font-bold text-[#0F172A] truncate mt-0.5">
                        {spec.title}
                      </p>

                      <div className="flex items-center gap-1 mt-0.5 text-[10px] font-semibold text-[#15803D]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                        <span>{spec.waitTime} wait</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Price + CONSULT CTA */}
                  <div className="shrink-0 flex flex-col items-end justify-center pr-1 text-right">
                    <div className="flex items-baseline gap-1">
                      <span className="text-[15px] font-extrabold text-[#0F172A]">
                        {spec.fee}
                      </span>
                      {spec.originalFee && (
                        <span className="text-[11px] text-[#94A3B8] line-through">
                          {spec.originalFee}
                        </span>
                      )}
                    </div>
                    <p className="text-[8.5px] text-[#94A3B8] mt-0.5 whitespace-nowrap">
                      Inc. 7-Day Free Followup
                    </p>

                    <button
                      type="button"
                      onClick={() => onStartConsult(spec)}
                      className="mt-2.5 px-5 py-2 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[11.5px] font-bold uppercase tracking-wide shadow-[0_6px_14px_rgba(14,133,242,0.25)] active:scale-[0.97] transition-transform"
                    >
                      CONSULT
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-2 bg-white rounded-[18px] border border-[#E2ECF5] p-8 text-center">
              <AlertCircle className="w-8 h-8 text-[#94A3B8] mx-auto mb-2" />
              <p className="text-[14px] font-bold text-[#0F172A]">
                No specialists found
              </p>
              <p className="text-[12px] text-[#64748B] mt-1">
                Try another symptom or reset your filters.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-3 px-4 py-1.5 rounded-full bg-[#0B7CE6] text-white text-[12px] font-semibold"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
