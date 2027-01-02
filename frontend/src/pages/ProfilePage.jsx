import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { X, FileText, Download, Bell, ShieldCheck, LogOut } from 'lucide-react';
import ProfileSidebar from '../components/profile/ProfileSidebar';
import ProfileBannerCard from '../components/profile/ProfileBannerCard';
import ProfileStatsRow from '../components/profile/ProfileStatsRow';
import BookingHistoryCard from '../components/profile/BookingHistoryCard';
import UpcomingConsultationCard from '../components/profile/UpcomingConsultationCard';
import ProfileEditView from '../components/profile/ProfileEditView';
import BookingHistoryView from '../components/profile/BookingHistoryView';
import VideoCallHistoryView from '../components/profile/VideoCallHistoryView';
import SettingsView from '../components/profile/SettingsView';
import { profileApi } from '../config/api';

const RECENT_BOOKINGS = [
  {
    id: 'bk-1',
    initials: 'PS',
    doctorName: 'Dr. Priya Sharma',
    specialty: 'Gynaecology & Pregnancy',
    type: 'Video consult',
    dateTime: 'Mon, 15 Dec • 6:40 PM',
    status: 'Completed',
    fee: 499,
    notes: 'Follow-up advised after 7 days. Prescription uploaded.',
  },
  {
    id: 'bk-2',
    initials: 'SR',
    doctorName: 'Dr. Sneha Roy',
    specialty: 'Dermatology (Skin & Hair)',
    type: 'Clinic visit',
    dateTime: 'Fri, 12 Dec • 11:00 AM',
    status: 'Completed',
    fee: 750,
    notes: 'In-clinic skin evaluation completed at Indiranagar branch.',
  },
  {
    id: 'bk-3',
    initials: 'SS',
    doctorName: 'Dr. Sohel Islam',
    specialty: 'General Physician',
    type: 'Video consult',
    dateTime: 'Tue, 9 Dec • 4:15 PM',
    status: 'Cancelled',
    fee: 399,
    notes: 'Cancelled by patient prior to scheduled slot. Refund processed.',
  },
];

const UPCOMING_CONSULTATION = {
  doctorName: 'Dr. Priya Sharma',
  specialty: 'Gynaecology & Pregnancy',
  dateTime: 'Fri, 19 Dec • 6:00 PM',
  type: 'Video consult',
  fee: 499,
  connectNote: 'Doctor connects in ~60 secs',
};

const SAMPLE_PRESCRIPTIONS = [
  {
    id: 'rx-1',
    title: 'General Wellness & Vitamin Supplementation',
    doctorName: 'Dr. Priya Sharma',
    date: '15 Dec 2026',
    medicinesCount: 3,
  },
  {
    id: 'rx-2',
    title: 'Dermatology Topical Care Plan',
    doctorName: 'Dr. Sneha Roy',
    date: '12 Dec 2026',
    medicinesCount: 2,
  },
];

function formatMobileDisplay(rawMobile) {
  if (!rawMobile) return '+91 98765 43210';
  const digits = String(rawMobile).replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return rawMobile;
}

function formatCreatedAt(rawDate) {
  if (!rawDate) return '2 Oct 2026';
  const d = new Date(rawDate);
  if (Number.isNaN(d.getTime())) return '2 Oct 2026';
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function buildInitialProfile(user) {
  return {
    fullName: user?.fullName || user?.name || 'Rahul Sharma',
    mobileNumber: formatMobileDisplay(user?.mobileNumber),
    email: user?.email || 'rahul@example.com',
    age: user?.age || 28,
    gender: user?.gender || 'Male',
    photoUrl: user?.photoUrl || '',
    createdAtLabel: formatCreatedAt(user?.createdAt),
  };
}

const VALID_TABS = new Set(['profile', 'bookings', 'video-calls', 'prescriptions', 'settings']);

export default function ProfilePage({ user, onUserUpdate, onLogout, onJoinVideoRoom }) {
  const { tab } = useParams();
  const navigate = useNavigate();
  const activeTab = VALID_TABS.has(tab) ? tab : 'profile';

  const handleSelectTab = (nextTab) => {
    setIsEditing(false);
    setSaveError('');
    navigate(nextTab === 'profile' ? '/profile' : `/profile/${nextTab}`);
  };
  const [profile, setProfile] = useState(() => buildInitialProfile(user));
  const [isEditing, setIsEditing] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [profileLoadError, setProfileLoadError] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    if (user) {
      setProfile(buildInitialProfile(user));
    }
  }, [user]);

  useEffect(() => {
    const token = localStorage.getItem('meditics_token');
    if (!token) return;

    let cancelled = false;
    profileApi
      .getProfile()
      .then((res) => {
        if (cancelled) return;
        const dbUser = res?.user || res?.data?.user;
        if (dbUser) {
          localStorage.setItem('meditics_user', JSON.stringify(dbUser));
          setProfile(buildInitialProfile(dbUser));
          onUserUpdate && onUserUpdate(dbUser);
        }
      })
      .catch((err) => {
        if (cancelled) return;
        setProfileLoadError(err?.message || 'Could not sync latest profile from server.');
      });

    return () => {
      cancelled = true;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSaveProfile = async (payload) => {
    setSavingProfile(true);
    setSaveError('');
    try {
      const res = await profileApi.updateProfile(payload);
      const updatedUser = res?.user || res?.data?.user;
      if (updatedUser) {
        localStorage.setItem('meditics_user', JSON.stringify(updatedUser));
        setProfile(buildInitialProfile(updatedUser));
        onUserUpdate && onUserUpdate(updatedUser);
      }
      setIsEditing(false);
    } catch (err) {
      setSaveError(err.message || 'Could not save profile changes.');
    } finally {
      setSavingProfile(false);
    }
  };

  const counts = {
    totalBookings: 12,
    videoConsults: 8,
    prescriptions: 6,
  };

  const handleStatClick = (statKey) => {
    if (statKey === 'totalBookings') handleSelectTab('bookings');
    if (statKey === 'videoConsults') handleSelectTab('video-calls');
    if (statKey === 'prescriptions') handleSelectTab('prescriptions');
  };

  const videoBookings = RECENT_BOOKINGS.filter((b) => b.type === 'Video consult');

  return (
    <div className="min-h-[calc(100vh-76px)] lg:h-[calc(100vh-76px)] lg:overflow-hidden bg-gradient-to-br from-[#EDF5FC] via-[#E3EFFA] to-[#D5E7F8] font-inter">
      <div className="flex flex-col lg:flex-row lg:h-full">
        {/* Sidebar Navigation */}
        <ProfileSidebar
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          onLogout={onLogout}
        />

        {/* Main Content */}
        <main className="flex-1 min-w-0 lg:h-full lg:overflow-y-auto no-scrollbar px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 xl:px-10">
          <div className="max-w-[1060px]">
            {profileLoadError && (
              <div
                role="alert"
                className="mb-4 px-4 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[12.5px] font-medium flex items-center justify-between gap-3"
              >
                <span>{profileLoadError}</span>
                <button
                  type="button"
                  onClick={() => setProfileLoadError('')}
                  className="text-rose-500 hover:text-rose-800 font-bold text-xs shrink-0"
                >
                  Dismiss
                </button>
              </div>
            )}
            {/* ==================== TAB 1: PROFILE DETAILS (DEFAULT OR EDIT MODE) ==================== */}
            {activeTab === 'profile' && (
              isEditing ? (
                <ProfileEditView
                  profile={profile}
                  saving={savingProfile}
                  saveError={saveError}
                  onCancel={() => {
                    setSaveError('');
                    setIsEditing(false);
                  }}
                  onSave={handleSaveProfile}
                />
              ) : (
                <>
                  <ProfileBannerCard
                    profile={profile}
                    onEditClick={() => setIsEditing(true)}
                  />

                  <ProfileStatsRow counts={counts} onStatClick={handleStatClick} />

                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mt-7 items-start">
                    {/* Recent Booking History */}
                    <div className="xl:col-span-8">
                      <h2 className="text-[18px] sm:text-[19px] font-bold text-[#0F172A]">
                        Recent booking history
                      </h2>
                      <p className="text-[13px] text-[#64748B] mt-0.5 mb-4">
                        Your consultations and clinic appointments
                      </p>

                      <div className="space-y-3.5">
                        {RECENT_BOOKINGS.map((booking) => (
                          <BookingHistoryCard
                            key={booking.id}
                            booking={booking}
                            onViewDetails={setSelectedBooking}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Upcoming Consultation Card */}
                    <div className="xl:col-span-4 xl:mt-[54px]">
                      <UpcomingConsultationCard
                        consultation={UPCOMING_CONSULTATION}
                        onJoinRoom={() => onJoinVideoRoom && onJoinVideoRoom('gynecology')}
                      />
                    </div>
                  </div>
                </>
              )
            )}

            {/* ==================== TAB 2: BOOKING HISTORY ==================== */}
            {activeTab === 'bookings' && (
              <BookingHistoryView
                onOpenDetails={setSelectedBooking}
                onBookAgain={() => navigate('/book-appointment')}
                onReschedule={() => navigate('/book-appointment')}
              />
            )}

            {/* ==================== TAB 3: VIDEO CALL HISTORY ==================== */}
            {activeTab === 'video-calls' && (
              <VideoCallHistoryView onDownloadPrescription={setSelectedBooking} />
            )}

            {/* ==================== TAB 4: PRESCRIPTIONS ==================== */}
            {activeTab === 'prescriptions' && (
              <div>
                <h1 className="text-[20px] sm:text-[22px] font-bold text-[#0F172A]">
                  Prescriptions
                </h1>
                <p className="text-[13px] text-[#64748B] mt-0.5 mb-5">
                  Digital prescriptions issued by your consulting doctors
                </p>

                <div className="space-y-3.5 max-w-[760px]">
                  {SAMPLE_PRESCRIPTIONS.map((rx) => (
                    <div
                      key={rx.id}
                      className="bg-white rounded-[14px] px-5 py-4 shadow-[0_4px_20px_rgba(15,23,42,0.04)] border border-white/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="w-10 h-10 rounded-full bg-[#434978] text-white flex items-center justify-center shrink-0">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-[15px] font-bold text-[#0F172A]">
                            {rx.title}
                          </h3>
                          <p className="text-[12.5px] text-[#64748B] mt-0.5">
                            {rx.doctorName} &bull; {rx.date} &bull; {rx.medicinesCount} medicines
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setSelectedBooking({
                            doctorName: rx.doctorName,
                            specialty: rx.title,
                            type: 'Digital Prescription',
                            dateTime: rx.date,
                            status: 'Completed',
                            fee: 499,
                            notes: `Signed digital prescription containing ${rx.medicinesCount} prescribed items.`,
                          })
                        }
                        className="self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#0D7DE7] to-[#34A4F6] text-white text-[12px] font-semibold shadow-sm hover:brightness-105 transition-all"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>View Rx</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== TAB 5: SETTINGS ==================== */}
            {activeTab === 'settings' && (
              <SettingsView
                onOpenActionModal={setSelectedBooking}
                onChangeMobile={() => {
                  setIsEditing(true);
                  navigate('/profile');
                }}
              />
            )}

            {/* Mobile-only Log Out button (since bottom bar holds 6 navigation tabs) */}
            <div className="md:hidden mt-6 pb-4">
              <button
                type="button"
                onClick={onLogout}
                className="w-full py-3 rounded-[14px] bg-white border border-rose-200 text-[#DC2626] text-[13.5px] font-semibold shadow-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
              >
                <LogOut className="w-4 h-4" />
                <span>Log out</span>
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Booking / Prescription Details Modal */}
      {selectedBooking && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm font-inter"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[440px] bg-white rounded-[20px] shadow-2xl border border-slate-100 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="text-[16px] font-bold text-[#0F172A]">
                Consultation Details
              </h3>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-3 text-[13.5px] text-[#334155]">
              <div>
                <p className="text-[12px] text-[#64748B]">Doctor</p>
                <p className="font-bold text-[#0F172A] text-[15px]">
                  {selectedBooking.doctorName}
                </p>
                <p className="text-[12.5px] text-[#64748B]">{selectedBooking.specialty}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-[#F8FAFC] rounded-[12px] p-3.5">
                <div>
                  <p className="text-[11.5px] text-[#64748B]">Type &amp; Schedule</p>
                  <p className="font-semibold text-[#0F172A] text-[12.5px]">
                    {selectedBooking.type}
                  </p>
                  <p className="text-[12px] text-[#475569]">{selectedBooking.dateTime}</p>
                </div>
                <div>
                  <p className="text-[11.5px] text-[#64748B]">Fee &amp; Status</p>
                  <p className="font-bold text-[#0F172A]">&#8377;{selectedBooking.fee}</p>
                  <p
                    className={`text-[12px] font-semibold ${
                      selectedBooking.status === 'Completed'
                        ? 'text-[#15803D]'
                        : 'text-[#DC2626]'
                    }`}
                  >
                    {selectedBooking.status}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[12px] text-[#64748B] mb-1">Summary</p>
                <p className="text-[13px] text-[#334155] leading-relaxed">
                  {selectedBooking.notes}
                </p>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedBooking(null)}
                  className="px-5 py-2 rounded-full bg-gradient-to-r from-[#0B7CE6] to-[#34A4F6] text-white text-[13px] font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
