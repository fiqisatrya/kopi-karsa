import React from 'react';
import { UserProfile } from '../types';

interface QrModalProps {
  isOpen: boolean;
  user: UserProfile;
  onClose: () => void;
}

export const QrModal: React.FC<QrModalProps> = ({ isOpen, user, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#110604]/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center z-10 animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>

        {/* Member Badge & Name */}
        <span className="text-[11px] font-bold tracking-wider uppercase text-secondary bg-secondary-fixed/50 px-3 py-1 rounded-full mb-2">
          {user.membershipTier} Member
        </span>
        <h3 className="text-xl font-bold text-on-surface">{user.name}</h3>
        <p className="text-xs text-on-surface-variant mb-5">ID Member: {user.idNumber}</p>

        {/* Simulated QR Code Graphic */}
        <div className="p-4 bg-white border-2 border-dashed border-surface-container-highest rounded-2xl shadow-inner flex flex-col items-center justify-center">
          <svg
            className="w-48 h-48"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Corner Markers */}
            <rect x="10" y="10" width="24" height="24" rx="4" fill="#110604" />
            <rect x="14" y="14" width="16" height="16" rx="2" fill="#ffffff" />
            <rect x="18" y="18" width="8" height="8" fill="#974800" />

            <rect x="66" y="10" width="24" height="24" rx="4" fill="#110604" />
            <rect x="70" y="14" width="16" height="16" rx="2" fill="#ffffff" />
            <rect x="74" y="18" width="8" height="8" fill="#974800" />

            <rect x="10" y="66" width="24" height="24" rx="4" fill="#110604" />
            <rect x="14" y="70" width="16" height="16" rx="2" fill="#ffffff" />
            <rect x="18" y="74" width="8" height="8" fill="#974800" />

            {/* Matrix Data dots */}
            <rect x="40" y="12" width="6" height="6" rx="1" fill="#110604" />
            <rect x="50" y="12" width="6" height="6" rx="1" fill="#110604" />
            <rect x="40" y="24" width="6" height="6" rx="1" fill="#974800" />
            <rect x="52" y="24" width="8" height="6" rx="1" fill="#110604" />

            <rect x="12" y="40" width="6" height="6" rx="1" fill="#110604" />
            <rect x="24" y="40" width="8" height="6" rx="1" fill="#974800" />
            <rect x="36" y="38" width="12" height="12" rx="2" fill="#110604" />
            <rect x="52" y="40" width="6" height="6" rx="1" fill="#110604" />
            <rect x="64" y="40" width="8" height="6" rx="1" fill="#974800" />
            <rect x="78" y="40" width="8" height="8" rx="1" fill="#110604" />

            <rect x="40" y="56" width="8" height="8" rx="1" fill="#974800" />
            <rect x="54" y="56" width="6" height="6" rx="1" fill="#110604" />
            <rect x="66" y="56" width="12" height="6" rx="1" fill="#110604" />

            <rect x="40" y="70" width="6" height="6" rx="1" fill="#110604" />
            <rect x="50" y="70" width="8" height="10" rx="1" fill="#974800" />
            <rect x="64" y="70" width="6" height="6" rx="1" fill="#110604" />
            <rect x="76" y="70" width="12" height="8" rx="1" fill="#110604" />
            <rect x="40" y="82" width="14" height="6" rx="1" fill="#110604" />
            <rect x="60" y="82" width="8" height="6" rx="1" fill="#974800" />
            <rect x="74" y="84" width="8" height="4" rx="1" fill="#110604" />
          </svg>

          {/* Barcode representation */}
          <div className="flex gap-0.5 mt-3 h-7 w-48 justify-center items-center">
            <span className="w-1 h-full bg-slate-900" />
            <span className="w-0.5 h-full bg-slate-900" />
            <span className="w-1.5 h-full bg-slate-900 ml-0.5" />
            <span className="w-0.5 h-full bg-slate-900" />
            <span className="w-2 h-full bg-slate-900 ml-1" />
            <span className="w-0.5 h-full bg-slate-900" />
            <span className="w-1 h-full bg-slate-900 ml-0.5" />
            <span className="w-2 h-full bg-slate-900" />
            <span className="w-0.5 h-full bg-slate-900 ml-1" />
            <span className="w-1 h-full bg-slate-900" />
            <span className="w-1.5 h-full bg-slate-900 ml-0.5" />
            <span className="w-0.5 h-full bg-slate-900" />
            <span className="w-2 h-full bg-slate-900 ml-1" />
          </div>
          <span className="text-[10px] tracking-widest text-slate-500 font-mono mt-1">
            8892 1042 9811
          </span>
        </div>

        {/* Balance & Info */}
        <div className="mt-4 flex items-center justify-between w-full px-2 py-2 bg-[#fdf9f3] rounded-xl">
          <div className="flex flex-col text-left">
            <span className="text-[11px] text-on-surface-variant">Saldo Poin</span>
            <span className="text-sm font-bold text-secondary">{user.points} Butir</span>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-[11px] text-on-surface-variant">Saldo KarsaPay</span>
            <span className="text-sm font-bold text-on-surface">
              Rp {user.karsaPayBalance.toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        <p className="text-[11px] text-on-surface-variant/80 mt-3 leading-tight">
          Tunjukkan kode ini kepada barista di kasir saat memesan untuk mengumpulkan Butir Poin
          atau bayar via KarsaPay.
        </p>
      </div>
    </div>
  );
};
