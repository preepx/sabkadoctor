import React from 'react';
import { LogOut } from 'lucide-react';

export const PROFILE_NAV_ITEMS = [
  {
    id: 'profile',
    label: 'Profile details',
    iconSrc: '/profile-assets/Navigation Icon.svg',
    invertWhenInactive: true,
  },
  {
    id: 'bookings',
    label: 'Booking history',
    iconSrc: '/profile-assets/Navigation Icon-1.svg',
    invertWhenInactive: false,
  },
  {
    id: 'video-calls',
    label: 'Video call history',
    iconSrc: '/profile-assets/Navigation Icon-2.svg',
    invertWhenInactive: false,
  },
  {
    id: 'prescriptions',
    label: 'Prescriptions',
    iconSrc: '/profile-assets/Navigation Icon-3.svg',
    invertWhenInactive: false,
  },
  {
    id: 'settings',
    label: 'Settings',
    iconSrc: '/profile-assets/Navigation Icon-4.svg',
    invertWhenInactive: false,
  },
];

export default function ProfileSidebar({ activeTab, onSelectTab, onLogout }) {
  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:justify-between w-[240px] xl:w-[260px] shrink-0 border-r border-[#8EC5F6]/55 bg-gradient-to-b from-[#EDF5FC]/80 via-[#E4F0FB]/70 to-[#DCEBFB]/75 lg:h-full">
        <div className="px-4 pt-6 pb-4">
          <p className="px-3 mb-3 text-[11px] font-bold tracking-[0.06em] uppercase text-[#0F172A]">
            MY ACCOUNT
          </p>

          <nav className="space-y-1.5" aria-label="Account Navigation">
            {PROFILE_NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] text-[13.5px] font-medium transition-all text-left ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0B7CE6] to-[#3AA8F8] text-white font-semibold shadow-[0_6px_16px_rgba(14,133,242,0.28)]'
                      : 'text-[#191B23] hover:bg-white/70'
                  }`}
                >
                  <img
                    src={item.iconSrc}
                    alt=""
                    className={`w-[17px] h-[17px] shrink-0 transition-all ${
                      isActive
                        ? item.invertWhenInactive
                          ? ''
                          : 'brightness-0 invert'
                        : item.invertWhenInactive
                          ? 'brightness-0'
                          : ''
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Log out */}
        <div className="border-t border-[#8EC5F6]/60 px-4 py-4">
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-[10px] text-[13.5px] font-semibold text-[#DC2626] hover:bg-red-50/70 transition-colors"
          >
            <LogOut className="w-[17px] h-[17px]" />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* Tablet Horizontal Scrollable Tab Bar (hidden on mobile < md, shown md to lg) */}
      <div className="hidden md:block lg:hidden border-b border-[#8EC5F6]/50 bg-white/70 backdrop-blur-sm px-3 sm:px-6 py-2.5 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          {PROFILE_NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] text-[12.5px] font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#0B7CE6] to-[#3AA8F8] text-white shadow-[0_4px_12px_rgba(14,133,242,0.25)]'
                    : 'bg-white/90 text-[#191B23] border border-slate-200/80 hover:bg-white'
                }`}
              >
                <img
                  src={item.iconSrc}
                  alt=""
                  className={`w-4 h-4 shrink-0 ${
                    isActive
                      ? item.invertWhenInactive
                        ? ''
                        : 'brightness-0 invert'
                      : item.invertWhenInactive
                        ? 'brightness-0'
                        : ''
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] text-[12.5px] font-semibold text-[#DC2626] bg-red-50/80 border border-red-200/70 hover:bg-red-100/70 whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log out</span>
          </button>
        </div>
      </div>
    </>
  );
}
