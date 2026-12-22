import React, { useState } from 'react';
import { ArrowDown } from 'lucide-react';

const VIDEO_CALL_ITEMS = [
  {
    id: 'vc-1',
    initials: 'PS',
    doctorName: 'Dr. Priya Sharma',
    specialty: 'Gynaecology & Pregnancy',
    dateLabel: 'Mon, 15 Dec 2026',
    timeLabel: '6:40 PM',
    durationLabel: '18 min call',
    headerDuration: '18 min video call',
    status: 'Completed',
    filterGroup: 'Completed',
    hasPrescription: true,
    messages: [
      { sender: 'doctor', text: 'Hello Rahul, how are you feeling today?' },
      { sender: 'patient', text: 'Fever for 2 days and a mild headache.' },
      {
        sender: 'doctor',
        text: "Noted. I've sent your digital prescription to the app. Drink fluids and rest.",
      },
      { sender: 'patient', text: 'Thank you, doctor.' },
    ],
  },
  {
    id: 'vc-2',
    initials: 'SR',
    doctorName: 'Dr. Sneha Roy',
    specialty: 'Dermatology (Skin & Hair)',
    dateLabel: 'Fri, 12 Dec 2026',
    timeLabel: '11:00 AM',
    durationLabel: '12 min call',
    headerDuration: '12 min video call',
    status: 'Completed',
    filterGroup: 'Completed',
    hasPrescription: true,
    messages: [
      { sender: 'doctor', text: 'Hi, has the topical lotion helped with the dryness?' },
      { sender: 'patient', text: 'Yes doctor, redness has reduced quite a bit.' },
      {
        sender: 'doctor',
        text: 'Great progress. Continue for 5 more days and apply sunscreen daily.',
      },
      { sender: 'patient', text: 'Will do, thank you!' },
    ],
  },
  {
    id: 'vc-3',
    initials: 'SS',
    doctorName: 'Dr. Sohel Islam',
    specialty: 'General Physician',
    dateLabel: 'Tue, 9 Dec 2026',
    timeLabel: '4:15 PM',
    durationLabel: 'Not connected',
    headerDuration: 'Not connected',
    status: 'Missed',
    filterGroup: 'Missed',
    hasPrescription: true,
    messages: [
      {
        sender: 'doctor',
        text: 'We tried connecting to your video room at 4:15 PM, but the call could not connect.',
      },
      { sender: 'patient', text: 'Sorry doctor, I had a network drop. Can I reschedule?' },
      {
        sender: 'doctor',
        text: 'Sure, please pick a new slot from Booking history or start a quick consult.',
      },
    ],
  },
  {
    id: 'vc-4',
    initials: 'AS',
    doctorName: 'Dr. Ananya Sen',
    specialty: 'Psychiatry & Mental Health',
    dateLabel: 'Thu, 4 Dec 2026',
    timeLabel: '7:30 PM',
    durationLabel: '24 min call',
    headerDuration: '24 min video call',
    status: 'Follow-up open',
    filterGroup: 'Follow-up chat',
    hasPrescription: true,
    messages: [
      { sender: 'doctor', text: 'How has your sleep schedule been this week?' },
      { sender: 'patient', text: 'Much better, sleeping around 7 hours consistently.' },
      {
        sender: 'doctor',
        text: 'Glad to hear that. Your 7-day follow-up chat remains open if you have questions.',
      },
      { sender: 'patient', text: 'Thanks a lot, doctor.' },
    ],
  },
];

const FILTER_TABS = [
  { id: 'All', label: 'All (8)' },
  { id: 'Completed', label: 'Completed (6)' },
  { id: 'Missed', label: 'Missed (1)' },
  { id: 'Follow-up chat', label: 'Follow-up chat (5)' },
];

function getStatusPillStyle(status) {
  if (status === 'Completed') return 'bg-[#DCFCE7] text-[#15803D]';
  if (status === 'Missed') return 'bg-[#FEE2E2] text-[#DC2626]';
  return 'bg-[#E6F2FE] text-[#0B7CE6]';
}

export default function VideoCallHistoryView({ onDownloadPrescription }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(VIDEO_CALL_ITEMS[0].id);

  const filteredItems =
    activeFilter === 'All'
      ? VIDEO_CALL_ITEMS
      : VIDEO_CALL_ITEMS.filter((item) => item.filterGroup === activeFilter);

  const selectedCall =
    filteredItems.find((item) => item.id === selectedId) ||
    filteredItems[0] ||
    VIDEO_CALL_ITEMS[0];

  return (
    <div>
      {/* Header */}
      <h1 className="text-[21px] sm:text-[23px] font-bold text-[#0F172A]">
        Video call history
      </h1>
      <p className="text-[13px] text-[#64748B] mt-0.5">
        Review your past video consultations, and prescriptions
      </p>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5 mt-4 mb-5">
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveFilter(tab.id);
                const firstMatch =
                  tab.id === 'All'
                    ? VIDEO_CALL_ITEMS[0]
                    : VIDEO_CALL_ITEMS.find((item) => item.filterGroup === tab.id);
                if (firstMatch) setSelectedId(firstMatch.id);
              }}
              className={`px-4 py-1.5 rounded-full text-[12.5px] font-semibold transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-[#0B7CE6] to-[#34A4F6] text-white shadow-[0_4px_12px_rgba(14,133,242,0.25)]'
                  : 'bg-white text-[#334155] border border-slate-200/90 hover:border-[#74BAFA]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main 2-Column Content */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: Video Call Cards List */}
        <div className="xl:col-span-7 space-y-3.5">
          {filteredItems.map((call) => {
            const isSelected = selectedCall?.id === call.id;
            return (
              <button
                key={call.id}
                type="button"
                onClick={() => setSelectedId(call.id)}
                className={`w-full text-left bg-white rounded-[14px] px-4 py-4 sm:px-5 sm:py-4.5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] transition-all flex items-center justify-between gap-4 ${
                  isSelected
                    ? 'border-[1.5px] border-[#0B7CE6] ring-2 ring-blue-100/70'
                    : 'border border-white/90 hover:border-[#CBE6FD]'
                }`}
              >
                {/* Left Info */}
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0B7CE6] to-[#2BA0F6] text-white font-semibold text-[13px] flex items-center justify-center shrink-0 shadow-sm">
                    {call.initials}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold text-[#0F172A] leading-snug truncate">
                      {call.doctorName}
                    </h3>
                    <p className="text-[12.5px] text-[#64748B] truncate">
                      {call.specialty}
                    </p>
                    <p className="text-[12px] font-medium text-[#1877F2] mt-0.5">
                      {call.dateLabel} &bull; {call.timeLabel} &bull; {call.durationLabel}
                    </p>
                  </div>
                </div>

                {/* Right Status + Prescription */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-[11.5px] font-semibold ${getStatusPillStyle(
                      call.status
                    )}`}
                  >
                    {call.status}
                  </span>
                  {call.hasPrescription && (
                    <span className="text-[12px] font-semibold text-[#15803D]">
                      Prescription &#10003;
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Chat & Prescription Panel */}
        {selectedCall && (
          <div className="xl:col-span-5 bg-white rounded-[16px] shadow-[0_6px_24px_rgba(15,23,42,0.06)] border border-white/90 overflow-hidden">
            {/* Blue Header */}
            <div className="bg-[linear-gradient(90deg,#0061CD_0%,#47B8F7_100%)] px-5 py-4 text-white">
              <h3 className="text-[16px] font-bold text-white leading-snug">
                {selectedCall.doctorName}
              </h3>
              <p className="text-[12px] text-white/90 mt-0.5">
                {selectedCall.dateLabel} &bull; {selectedCall.headerDuration}
              </p>
            </div>

            {/* Chat Bubbles */}
            <div className="p-4 sm:p-5 space-y-3">
              {selectedCall.messages.map((msg, idx) =>
                msg.sender === 'doctor' ? (
                  <div
                    key={idx}
                    className="bg-[#EFF4FA] text-[#1E293B] text-[12.5px] px-3.5 py-2.5 rounded-[12px] max-w-[85%] leading-relaxed"
                  >
                    {msg.text}
                  </div>
                ) : (
                  <div
                    key={idx}
                    className="bg-gradient-to-r from-[#0B7CE6] to-[#34A4F6] text-white text-[12.5px] px-3.5 py-2.5 rounded-[12px] max-w-[82%] ml-auto leading-relaxed shadow-sm"
                  >
                    {msg.text}
                  </div>
                )
              )}
            </div>

            {/* Download Prescription CTA */}
            <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1">
              <button
                type="button"
                onClick={() =>
                  onDownloadPrescription &&
                  onDownloadPrescription({
                    doctorName: selectedCall.doctorName,
                    specialty: selectedCall.specialty,
                    type: 'Digital Prescription',
                    dateTime: `${selectedCall.dateLabel} • ${selectedCall.timeLabel}`,
                    status: 'Completed',
                    fee: 499,
                    notes: `Digital prescription from your ${selectedCall.headerDuration} with ${selectedCall.doctorName}.`,
                  })
                }
                className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-[#0B7CE6] to-[#34A4F6] text-white text-[13px] font-semibold shadow-[0_4px_14px_rgba(14,133,242,0.28)] hover:brightness-105 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2"
              >
                <span>Download prescription</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
