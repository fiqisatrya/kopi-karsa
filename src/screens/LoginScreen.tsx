import React, { useState } from 'react';
import { LOGO_URL } from '../data/mockData';

interface LoginScreenProps {
  onLoginSuccess: (userName?: string) => void;
  onShowToast: (message: string) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onLoginSuccess,
  onShowToast,
}) => {
  const [tab, setTab] = useState<'masuk' | 'daftar'>('masuk');
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('sarah.amanda@kopikarsa.id');
  const [password, setPassword] = useState('kopiartisan2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (tab === 'masuk') {
        onShowToast('Selamat datang kembali, Sarah! Menyiapkan kopimu...');
        onLoginSuccess('Sarah Amanda');
      } else {
        const name = fullName.trim() || 'Kawan Karsa Baru';
        onShowToast(`Pendaftaran berhasil! Voucher kopi gratis telah ditambahkan.`);
        onLoginSuccess(name);
      }
    }, 700);
  };

  const handleSocialAuth = (provider: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onShowToast(`Berhasil masuk dengan ${provider}!`);
      onLoginSuccess('Sarah Amanda');
    }, 600);
  };

  const handleForgotPassword = () => {
    onShowToast('Tautan atur ulang kata sandi telah dikirim ke nomor/email Anda.');
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#fdf9f3] text-on-surface">
      <main className="flex-1 flex flex-col justify-center px-margin py-8 max-w-md mx-auto w-full">
        {/* Brand Atmosphere & Warm Header Area */}
        <section className="relative pt-2 pb-4 flex flex-col items-center text-center overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute -top-12 -left-12 w-44 h-44 rounded-full bg-secondary-container/10 blur-3xl pointer-events-none" />
          <div className="absolute top-8 -right-10 w-48 h-48 rounded-full bg-primary-fixed/20 blur-2xl pointer-events-none" />

          {/* Brand Emblem with Tactile Badge */}
          <div className="relative mb-3 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-surface-container-lowest p-1.5 shadow-md flex items-center justify-center ring-1 ring-surface-container">
              <img
                alt="Kopi Karsa Logo"
                className="w-full h-full object-contain rounded-full"
                src={LOGO_URL}
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-sm">
              <span
                className="material-symbols-outlined text-[14px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                local_cafe
              </span>
            </div>
          </div>

          {/* Editorial Greeting & Tagline */}
          <div className="flex items-center gap-1.5 mb-1 text-secondary">
            <span className="text-[10px] uppercase font-bold tracking-wider text-secondary">
              Karsa Coffee Co.
            </span>
            <span className="w-1 h-1 rounded-full bg-secondary" />
            <span className="text-[10px] uppercase font-bold tracking-wider text-secondary">
              Est. 2021
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-primary leading-tight mb-1.5">
            Secangkir Karsa,
            <br />
            Sejuta Cerita
          </h1>
          <p className="text-xs text-on-surface-variant max-w-[280px] leading-relaxed">
            Selamat datang kembali! Nikmati seduhan kopi artisan dan kumpulkan Butir Karsa di
            setiap cangkirmu.
          </p>
        </section>

        {/* Welcoming Gift Promo Banner */}
        <section className="mb-4">
          <div className="relative bg-gradient-to-r from-secondary-fixed via-primary-fixed to-secondary-fixed p-3.5 rounded-2xl shadow-sm flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center shrink-0 text-secondary shadow-sm">
              <span
                className="material-symbols-outlined text-xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                card_giftcard
              </span>
            </div>
            <div className="flex flex-col min-w-0 pr-1 text-left">
              <span className="text-[10px] text-on-secondary-fixed-variant uppercase font-bold tracking-wide">
                Spesial Anggota Baru
              </span>
              <p className="text-sm text-on-secondary-fixed font-bold leading-tight truncate">
                Gratis 1 Kopi Susu Karsa
              </p>
              <p className="text-[11px] text-on-secondary-fixed-variant font-medium">
                Plus bonus 50 Butir Poin Member pertama!
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Form Card Box */}
        <div className="bg-surface-container-lowest rounded-3xl p-5 shadow-sm flex flex-col border border-surface-container/60">
          {/* Tab Switcher */}
          <div className="bg-surface-container p-1 rounded-full flex relative mb-4">
            <button
              type="button"
              onClick={() => setTab('masuk')}
              className={`flex-1 py-2 rounded-full text-xs font-bold transition-all duration-200 text-center ${
                tab === 'masuk'
                  ? 'bg-primary-container text-white shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Masuk
            </button>
            <button
              type="button"
              onClick={() => setTab('daftar')}
              className={`flex-1 py-2 rounded-full text-xs font-bold transition-all duration-200 text-center ${
                tab === 'daftar'
                  ? 'bg-primary-container text-white shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Daftar Akun
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            {tab === 'daftar' && (
              <div className="flex flex-col gap-1 animate-in fade-in duration-200">
                <label className="text-xs text-on-surface font-semibold text-left">
                  Nama Lengkap
                </label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant pointer-events-none text-lg">
                    badge
                  </span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Sarah Amanda"
                    required={tab === 'daftar'}
                    className="w-full bg-surface-container-low text-on-surface text-xs pl-10 pr-4 py-3 rounded-full outline-none focus:bg-surface-container-highest focus:ring-1 focus:ring-secondary/50 placeholder:text-on-surface-variant/60"
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-1">
              <label className="text-xs text-on-surface font-semibold text-left">
                {tab === 'masuk' ? 'Nomor Ponsel atau Email' : 'Email Aktif'}
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant pointer-events-none text-lg">
                  mail
                </span>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="contoh@kopikarsa.id / 0812xxxx"
                  required
                  className="w-full bg-surface-container-low text-on-surface text-xs pl-10 pr-4 py-3 rounded-full outline-none focus:bg-surface-container-highest focus:ring-1 focus:ring-secondary/50 placeholder:text-on-surface-variant/60"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-center">
                <label className="text-xs text-on-surface font-semibold">Kata Sandi</label>
                {tab === 'masuk' && (
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-xs text-secondary font-medium hover:underline"
                  >
                    Lupa Kata Sandi?
                  </button>
                )}
              </div>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant pointer-events-none text-lg">
                  lock
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 8 karakter"
                  required
                  className="w-full bg-surface-container-low text-on-surface text-xs pl-10 pr-11 py-3 rounded-full outline-none focus:bg-surface-container-highest focus:ring-1 focus:ring-secondary/50 placeholder:text-on-surface-variant/60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Lihat kata sandi"
                  className="absolute right-3.5 p-1 rounded-full text-on-surface-variant hover:text-on-surface"
                >
                  <span className="material-symbols-outlined text-lg">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between pt-0.5">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-secondary w-4 h-4 rounded cursor-pointer"
                />
                <span className="text-xs text-on-surface-variant select-none">
                  Ingat saya di perangkat ini
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3 px-6 rounded-full bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-white text-xs font-bold shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-lg">
                    progress_activity
                  </span>
                  <span>Memproses...</span>
                </>
              ) : tab === 'masuk' ? (
                <>
                  <span>Masuk ke Akun</span>
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </>
              ) : (
                <>
                  <span>Daftar & Klaim Kopi Gratis</span>
                  <span className="material-symbols-outlined text-lg">redeem</span>
                </>
              )}
            </button>
          </form>

          {/* Sensory Divider */}
          <div className="relative my-4 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full bg-surface-container-high h-[1px]" />
            </div>
            <div className="relative px-3 bg-surface-container-lowest text-on-surface-variant text-[10px] uppercase font-bold tracking-wider">
              atau masuk cepat
            </div>
          </div>

          {/* Social Logins */}
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleSocialAuth('Google')}
              className="w-full py-2.5 px-4 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface text-xs font-semibold flex items-center justify-center gap-2.5 transition-colors shadow-xs active:scale-98"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path
                  d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
                  fill="#EA4335"
                />
                <path
                  d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                  fill="#4285F4"
                />
                <path
                  d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3 0-.8.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
                  fill="#34A853"
                />
              </svg>
              <span>Masuk dengan Google</span>
            </button>

            <button
              type="button"
              onClick={() => handleSocialAuth('Apple')}
              className="w-full py-2.5 px-4 rounded-full bg-primary-container text-white text-xs font-semibold flex items-center justify-center gap-2.5 active:scale-98 transition-transform shadow-xs"
            >
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.88c.62-.75 1.04-1.8 0.93-2.88-.9.04-1.99.6-2.63 1.35-.57.65-1.07 1.72-.94 2.76 1.01.08 2.02-.48 2.64-1.23z" />
              </svg>
              <span>Masuk dengan Apple</span>
            </button>
          </div>
        </div>

        {/* Terms & Legal Consent Note */}
        <div className="mt-5 text-center">
          <p className="text-[11px] text-on-surface-variant leading-relaxed">
            Dengan melanjutkan, Anda menyetujui{' '}
            <button
              type="button"
              onClick={() =>
                onShowToast(
                  'Ketentuan Layanan: Menikmati seduhan artisan dengan penuh rasa hormat dan integritas.'
                )
              }
              className="font-semibold text-secondary hover:underline inline"
            >
              Ketentuan Layanan
            </button>{' '}
            &{' '}
            <button
              type="button"
              onClick={() =>
                onShowToast(
                  'Kebijakan Privasi: Data Anda aman dan digunakan khusus untuk poin loyalty Karsa.'
                )
              }
              className="font-semibold text-secondary hover:underline inline"
            >
              Kebijakan Privasi
            </button>{' '}
            Kopi Karsa.
          </p>

          <div className="mt-3 flex items-center justify-center gap-1.5 text-on-surface-variant/70">
            <span className="material-symbols-outlined text-[15px] text-secondary">eco</span>
            <span className="text-[11px] font-medium tracking-wide">
              100% Biji Kopi Nusantara Pilihan
            </span>
          </div>
        </div>
      </main>
    </div>
  );
};
