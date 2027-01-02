import React from 'react';

export function getUserInitials(name = 'Rahul Sharma') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'RS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function ProfileBannerCard({ profile, onEditClick }) {
  const initials = getUserInitials(profile.fullName);

  return (
    <div className="relative rounded-[16px] overflow-hidden shadow-[0_10px_30px_rgba(0,97,205,0.22)] bg-[linear-gradient(90deg,#0061CD_0%,#47B8F7_100%)]">
      {/* Decorative Circles from profile-assets */}
      <img
        src="/profile-assets/Decorative Circle.png"
        alt=""
        className="absolute right-[10%] -top-8 w-[140px] sm:w-[170px] h-auto pointer-events-none select-none opacity-85"
      />
      <img
        src="/profile-assets/Decorative Circle (1).png"
        alt=""
        className="absolute -right-6 -bottom-10 w-[135px] sm:w-[165px] h-auto pointer-events-none select-none opacity-85"
      />

      <div className="relative z-10 px-4 py-5 sm:px-7 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
        {/* Left: Avatar + User Details (side-by-side on mobile & desktop) */}
        <div className="flex flex-row items-start sm:items-center gap-3.5 sm:gap-5 min-w-0">
          <div className="w-[58px] h-[58px] sm:w-[78px] sm:h-[78px] rounded-full border-[2.5px] border-white/80 bg-[#0A67C7]/45 backdrop-blur-sm flex items-center justify-center text-white text-[20px] sm:text-[26px] font-semibold tracking-wide shrink-0 shadow-inner overflow-hidden">
            {profile.photoUrl ? (
              <img
                src={profile.photoUrl}
                alt={profile.fullName}
                className="w-full h-full object-cover"
              />
            ) : (
              initials
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="text-[18px] sm:text-[23px] font-bold text-white tracking-tight truncate">
              {profile.fullName}
            </h1>

            <p className="mt-1 text-[11.5px] sm:text-[13.5px] text-white/95 flex flex-wrap items-center gap-x-1.5 sm:gap-x-2 gap-y-0.5 leading-snug">
              <span>{profile.mobileNumber}</span>
              <span className="opacity-75">&bull;</span>
              <span className="break-all sm:truncate">{profile.email}</span>
              <span className="opacity-75">&bull;</span>
              <span>
                {profile.age} yrs, {profile.gender}
              </span>
            </p>

            <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-[#1272CE]/75 border border-white/25 text-white text-[11px] sm:text-[11.5px] font-medium backdrop-blur-xs">
              <img
                src="/profile-assets/Verification Icon.svg"
                alt=""
                className="w-3.5 h-3.5 shrink-0"
              />
              <span>Mobile verified</span>
            </div>
          </div>
        </div>

        {/* Right: Edit Profile Button */}
        <div className="shrink-0 self-start sm:self-center">
          <button
            type="button"
            onClick={onEditClick}
            className="px-5 py-2.5 rounded-full bg-white hover:bg-blue-50 text-[#0B7CE6] text-[13px] font-semibold shadow-sm hover:shadow transition-all active:scale-[0.98]"
          >
            Edit profile
          </button>
        </div>
      </div>
    </div>
  );
}
