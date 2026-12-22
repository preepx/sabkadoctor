import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';

const NOTIFICATION_ITEMS = [
  {
    key: 'bookingReminders',
    title: 'Booking reminders',
    subtitle: 'Get a reminder 1 hour before each consultation',
  },
  {
    key: 'smsUpdates',
    title: 'SMS updates',
    subtitle: 'Booking confirmations and OTP alerts',
  },
  {
    key: 'emailUpdates',
    title: 'Email updates',
    subtitle: 'Receipts and prescription copies by email',
  },
  {
    key: 'offersTips',
    title: 'Offers and health tips',
    subtitle: 'Occasional promotions and wellness articles',
  },
];

export default function SettingsView({ onOpenActionModal, onChangeMobile }) {
  const [toggles, setToggles] = useState({
    bookingReminders: true,
    smsUpdates: true,
    emailUpdates: false,
    offersTips: false,
  });
  const [language, setLanguage] = useState('English');

  const handleToggle = (key) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div>
      {/* Header */}
      <h1 className="text-[21px] sm:text-[23px] font-bold text-[#0F172A]">
        Settings
      </h1>
      <p className="text-[13px] text-[#64748B] mt-0.5 mb-5">
        Manage your personal details, notifications and privacy
      </p>

      {/* Main 2-Column Content */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: Notifications Card */}
        <div className="xl:col-span-7 bg-white rounded-[16px] p-5 sm:p-6 shadow-[0_4px_20px_rgba(15,23,42,0.04)] border border-white/90">
          <h2 className="text-[17px] font-bold text-[#0F172A] mb-2">
            Notifications
          </h2>

          <div className="divide-y divide-slate-100">
            {NOTIFICATION_ITEMS.map((item) => {
              const isOn = toggles[item.key];
              return (
                <div
                  key={item.key}
                  className="py-4 first:pt-2 last:pb-1 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-[14px] font-semibold text-[#0F172A]">
                      {item.title}
                    </p>
                    <p className="text-[12.5px] text-[#64748B] mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={isOn}
                    aria-label={item.title}
                    onClick={() => handleToggle(item.key)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                      isOn ? 'bg-[#0B7CE6]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        isOn ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column */}
        <div className="xl:col-span-5 space-y-4">
          {/* Card 1: Privacy & Security */}
          <div className="bg-white rounded-[16px] p-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] border border-white/90">
            <h2 className="text-[16px] font-bold text-[#0F172A] mb-1.5">
              Privacy &amp; security
            </h2>

            <div className="divide-y divide-slate-100">
              <button
                type="button"
                onClick={() => onChangeMobile && onChangeMobile()}
                className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50/70 rounded-lg px-1 transition-colors"
              >
                <div>
                  <p className="text-[13.5px] font-semibold text-[#0F172A]">
                    Change mobile number
                  </p>
                  <p className="text-[12px] text-[#64748B]">
                    Verify with a one-time code
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#0B7CE6] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenActionModal &&
                  onOpenActionModal({
                    doctorName: 'Login Activity',
                    specialty: 'Security & Sessions',
                    type: 'Active Session',
                    dateTime: 'Chrome on Windows • Bengaluru, IN',
                    status: 'Completed',
                    fee: 0,
                    notes:
                      'Your account is currently signed in on Chrome (Windows). No unrecognized sign-in attempts detected.',
                  })
                }
                className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50/70 rounded-lg px-1 transition-colors"
              >
                <div>
                  <p className="text-[13.5px] font-semibold text-[#0F172A]">
                    Login activity
                  </p>
                  <p className="text-[12px] text-[#64748B]">
                    See where your account was used
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#0B7CE6] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenActionModal &&
                  onOpenActionModal({
                    doctorName: 'Download My Data',
                    specialty: 'Account & Medical Archive',
                    type: 'Data Export',
                    dateTime: 'JSON / PDF Bundle',
                    status: 'Completed',
                    fee: 0,
                    notes:
                      'Your personal profile, consultation history, and digital prescriptions can be exported here once backend export is connected.',
                  })
                }
                className="w-full py-3 pb-1 flex items-center justify-between gap-3 text-left hover:bg-slate-50/70 rounded-lg px-1 transition-colors"
              >
                <div>
                  <p className="text-[13.5px] font-semibold text-[#0F172A]">
                    Download my data
                  </p>
                  <p className="text-[12px] text-[#64748B]">
                    Get a copy of your records
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#0B7CE6] shrink-0" />
              </button>
            </div>
          </div>

          {/* Card 2: Language */}
          <div className="bg-white rounded-[16px] p-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] border border-white/90">
            <h2 className="text-[16px] font-bold text-[#0F172A] mb-3">
              Language
            </h2>

            <div className="flex items-center gap-2.5">
              {['English', 'Hindi'].map((lang) => {
                const isSelected = language === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    className={`px-4 py-1.5 rounded-full text-[12.5px] font-semibold transition-all ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#0B7CE6] to-[#34A4F6] text-white shadow-sm'
                        : 'bg-white text-[#334155] border border-slate-200 hover:border-[#74BAFA]'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>

            <p className="text-[12px] text-[#64748B] mt-3">
              App and messages will use your chosen language.
            </p>
          </div>

          {/* Card 3: Delete Account */}
          <div className="bg-[#F7E4E6] rounded-[16px] p-5 border border-[#F2C7CC]">
            <h2 className="text-[16px] font-bold text-[#991B1B]">
              Delete account
            </h2>
            <p className="text-[12.5px] text-[#991B1B]/90 mt-1.5 leading-relaxed">
              This removes your profile and cancels upcoming bookings. Medical records are kept as
              required by law.
            </p>

            <div className="mt-3.5 flex justify-center sm:justify-start">
              <button
                type="button"
                onClick={() =>
                  onOpenActionModal &&
                  onOpenActionModal({
                    doctorName: 'Account Deletion Request',
                    specialty: 'Privacy & Data Retention',
                    type: 'Deletion Request',
                    dateTime: 'Under Review',
                    status: 'Cancelled',
                    fee: 0,
                    notes:
                      'Account deletion removes your profile and cancels upcoming bookings. Medical records are retained only as required by applicable law.',
                  })
                }
                className="px-5 py-1.5 rounded-full bg-white text-[#991B1B] text-[12px] font-semibold shadow-sm hover:bg-red-50 transition-colors"
              >
                Request deletion
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
