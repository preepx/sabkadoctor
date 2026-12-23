import React, { useState } from 'react';

const BOOKING_HISTORY_ITEMS = [
  {
    id: 'bk-2041',
    ref: 'Ref SD-2041',
    initials: 'PS',
    doctorName: 'Dr. Priya Sharma',
    specialty: 'Gynaecology & Pregnancy',
    type: 'Video consult',
    dateTime: 'Fri, 19 Dec • 6:00 PM',
    status: 'Upcoming',
    fee: 499,
    notes: 'Upcoming 60-second HD video consultation. You can join 5 minutes before the slot.',
  },
  {
    id: 'bk-2031',
    ref: 'Ref SD-2031',
    initials: 'PS',
    doctorName: 'Dr. Priya Sharma',
    specialty: 'Gynaecology & Pregnancy',
    type: 'Video consult',
    dateTime: 'Mon, 15 Dec • 6:40 PM',
    status: 'Completed',
    fee: 499,
    notes: 'Consultation completed. Digital prescription and 7-day follow-up chat included.',
  },
  {
    id: 'bk-2028',
    ref: 'Ref SD-2028',
    initials: 'SR',
    doctorName: 'Dr. Sneha Roy',
    specialty: 'Dermatology (Skin & Hair)',
    type: 'Clinic visit',
    dateTime: 'Fri, 12 Dec • 11:00 AM',
    status: 'Completed',
    fee: 750,
    notes: 'In-clinic consultation completed. Receipt and prescription available.',
  },
  {
    id: 'bk-2024',
    ref: 'Ref SD-2024',
    initials: 'SS',
    doctorName: 'Dr. Sohel Islam',
    specialty: 'General Physician',
    type: 'Video consult',
    dateTime: 'Tue, 9 Dec • 4:15 PM',
    status: 'Cancelled',
    fee: 399,
    notes: 'Cancelled prior to scheduled time. Refund of ₹399 initiated to original payment method.',
  },
];

const FILTER_TABS = [
  { id: 'All', label: 'All (12)' },
  { id: 'Upcoming', label: 'Upcoming (1)' },
  { id: 'Completed', label: 'Completed (9)' },
  { id: 'Cancelled', label: 'Cancelled (2)' },
];

function getStatusStyles(status) {
  if (status === 'Upcoming') {
    return {
      bar: 'bg-[#0B7CE6]',
      pill: 'bg-[#E6F2FE] text-[#0B7CE6]',
    };
  }
  if (status === 'Completed') {
    return {
      bar: 'bg-[#15803D]',
      pill: 'bg-[#DCFCE7] text-[#15803D]',
    };
  }
  return {
    bar: 'bg-[#DC2626]',
    pill: 'bg-[#FEE2E2] text-[#DC2626]',
  };
}

export default function BookingHistoryView({ onOpenDetails, onBookAgain, onReschedule }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredBookings =
    activeFilter === 'All'
      ? BOOKING_HISTORY_ITEMS
      : BOOKING_HISTORY_ITEMS.filter((item) => item.status === activeFilter);

  return (
    <div>
      {/* Header */}
      <h1 className="text-[21px] sm:text-[23px] font-bold text-[#0F172A]">
        Booking history
      </h1>
      <p className="text-[13px] text-[#64748B] mt-0.5">
        All your consultations and clinic appointments in one place
      </p>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5 mt-4 mb-5">
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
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
        {/* Left: Booking Cards List */}
        <div className="xl:col-span-8 space-y-3.5">
          {filteredBookings.map((booking) => {
            const styles = getStatusStyles(booking.status);

            return (
              <div
                key={booking.id}
                className="bg-white rounded-[14px] px-4 py-4 sm:px-5 sm:py-4.5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] border border-white/90 hover:border-[#CBE6FD] transition-all flex items-stretch gap-3.5 sm:gap-4"
              >
                {/* Left Vertical Status Bar */}
                <div className={`w-[3px] rounded-full shrink-0 ${styles.bar}`} />

                <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Left: Avatar + Doctor Info */}
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0B7CE6] to-[#2BA0F6] text-white font-semibold text-[13px] flex items-center justify-center shrink-0 shadow-sm">
                      {booking.initials}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-[15px] font-bold text-[#0F172A] leading-snug truncate">
                        {booking.doctorName}
                      </h3>
                      <p className="text-[12.5px] text-[#64748B] truncate">
                        {booking.specialty}
                      </p>
                      <p className="text-[12px] font-medium text-[#1877F2] mt-0.5">
                        {booking.type} &bull; {booking.dateTime}
                      </p>
                      <p className="text-[11.5px] text-[#64748B] mt-1">
                        {booking.ref}
                      </p>
                    </div>
                  </div>

                  {/* Right: Price + Status + Action Buttons */}
                  <div className="flex flex-col sm:items-end justify-between gap-2.5 shrink-0">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[14.5px] font-bold text-[#0F172A]">
                        &#8377;{booking.fee}
                      </span>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-[11.5px] font-semibold ${styles.pill}`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {booking.status === 'Upcoming' ? (
                        <>
                          <button
                            type="button"
                            onClick={() => onOpenDetails(booking)}
                            className="px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-[#0F172A] text-[12px] font-semibold hover:bg-slate-50 transition-colors"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => onReschedule(booking)}
                            className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#0D7DE7] to-[#34A4F6] text-white text-[12px] font-semibold shadow-[0_4px_12px_rgba(14,133,242,0.24)] hover:brightness-105 transition-all"
                          >
                            Reschedule
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => onBookAgain(booking)}
                            className="px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-[#0F172A] text-[12px] font-semibold hover:bg-slate-50 transition-colors"
                          >
                            Book again
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenDetails(booking)}
                            className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#0D7DE7] to-[#34A4F6] text-white text-[12px] font-semibold shadow-[0_4px_12px_rgba(14,133,242,0.24)] hover:brightness-105 transition-all"
                          >
                            {booking.status === 'Completed' ? 'View receipt' : 'Refund'}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Summary Column */}
        <div className="xl:col-span-4 space-y-4">
          {/* Card 1: Total Spent on Consultations */}
          <div className="relative rounded-[16px] overflow-hidden p-5 text-white shadow-[0_10px_26px_rgba(0,97,205,0.2)] bg-[linear-gradient(90deg,#0061CD_0%,#47B8F7_100%)]">
            <img
              src="/profile-assets/Decorative Circle.png"
              alt=""
              className="absolute -right-4 -top-6 w-[110px] h-auto pointer-events-none select-none opacity-80"
            />
            <img
              src="/profile-assets/Decorative Circle (1).png"
              alt=""
              className="absolute -right-8 -bottom-8 w-[105px] h-auto pointer-events-none select-none opacity-80"
            />

            <div className="relative z-10">
              <p className="text-[11px] font-bold tracking-[0.06em] uppercase text-white/90">
                TOTAL SPENT ON CONSULTATIONS
              </p>
              <p className="text-[28px] font-bold text-white mt-2 leading-tight">
                &#8377;1,249
              </p>
              <p className="text-[12px] text-white/85 mt-1">
                From 9 completed bookings
              </p>
            </div>
          </div>

          {/* Card 2: Next Booking */}
          <div className="rounded-[16px] p-5 border border-[#5FB2F9] bg-[linear-gradient(180deg,#F5FAFF_0%,#CBE7FD_100%)] shadow-[0_6px_22px_rgba(14,133,242,0.08)]">
            <p className="text-[11px] font-bold tracking-[0.06em] uppercase text-[#0F172A]">
              NEXT BOOKING
            </p>
            <h3 className="text-[18px] font-bold text-[#0F172A] mt-2 leading-snug">
              Dr. Priya Sharma
            </h3>
            <p className="text-[12.5px] text-[#475569] mt-1">
              Fri, 19 Dec &bull; 6:00 PM &bull; Video consult
            </p>

            <button
              type="button"
              onClick={() => onReschedule(BOOKING_HISTORY_ITEMS[0])}
              className="w-full mt-4 py-2.5 px-4 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] hover:brightness-105 text-white text-[13px] font-semibold shadow-[0_4px_14px_rgba(14,133,242,0.28)] transition-all"
            >
              Reschedule booking
            </button>
          </div>

          {/* Card 3: Need Help With a Booking */}
          <div className="bg-white rounded-[16px] p-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] border border-white/90">
            <h3 className="text-[15.5px] font-bold text-[#0F172A]">
              Need help with a booking?
            </h3>
            <p className="text-[12.5px] text-[#64748B] mt-1.5 leading-relaxed">
              Our support team can change, cancel or refund a booking for you.
            </p>

            <button
              type="button"
              onClick={() =>
                onOpenDetails({
                  doctorName: 'Sabka Doctor Support',
                  specialty: 'Booking Assistance',
                  type: '24/7 Patient Care',
                  dateTime: 'support@sabkadoctor.com',
                  status: 'Completed',
                  fee: 0,
                  notes:
                    'Need to change, cancel, or check a refund? Contact support@sabkadoctor.com with your booking reference (e.g. Ref SD-2041).',
                })
              }
              className="mt-3.5 px-4 py-1.5 rounded-full bg-[#E6F2FE] hover:bg-[#D5EAFC] text-[#0B7CE6] text-[12px] font-semibold transition-colors"
            >
              Contact support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
