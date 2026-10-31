import React, { useState } from 'react';
import { ScreenType, UserProfile } from '../types';

interface SayaScreenProps {
  user: UserProfile;
  onOpenQrModal: () => void;
  onOpenNotifications: () => void;
  onNavigate: (screen: ScreenType) => void;
  onLogout: () => void;
  onShowToast: (message: string) => void;
  onQuickReorder: () => void;
}

export const SayaScreen: React.FC<SayaScreenProps> = ({
  user,
  onOpenQrModal,
  onOpenNotifications,
  onNavigate,
  onLogout,
  onShowToast,
  onQuickReorder,
}) => {
  const [language, setLanguage] = useState<'ID' | 'EN'>('ID');

  const handleRedeemVoucher = (name: string, cost: number) => {
    if (user.points < cost) {
      onShowToast(`Poin tidak cukup (${user.points} Butir / ${cost} dibutuhkan).`);
    } else {
      onShowToast(`Berhasil menukarkan ${cost} Butir dengan ${name}! Diskon tersimpan di akun.`);
    }
  };

  return (
    <div className="flex flex-col w-full pb-28 pt-2">
      {/* Top Profile Card Section */}
      <div className="px-margin pt-1 pb-2 flex flex-col gap-3">
        <div className="flex items-center gap-3.5 bg-surface-container-lowest p-4 rounded-3xl shadow-xs border border-surface-container/60">
          <div className="relative shrink-0">
            <img
              alt="Sarah Amanda Avatar"
              className="w-16 h-16 rounded-full object-cover shadow-xs ring-2 ring-surface-container"
              src={user.avatar}
            />
            <div className="absolute -bottom-1 -right-1 bg-secondary-container text-on-secondary-container w-6 h-6 rounded-full flex items-center justify-center shadow-md">
              <span
                className="material-symbols-outlined text-[14px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                stars
              </span>
            </div>
          </div>
          <div className="flex flex-col min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1">
              <h1 className="text-base font-bold text-on-surface truncate">{user.name}</h1>
              <span className="bg-surface-container-high text-on-surface-variant text-[10px] px-2 py-0.5 rounded-full shrink-0 font-mono">
                #{user.idNumber}
              </span>
            </div>
            <p className="text-[11px] text-on-surface-variant mt-0.5">
              Bergabung sejak {user.joinDate}
            </p>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="inline-flex items-center gap-1 bg-secondary-fixed text-on-secondary-fixed text-[10px] px-2.5 py-0.5 rounded-full font-bold">
                <span
                  className="material-symbols-outlined text-[13px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  workspace_premium
                </span>
                {user.membershipTier} Member
              </span>
              <span className="text-on-surface-variant text-[11px]">
                {user.regularBranch}
              </span>
            </div>
          </div>
        </div>

        {/* Exclusive Loyalty Tier Card */}
        <div className="relative overflow-hidden bg-gradient-to-br from-primary-container via-[#1e1512] to-primary rounded-3xl p-4 text-white shadow-md">
          {/* Ambient Glow */}
          <div className="absolute -top-12 -right-12 w-44 h-44 bg-secondary-container/20 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-secondary/15 rounded-full blur-xl pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-3">
            {/* Top Row: Points & QR Scan */}
            <div className="flex items-start justify-between">
              <div className="flex flex-col">
                <span className="text-[11px] tracking-wider uppercase text-secondary-fixed-dim flex items-center gap-1 font-semibold">
                  <span className="material-symbols-outlined text-[15px]">coffee</span> Saldo Poin Karsa
                </span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-2xl font-extrabold text-white tracking-tight">
                    {user.points.toLocaleString('id-ID')}
                  </span>
                  <span className="text-xs text-secondary-fixed font-semibold">Butir</span>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenQrModal}
                aria-label="Tampilkan QR Member"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all active:scale-95 text-xs font-semibold shadow-xs"
              >
                <span className="material-symbols-outlined text-[18px]">qr_code_2</span>
                <span>QR Saya</span>
              </button>
            </div>

            {/* Tier Progression Tracker */}
            <div className="bg-white/5 backdrop-blur-xs p-3 rounded-2xl flex flex-col gap-1.5 border border-white/5">
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-1 text-secondary-fixed-dim font-bold">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    military_tech
                  </span>
                  <span>Gold Member Status</span>
                </div>
                <span className="text-white/70 text-[11px]">350 Poin lagi → Platinum</span>
              </div>

              {/* Progress Bar */}
              <div className="relative w-full py-0.5">
                <div className="w-full bg-white/15 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-secondary-fixed to-secondary-container h-full w-[78%] rounded-full" />
                </div>
                <div className="flex justify-between items-center text-[10px] text-white/60 font-semibold mt-1 px-0.5">
                  <span>Perunggu</span>
                  <span>Perak</span>
                  <span className="text-secondary-fixed font-bold flex items-center gap-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed inline-block" />
                    Emas (Aktif)
                  </span>
                  <span>Platinum</span>
                </div>
              </div>

              {/* Active Tier Benefit Pills */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="inline-flex items-center gap-1 bg-white/10 text-secondary-fixed px-2 py-0.5 rounded-full text-[10px] font-semibold">
                  <span className="material-symbols-outlined text-[12px]">check_circle</span>
                  Free Upsize Reguler
                </span>
                <span className="inline-flex items-center gap-1 bg-white/10 text-secondary-fixed px-2 py-0.5 rounded-full text-[10px] font-semibold">
                  <span className="material-symbols-outlined text-[12px]">electric_bolt</span>
                  Antrean Prioritas
                </span>
              </div>
            </div>

            {/* Tukar Poin CTA & Quick Reward Row */}
            <div className="flex flex-col gap-2 pt-0.5">
              <button
                type="button"
                onClick={() =>
                  onShowToast('Pilih salah satu voucher di bawah untuk menukarkan Butir Poin.')
                }
                className="w-full bg-gradient-to-r from-secondary-container to-secondary text-white text-xs font-bold py-2.5 px-4 rounded-full flex items-center justify-center gap-1.5 shadow-md active:scale-98 transition-transform"
              >
                <span className="material-symbols-outlined text-[18px]">redeem</span>
                <span>Tukar Poin Promo / Voucher</span>
              </button>

              <div className="grid grid-cols-3 gap-1.5 text-center">
                <button
                  type="button"
                  onClick={() => handleRedeemVoucher('Voucher 20k', 400)}
                  className="bg-white/10 hover:bg-white/15 py-1.5 px-1.5 rounded-xl flex flex-col items-center transition-colors"
                >
                  <span className="text-[10px] text-secondary-fixed-dim">Voucher 20k</span>
                  <span className="text-xs text-white font-bold">400 Poin</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRedeemVoucher('Free Pastry', 600)}
                  className="bg-white/10 hover:bg-white/15 py-1.5 px-1.5 rounded-xl flex flex-col items-center transition-colors"
                >
                  <span className="text-[10px] text-secondary-fixed-dim">Free Pastry</span>
                  <span className="text-xs text-white font-bold">600 Poin</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRedeemVoucher('Gratis Ongkir', 250)}
                  className="bg-white/10 hover:bg-white/15 py-1.5 px-1.5 rounded-xl flex flex-col items-center transition-colors"
                >
                  <span className="text-[10px] text-secondary-fixed-dim">Gratis Ongkir</span>
                  <span className="text-xs text-white font-bold">250 Poin</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Groups */}
      <div className="px-margin flex flex-col gap-4 pt-1">
        {/* SECTION: Akun */}
        <div className="flex flex-col gap-1.5">
          <h2 className="text-[11px] text-on-surface-variant uppercase font-bold tracking-wider px-1">
            Akun
          </h2>
          <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-xs border border-surface-container/60 flex flex-col divide-y divide-surface-container/50">
            {/* 1. Kotak Masuk */}
            <button
              type="button"
              onClick={onOpenNotifications}
              className="flex items-center justify-between p-3.5 hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-secondary-fixed/50 text-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">inbox</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold text-on-surface truncate">Kotak Masuk</span>
                  <span className="text-[11px] text-on-surface-variant truncate">
                    Notifikasi promo, barista, & update
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="bg-secondary-container text-on-secondary-container text-[10px] px-2 py-0.5 rounded-full font-bold">
                  3 baru
                </span>
                <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                  chevron_right
                </span>
              </div>
            </button>

            {/* 2. Alamat Pengiriman */}
            <button
              type="button"
              onClick={() =>
                onShowToast(
                  'Alamat Tersimpan: Rumah (Jl. Senopati 42), Kantor SCBD Lot 11, Kosan Kebayoran.'
                )
              }
              className="flex items-center justify-between p-3.5 hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">pin_drop</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold text-on-surface truncate">
                    Alamat Pengiriman
                  </span>
                  <span className="text-[11px] text-on-surface-variant truncate">
                    Rumah (Utama), Kantor SCBD, Kosan
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">
                chevron_right
              </span>
            </button>

            {/* 3. Bahasa Aplikasi */}
            <div className="flex items-center justify-between p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">translate</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold text-on-surface">Bahasa Aplikasi</span>
                  <span className="text-[11px] text-on-surface-variant">Pilih bahasa tampilan</span>
                </div>
              </div>
              <div className="flex items-center bg-surface-container-high rounded-full p-0.5 gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setLanguage('ID');
                    onShowToast('Bahasa diubah ke Bahasa Indonesia');
                  }}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                    language === 'ID'
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLanguage('EN');
                    onShowToast('Language switched to English');
                  }}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                    language === 'EN'
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION: Pesan & Transaksi */}
        <div className="flex flex-col gap-1.5">
          <h2 className="text-[11px] text-on-surface-variant uppercase font-bold tracking-wider px-1">
            Pesan & Transaksi
          </h2>
          <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-xs border border-surface-container/60 flex flex-col divide-y divide-surface-container/50">
            {/* Riwayat Pesanan */}
            <button
              type="button"
              onClick={() => onNavigate('pesanan')}
              className="flex items-center justify-between p-3.5 hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">receipt_long</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold text-on-surface truncate">
                    Riwayat Pesanan
                  </span>
                  <span className="text-[11px] text-on-surface-variant truncate">
                    Selesai, sedang diseduh & Pesan Lagi
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">
                chevron_right
              </span>
            </button>

            {/* Recent Quick Repeat Snip */}
            <div className="p-3 bg-surface-container-low/80 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center shrink-0 text-secondary">
                  <span className="material-symbols-outlined text-[16px]">local_cafe</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold text-on-surface truncate">
                    Es Kopi Susu Karsa (Less Sugar)
                  </span>
                  <span className="text-[10px] text-on-surface-variant truncate">
                    Senopati • 2 jam yang lalu
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onQuickReorder}
                className="bg-primary hover:bg-primary-container text-white text-[11px] font-bold px-3 py-1.5 rounded-full shrink-0 flex items-center gap-1 active:scale-95 transition-transform shadow-xs"
              >
                <span className="material-symbols-outlined text-[14px]">replay</span>
                Pesan Lagi
              </button>
            </div>

            {/* Metode Pembayaran */}
            <button
              type="button"
              onClick={() =>
                onShowToast(
                  `Metode Pembayaran: KarsaPay aktif (Rp ${user.karsaPayBalance.toLocaleString('id-ID')}), QRIS, BCA VA terhubung.`
                )
              }
              className="flex items-center justify-between p-3.5 hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">
                    account_balance_wallet
                  </span>
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-on-surface">Metode Pembayaran</span>
                    <span className="text-[10px] bg-secondary-fixed/50 text-secondary px-2 py-0.2 rounded-full font-bold">
                      KarsaPay Aktif
                    </span>
                  </div>
                  <span className="text-[11px] text-on-surface-variant truncate">
                    QRIS, Debit/Kredit, GoPay, OVO, ShopeePay
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">
                chevron_right
              </span>
            </button>

            {/* Pesanan Jumlah Besar */}
            <button
              type="button"
              onClick={() =>
                onShowToast(
                  'Catering & Bulk Order: Hubungi tim kami di event@kopikarsa.id atau WA Barista.'
                )
              }
              className="flex items-center justify-between p-3.5 hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">groups</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-on-surface">Pesanan Jumlah Besar</span>
                    <span className="bg-secondary-container/20 text-secondary text-[9px] px-1.5 py-0.2 rounded font-bold">
                      Event & Kantor
                    </span>
                  </div>
                  <span className="text-[11px] text-on-surface-variant truncate">
                    Catering event, bulk order kantor, hampers corporate
                  </span>
                </div>
              </div>
              <span className="bg-surface-container-high text-on-surface text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0">
                Konsultasi
              </span>
            </button>
          </div>
        </div>

        {/* SECTION: Privacy & Bantuan */}
        <div className="flex flex-col gap-1.5">
          <h2 className="text-[11px] text-on-surface-variant uppercase font-bold tracking-wider px-1">
            Privacy & Bantuan
          </h2>
          <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-xs border border-surface-container/60 flex flex-col divide-y divide-surface-container/50">
            {/* Layanan WhatsApp Official */}
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 hover:bg-surface-container-low transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-tertiary-fixed text-tertiary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">chat</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-on-surface">
                      Layanan WhatsApp Official
                    </span>
                    <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded-full">
                      24/7 Care
                    </span>
                  </div>
                  <span className="text-[11px] text-on-surface-variant truncate">
                    Bicara langsung dengan barista atau customer care
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">
                open_in_new
              </span>
            </a>

            {/* Pusat Bantuan & FAQ */}
            <button
              type="button"
              onClick={() =>
                onShowToast(
                  'FAQ: 1. Penukaran poin dapat dilakukan di aplikasi. 2. Refill tumbler dapat diskon 15%!'
                )
              }
              className="flex items-center justify-between p-3.5 hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">help_center</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold text-on-surface truncate">
                    Pusat Bantuan & FAQ
                  </span>
                  <span className="text-[11px] text-on-surface-variant truncate">
                    Pertanyaan sering diajukan & panduan pesan
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">
                chevron_right
              </span>
            </button>

            {/* Lapor Masalah */}
            <button
              type="button"
              onClick={() =>
                onShowToast(
                  'Layanan Aduan: Kirim kritik & saran seduhan langsung ke feedback@kopikarsa.id'
                )
              }
              className="flex items-center justify-between p-3.5 hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">report_problem</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold text-on-surface truncate">Lapor Masalah</span>
                  <span className="text-[11px] text-on-surface-variant truncate">
                    Kendala aplikasi, pesanan, atau rasa seduhan
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">
                chevron_right
              </span>
            </button>

            {/* Tentang Kopi Karsa */}
            <button
              type="button"
              onClick={() =>
                onShowToast(
                  'Tentang Kopi Karsa: Menghadirkan seduhan artisan biji Nusantara terbaik sejak 2021.'
                )
              }
              className="flex items-center justify-between p-3.5 hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">local_cafe</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold text-on-surface truncate">
                    Tentang Kopi Karsa
                  </span>
                  <span className="text-[11px] text-on-surface-variant truncate">
                    Kisah biji lokal Nusantara, visi, & cabang
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">
                chevron_right
              </span>
            </button>

            {/* Privacy Policy & Terms Link */}
            <div className="p-3 bg-surface-container-low/60 flex items-center justify-around text-center gap-2">
              <button
                type="button"
                onClick={() => onShowToast('Membuka Kebijakan Privasi Kopi Karsa.')}
                className="text-[11px] text-on-surface-variant hover:text-secondary transition-colors"
              >
                Kebijakan Privasi
              </button>
              <span className="text-outline-variant">•</span>
              <button
                type="button"
                onClick={() => onShowToast('Membuka Ketentuan Layanan Kopi Karsa.')}
                className="text-[11px] text-on-surface-variant hover:text-secondary transition-colors"
              >
                Ketentuan Layanan
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Actions & App Version */}
        <div className="flex flex-col items-center gap-3 pt-2 pb-6">
          <button
            type="button"
            onClick={onLogout}
            className="w-full py-3 px-4 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors flex items-center justify-center gap-2 active:scale-98 shadow-xs"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            <span>Keluar dari Akun</span>
          </button>
          <div className="flex flex-col items-center gap-0.5 text-center">
            <span className="text-[10px] text-on-surface-variant font-mono tracking-wider uppercase font-semibold">
              Karsa App v3.4.1
            </span>
            <span className="text-[10px] text-on-surface-variant/70">
              Dibuat dengan rasa • PT Karsa Nusantara Seduh
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
