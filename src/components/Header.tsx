import React from 'react';
import { Branch, ScreenType, UserProfile } from '../types';
import { LOGO_URL } from '../data/mockData';

interface HeaderProps {
  currentScreen: ScreenType;
  selectedBranch: Branch;
  user: UserProfile;
  unreadCount?: number;
  onSelectBranchClick: () => void;
  onNotificationClick: () => void;
  onProfileClick: () => void;
  onLogoClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  selectedBranch,
  user,
  unreadCount = 2,
  onSelectBranchClick,
  onNotificationClick,
  onProfileClick,
  onLogoClick,
}) => {
  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#fdf9f3]/90 backdrop-blur-xl pt-safe shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="max-w-md mx-auto h-20 px-margin flex items-center justify-between gap-space-sm">
        {/* Brand Logo & Outlet Selector */}
        <div className="flex items-center gap-space-sm min-w-0 flex-1">
          <button
            onClick={onLogoClick}
            className="shrink-0 flex items-center focus:outline-none"
            aria-label="Kopi Karsa Beranda"
          >
            <img
              alt="Kopi Karsa Logo"
              className="h-8 w-auto object-contain cursor-pointer transition-transform hover:scale-105 active:scale-95"
              src={LOGO_URL}
            />
          </button>

          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-secondary text-[14px]">
                location_on
              </span>
              <span className="text-[10px] text-secondary uppercase tracking-wider font-bold">
                Cabang Terpilih
              </span>
            </div>
            <button
              onClick={onSelectBranchClick}
              className="flex items-center gap-1 text-left group min-w-0"
              aria-label="Ubah Cabang"
            >
              <span className="text-[13px] text-on-surface font-semibold truncate group-hover:text-secondary transition-colors max-w-[170px]">
                {selectedBranch.name}
              </span>
              <span className="material-symbols-outlined text-on-surface-variant text-[16px] group-hover:translate-y-0.5 transition-transform">
                expand_more
              </span>
            </button>
          </div>
        </div>

        {/* Right Action Icons: Notification Bell & Avatar */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={onNotificationClick}
            aria-label="Notifikasi"
            className="relative w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors active:scale-90"
          >
            <span className="material-symbols-outlined text-[22px]">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-on-secondary text-[9px] font-bold ring-2 ring-surface">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            onClick={onProfileClick}
            aria-label="Profil Saya"
            className="w-10 h-10 rounded-full flex items-center justify-center p-0.5 hover:ring-2 hover:ring-secondary/40 transition-all active:scale-90"
          >
            <img
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover ring-1 ring-surface-container"
              src={user.avatar}
            />
          </button>
        </div>
      </div>
    </header>
  );
};
