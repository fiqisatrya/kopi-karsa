import React from 'react';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 1,
      title: 'Voucher Kopi Gratis Aktif! 🎁',
      desc: 'Klaim 1 Kopi Susu Karsa gratis spesial pendaftaran anggota baru.',
      time: '10 menit lalu',
      unread: true,
      icon: 'card_giftcard',
    },
    {
      id: 2,
      title: 'Cashback 30% Non-Stop Hari Ini ⚡',
      desc: 'Gunakan QRIS via GoPay / ShopeePay untuk hemat hingga Rp 15.000.',
      time: '2 jam lalu',
      unread: true,
      icon: 'local_fire_department',
    },
    {
      id: 3,
      title: 'Promo Senja Pasangan Kopi & Croissant 🥐',
      desc: 'Paket Sore hemat 25% mulai pukul 15.00 - 18.00 WIB di outlet Senopati.',
      time: 'Kemarin',
      unread: false,
      icon: 'bakery_dining',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-[#110604]/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-sm bg-[#fdf9f3] rounded-3xl p-5 shadow-2xl flex flex-col z-10 max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between pb-3 border-b border-surface-container">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary text-[22px]">
              notifications
            </span>
            <h3 className="text-base font-bold text-on-surface">Kotak Masuk</h3>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>

        <div className="flex flex-col gap-2.5 overflow-y-auto py-3 no-scrollbar">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-3 rounded-2xl flex items-start gap-3 transition-colors ${
                n.unread
                  ? 'bg-surface-container-lowest ring-1 ring-secondary/20 shadow-xs'
                  : 'bg-surface-container/60'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                  n.unread
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-surface-container-high text-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">{n.icon}</span>
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="text-xs font-bold text-on-surface truncate">{n.title}</h4>
                  {n.unread && (
                    <span className="w-2 h-2 rounded-full bg-secondary shrink-0" />
                  )}
                </div>
                <p className="text-[11px] text-on-surface-variant mt-0.5 leading-snug">
                  {n.desc}
                </p>
                <span className="text-[10px] text-on-surface-variant/70 mt-1">
                  {n.time}
                </span>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-2 w-full py-2.5 rounded-full bg-surface-container hover:bg-surface-container-high text-xs font-bold text-on-surface transition-colors"
        >
          Tutup
        </button>
      </div>
    </div>
  );
};
