import React, { useEffect, useState } from 'react';
import { CartItem, MenuItem, ScreenType, UserProfile } from '../types';
import { MENU_ITEMS } from '../data/mockData';

interface BerandaScreenProps {
  user: UserProfile;
  cart: CartItem[];
  onNavigate: (screen: ScreenType) => void;
  onOpenCustomizer: (item: MenuItem) => void;
  onQuickAddToCart: (item: MenuItem) => void;
  onShowToast: (message: string) => void;
}

export const BerandaScreen: React.FC<BerandaScreenProps> = ({
  user,
  cart,
  onNavigate,
  onOpenCustomizer,
  onQuickAddToCart,
  onShowToast,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Auto-rotate hero banner
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === 0 ? 1 : 0));
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const totalCartPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalCartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  // Promo items for the 2-column grid
  const promoItems = MENU_ITEMS.filter((i) =>
    ['karsa-aren-latte', 'sea-salt-caramel', 'pandan-cold-drip', 'oat-spanish-latte'].includes(i.id)
  );

  // Best seller items for horizontal scroll
  const bestSellers = MENU_ITEMS.filter((i) =>
    ['karsa-aren-1000ml', 'almond-butter-croissant', 'v60-flores-bajawa'].includes(i.id)
  );

  // Packages
  const paketPelajar = MENU_ITEMS.find((i) => i.id === 'paket-pelajar');
  const paketNongkrong = MENU_ITEMS.find((i) => i.id === 'paket-nongkrong');

  // Filtered items when user searches
  const searchResults = searchQuery.trim()
    ? MENU_ITEMS.filter(
        (i) =>
          i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          i.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : null;

  return (
    <div className="flex flex-col w-full pb-28 pt-2">
      {/* Top Greeting & Loyalty Status */}
      <section className="px-margin pt-1 flex flex-col gap-space-sm">
        <div className="flex items-center justify-between gap-space-sm">
          <div className="flex flex-col min-w-0">
            <span className="text-xs text-on-surface-variant flex items-center gap-1 font-medium">
              Semangat Pagi ☕
            </span>
            <h1 className="text-2xl font-bold text-on-surface tracking-tight truncate">
              Hai, {user.name.split(' ')[0]}!
            </h1>
            <p className="text-xs text-on-surface-variant">Mau ngopi apa hari ini?</p>
          </div>

          {/* Membership Tier Pill */}
          <button
            onClick={() => onNavigate('saya')}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-container text-surface-container-lowest shadow-sm active:scale-95 transition-transform"
          >
            <span
              className="material-symbols-outlined text-[16px] text-secondary-container"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              stars
            </span>
            <span className="text-xs font-bold">{user.membershipTier}</span>
            <span className="w-1 h-1 rounded-full bg-secondary-container" />
            <span className="text-[11px] text-surface-container-high font-medium">
              {user.points.toLocaleString('id-ID')} Pts
            </span>
          </button>
        </div>

        {/* Live Search Input */}
        <div className="relative mt-2">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant/70">
            <span className="material-symbols-outlined text-[20px]">search</span>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari kopi favorit, paket hemat, pastry..."
            className="w-full pl-10 pr-10 py-3 rounded-full bg-surface-container text-on-surface placeholder:text-on-surface-variant/60 text-xs focus:outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-secondary/40 shadow-xs transition-all"
          />
          {searchQuery ? (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-on-surface-variant hover:text-secondary"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          ) : (
            <button
              onClick={() => onNavigate('menu')}
              aria-label="Filter Pencarian"
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-on-surface-variant hover:text-secondary transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">tune</span>
            </button>
          )}
        </div>

        {/* Quick Filter Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 -mx-margin px-margin no-scrollbar">
          <button
            onClick={() => {
              setSelectedFilter('all');
              setSearchQuery('');
            }}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors ${
              selectedFilter === 'all'
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest'
            }`}
          >
            <span
              className="material-symbols-outlined text-[16px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_fire_department
            </span>
            Semua Promo
          </button>
          <button
            onClick={() => onNavigate('menu')}
            className="shrink-0 px-4 py-2 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-container-highest transition-colors"
          >
            ☕ Espresso Series
          </button>
          <button
            onClick={() => onNavigate('menu')}
            className="shrink-0 px-4 py-2 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-container-highest transition-colors"
          >
            🥐 Pastry Hangat
          </button>
          <button
            onClick={() => onNavigate('menu')}
            className="shrink-0 px-4 py-2 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-container-highest transition-colors"
          >
            ❄️ Cold Brew & Drip
          </button>
          <button
            onClick={() => onNavigate('menu')}
            className="shrink-0 px-4 py-2 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-container-highest transition-colors"
          >
            🥛 Oatmilk Barista
          </button>
        </div>
      </section>

      {/* If Searching, show search results directly */}
      {searchResults ? (
        <section className="px-margin mt-4">
          <h2 className="text-sm font-bold text-on-surface mb-3">
            Hasil Pencarian "{searchQuery}" ({searchResults.length} Menu)
          </h2>
          {searchResults.length === 0 ? (
            <div className="p-8 text-center bg-surface-container-lowest rounded-2xl">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant/40">
                search_off
              </span>
              <p className="text-xs text-on-surface-variant mt-2">
                Tidak ada menu yang sesuai kata kunci.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {searchResults.map((item) => (
                <div
                  key={item.id}
                  className="bg-surface-container-lowest rounded-2xl p-3 flex flex-col justify-between shadow-xs border border-surface-container/50"
                >
                  <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-surface-container mb-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-on-surface line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-on-surface-variant line-clamp-1 mt-0.5">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-surface-container/50">
                    <span className="text-xs font-bold text-secondary">
                      Rp {item.price.toLocaleString('id-ID')}
                    </span>
                    <button
                      onClick={() => onOpenCustomizer(item)}
                      className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center active:scale-90"
                    >
                      <span className="material-symbols-outlined text-[16px]">add</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Interactive Hero Carousel */}
          <section className="mt-4 px-margin">
            <div className="relative overflow-hidden rounded-2xl shadow-md bg-primary-container">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {/* Slide 1: Diskon Kilat 40% */}
                <div className="min-w-full relative p-5 flex flex-col justify-between overflow-hidden min-h-[175px]">
                  <div className="absolute -right-8 -top-8 w-44 h-44 rounded-full bg-secondary-container/20 blur-2xl pointer-events-none" />
                  <div className="relative z-10 flex flex-col gap-1 max-w-[70%]">
                    <span className="inline-flex items-center gap-1 w-max px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] uppercase font-bold tracking-wide">
                      ⚡ Flash Deal Hari Ini
                    </span>
                    <h2 className="text-lg text-white font-bold leading-tight mt-1">
                      Diskon Kilat 40% Espresso & Cold Brew!
                    </h2>
                    <p className="text-xs text-surface-container-high line-clamp-2">
                      Suntikan kafein murni dari single-origin artisan pilihan roastmaster kami.
                    </p>
                  </div>
                  <div className="relative z-10 flex items-center justify-between mt-3">
                    <button
                      onClick={() => {
                        onShowToast('Voucher Diskon Kilat 40% berhasil diklaim!');
                        onNavigate('menu');
                      }}
                      className="px-4 py-1.5 rounded-full bg-surface-container-lowest text-primary text-xs font-bold shadow-sm active:scale-95 transition-all"
                    >
                      Klaim Voucher
                    </button>
                    <span className="text-[10px] text-secondary-fixed font-mono font-semibold">
                      Sisa 02:45:18
                    </span>
                  </div>
                  <div className="absolute right-2 bottom-0 w-28 h-28 pointer-events-none opacity-85">
                    <img
                      className="w-full h-full object-contain object-bottom"
                      alt="Artisanal cold brew glass"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDElMxtyC_dI8IqPKbv69sH7Q7VKWj3M-J_1W2wRZv2wVLDGZ3en-PMnCWULZ6egmQeas7C4wtT2lrXIo9c2UG39z3bYXbUslkbiXbuXHKEQidHDCTMZLr6lJYS-cXvgQpnkp_t9xcwZ8si4j4uYz0HO0JN_UkNNl6oBkq5V0D6DM0NYuZVFRtV44h_GeOQE1z4qjWy3BGMGACN12kreuEXF2wSrXfjCagPAdsNVDmsJeZrXaZP_LE"
                    />
                  </div>
                </div>

                {/* Slide 2: QRIS Cashback 30% */}
                <div className="min-w-full relative p-5 flex flex-col justify-between overflow-hidden min-h-[175px] bg-gradient-to-r from-tertiary-container to-primary-container">
                  <div className="relative z-10 flex flex-col gap-1 max-w-[72%]">
                    <span className="inline-flex items-center gap-1 w-max px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[10px] uppercase font-bold tracking-wide">
                      ✨ Spesial Pembayaran
                    </span>
                    <h2 className="text-lg text-white font-bold leading-tight mt-1">
                      Cashback 30% Non-Stop Tiap Hari
                    </h2>
                    <p className="text-xs text-surface-container-high line-clamp-2">
                      Pindai QRIS via GoPay, ShopeePay, atau BCA. Maksimal hemat sampai Rp 15.000!
                    </p>
                  </div>
                  <div className="relative z-10 flex items-center justify-between mt-3">
                    <button
                      onClick={() =>
                        onShowToast(
                          'Syarat Cashback: Minimal transaksi Rp 35.000 via QRIS resmi Kopi Karsa.'
                        )
                      }
                      className="px-4 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold shadow-sm active:scale-95 transition-all"
                    >
                      Lihat Syarat
                    </button>
                    <span className="text-[10px] text-tertiary-fixed-dim font-medium">
                      Min. belanja Rp 35rb
                    </span>
                  </div>
                  <div className="absolute right-3 bottom-2 w-24 h-24 pointer-events-none opacity-90">
                    <img
                      className="w-full h-full object-contain object-bottom"
                      alt="Smartphone QR code payment"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKzVkzJGplKJ50CNR6Dv-98JnR7nVAdfixLPXGkbeJzl3w2NPIon9WH80poBklXOgFPBu3b6Hnuer6KHOifGd8n0EgJoBva3huaDXZG9_qv4ZsO6kydfklEPMld9j1SQSK8KlA9Pe4fPo8U8bVeAZEFNYsZNwQ2nTOcrKjDxsS0_jd4fDAWMH7EANE28YIpdkqPJFfQjvB1qohZlsHeGSjVCT_oLSshKPRaEZSy9RbpsHZbYP3Kqc"
                    />
                  </div>
                </div>
              </div>

              {/* Indicator Dots */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
                <button
                  onClick={() => setCurrentSlide(0)}
                  aria-label="Slide 1"
                  className={`h-1.5 rounded-full transition-all ${
                    currentSlide === 0
                      ? 'w-4 bg-surface-container-lowest'
                      : 'w-1.5 bg-surface-container-lowest/40'
                  }`}
                />
                <button
                  onClick={() => setCurrentSlide(1)}
                  aria-label="Slide 2"
                  className={`h-1.5 rounded-full transition-all ${
                    currentSlide === 1
                      ? 'w-4 bg-surface-container-lowest'
                      : 'w-1.5 bg-surface-container-lowest/40'
                  }`}
                />
              </div>
            </div>
          </section>

          {/* Special Package Spotlight (Grid 2-Column Bento) */}
          <section className="mt-6 px-margin">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-lg text-on-surface font-bold">Paket Favorit & Hemat</h2>
                <p className="text-xs text-on-surface-variant">
                  Porsi mantap, pas di kantong teman ngopi
                </p>
              </div>
              <button
                onClick={() => onNavigate('menu')}
                className="text-xs text-secondary font-bold hover:underline"
              >
                Semua
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Card: Paket Pelajar */}
              {paketPelajar && (
                <div className="relative p-4 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col justify-between overflow-hidden border border-surface-container/60">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col pr-1">
                      <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold w-max">
                        🎓 Hemat KTM
                      </span>
                      <h3 className="text-sm text-on-surface font-bold mt-1.5">
                        {paketPelajar.name}
                      </h3>
                      <p className="text-xs text-on-surface-variant mt-0.5 leading-snug">
                        {paketPelajar.description}
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-surface-container">
                      <img
                        className="w-full h-full object-cover"
                        alt="Paket Pelajar"
                        src={paketPelajar.image}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3 bg-surface-container-low/60 -mx-4 -mb-4 px-4 py-3 border-t border-surface-container">
                    <div className="flex flex-col">
                      <span className="line-through text-on-surface-variant text-[11px]">
                        Rp {paketPelajar.originalPrice?.toLocaleString('id-ID')}
                      </span>
                      <span className="text-sm text-secondary font-bold">
                        Rp {paketPelajar.price.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <button
                      onClick={() => onQuickAddToCart(paketPelajar)}
                      className="px-3.5 py-1.5 rounded-full bg-primary hover:bg-primary-container text-on-primary text-xs font-bold flex items-center gap-1 active:scale-95 transition-transform shadow-xs"
                    >
                      <span className="material-symbols-outlined text-[16px]">add</span>
                      Pesan
                    </button>
                  </div>
                </div>
              )}

              {/* Card: Paket Nongkrong */}
              {paketNongkrong && (
                <div className="relative p-4 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col justify-between overflow-hidden border border-surface-container/60">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col pr-1">
                      <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[10px] font-bold w-max">
                        👥 Rame-Rame Seru
                      </span>
                      <h3 className="text-sm text-on-surface font-bold mt-1.5">
                        {paketNongkrong.name}
                      </h3>
                      <p className="text-xs text-on-surface-variant mt-0.5 leading-snug">
                        {paketNongkrong.description}
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-surface-container">
                      <img
                        className="w-full h-full object-cover"
                        alt="Paket Nongkrong"
                        src={paketNongkrong.image}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3 bg-surface-container-low/60 -mx-4 -mb-4 px-4 py-3 border-t border-surface-container">
                    <div className="flex flex-col">
                      <span className="line-through text-on-surface-variant text-[11px]">
                        Rp {paketNongkrong.originalPrice?.toLocaleString('id-ID')}
                      </span>
                      <span className="text-sm text-secondary font-bold">
                        Rp {paketNongkrong.price.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <button
                      onClick={() => onQuickAddToCart(paketNongkrong)}
                      className="px-3.5 py-1.5 rounded-full bg-primary hover:bg-primary-container text-on-primary text-xs font-bold flex items-center gap-1 active:scale-95 transition-transform shadow-xs"
                    >
                      <span className="material-symbols-outlined text-[16px]">add</span>
                      Pesan
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Promo Bank Banner Mini */}
            <div className="mt-3 p-3.5 rounded-2xl bg-surface-container flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">credit_card</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs text-on-surface font-bold truncate">
                    Diskon 50% Bank Partner
                  </span>
                  <span className="text-[11px] text-on-surface-variant truncate">
                    Spesial hari Senin & Jumat via Kartu Debit/Kredit
                  </span>
                </div>
              </div>
              <button
                onClick={() =>
                  onShowToast('Diskon 50% berlaku otomatis saat checkout dengan kartu BCA/Mandiri.')
                }
                className="px-2.5 py-1 rounded-full bg-surface-container-lowest text-[11px] text-secondary font-bold shrink-0 hover:bg-surface-container-high transition-colors"
              >
                S&K
              </button>
            </div>
          </section>

          {/* Section: Varian Kopi Sedang Promo */}
          <section className="mt-6 px-margin">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-lg text-on-surface font-bold">Varian Kopi Sedang Promo</h2>
                <p className="text-xs text-on-surface-variant">
                  Racikan barista terbaik dengan diskon manis
                </p>
              </div>
              <button
                onClick={() => onNavigate('menu')}
                className="text-xs text-secondary font-bold hover:underline"
              >
                Semua
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {promoItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-surface-container-lowest rounded-2xl p-3 flex flex-col justify-between shadow-xs border border-surface-container/60 relative group"
                >
                  <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-surface-container-low mb-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {item.tag && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold shadow-xs">
                        {item.tag}
                      </span>
                    )}
                    {item.rating && (
                      <div className="absolute bottom-2 left-2 flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-primary-container/80 text-white backdrop-blur-xs text-[10px] font-semibold">
                        <span
                          className="material-symbols-outlined text-[12px] text-secondary-container"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>
                        <span>{item.rating}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-on-surface leading-tight truncate">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-on-surface-variant mt-0.5 line-clamp-1">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-1 border-t border-surface-container/40">
                    <div className="flex flex-col">
                      {item.originalPrice && (
                        <span className="text-[10px] line-through text-on-surface-variant">
                          Rp {item.originalPrice.toLocaleString('id-ID')}
                        </span>
                      )}
                      <span className="text-xs font-bold text-secondary">
                        Rp {item.price.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <button
                      onClick={() => onOpenCustomizer(item)}
                      aria-label={`Tambah ${item.name}`}
                      className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center active:scale-90 transition-transform shadow-xs hover:bg-primary-container"
                    >
                      <span className="material-symbols-outlined text-[18px]">add</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section: Koleksi Karsa Terlaris (Horizontal Scrollable) */}
          <section className="mt-6">
            <div className="px-margin flex items-center justify-between mb-3">
              <div>
                <h2 className="text-lg text-on-surface font-bold">Koleksi Karsa Terlaris</h2>
                <p className="text-xs text-on-surface-variant">
                  Paling sering dipesan kawan Karsa minggu ini
                </p>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[11px] text-secondary font-bold flex items-center gap-0.5">
                  <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                  Trending
                </span>
              </div>
            </div>

            <div className="flex items-stretch gap-3 overflow-x-auto px-margin no-scrollbar pb-2">
              {bestSellers.map((item) => (
                <div
                  key={item.id}
                  className="w-64 shrink-0 p-3 rounded-2xl bg-surface-container-lowest shadow-xs border border-surface-container/60 flex flex-col justify-between"
                >
                  <div className="relative w-full h-32 rounded-xl overflow-hidden bg-surface-container-low mb-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    {item.tag && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-primary-container text-white text-[10px] font-bold shadow-xs">
                        {item.tag}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px]">
                      <span className="material-symbols-outlined text-[14px] text-secondary">
                        trending_up
                      </span>
                      {item.soldCount || 'Terlaris'}
                    </div>
                    <h3 className="text-xs font-bold text-on-surface mt-0.5 truncate">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-on-surface-variant line-clamp-1">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-2 bg-surface-container-low/40 rounded-xl px-2.5 py-1.5 border border-surface-container/40">
                    <div className="flex flex-col">
                      {item.originalPrice && (
                        <span className="text-[10px] line-through text-on-surface-variant">
                          Rp {item.originalPrice.toLocaleString('id-ID')}
                        </span>
                      )}
                      <span className="text-xs text-secondary font-bold">
                        Rp {item.price.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <button
                      onClick={() => onQuickAddToCart(item)}
                      className="px-3 py-1 rounded-full bg-primary text-on-primary text-[11px] font-bold active:scale-95 transition-transform"
                    >
                      + Tambah
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Floating Sticky Cart Summary Preview Widget */}
      {totalCartCount > 0 && (
        <div className="fixed bottom-20 inset-x-0 z-30 px-margin pointer-events-none animate-in slide-in-from-bottom duration-300">
          <div className="pointer-events-auto max-w-md mx-auto p-3.5 rounded-2xl bg-primary-container text-surface-container-lowest shadow-xl flex items-center justify-between backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold">
                <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-white text-[10px] font-bold">
                  {totalCartCount}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-surface-container-high">Keranjang Pesanan</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-sm font-bold text-white">
                    Rp {totalCartPrice.toLocaleString('id-ID')}
                  </span>
                  <span className="text-[11px] text-secondary-fixed">
                    • {totalCartCount} Menu
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={() => onNavigate('pesanan')}
              className="px-4 py-2 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold flex items-center gap-1 active:scale-95 transition-transform shadow-md hover:bg-secondary hover:text-white"
            >
              <span>Cek Out</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
