import React, { useState } from 'react';
import { MerchItem, ScreenType, UserProfile } from '../types';
import { MERCH_ITEMS } from '../data/mockData';

interface MerchScreenProps {
  user: UserProfile;
  onAddToCart: (merch: MerchItem, size?: string) => void;
  onDirectCheckout: (merch: MerchItem, size?: string) => void;
  onNavigate: (screen: ScreenType) => void;
  onShowToast: (message: string) => void;
}

export const MerchScreen: React.FC<MerchScreenProps> = ({
  user,
  onAddToCart,
  onDirectCheckout,
  onNavigate,
  onShowToast,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({
    'kaos-artisan-roastery': 'L',
    'tee-ngopi-dulu': 'L',
  });

  const categories = [
    { id: 'all', label: 'Semua' },
    { id: 'tumbler', label: 'Tumbler & Botol' },
    { id: 'apparel', label: 'Kaos & Apparel' },
    { id: 'bag', label: 'Totebag & Canvas' },
    { id: 'brew', label: 'Alat Seduh Rumahan' },
  ];

  const filteredMerch =
    selectedCategory === 'all'
      ? MERCH_ITEMS
      : MERCH_ITEMS.filter((item) => item.category === selectedCategory);

  const handleSelectSize = (itemId: string, size: string) => {
    setSelectedSizes((prev) => ({ ...prev, [itemId]: size }));
  };

  const handleRedeemPoints = (item: MerchItem) => {
    if (user.points < item.pointsPrice) {
      onShowToast(
        `Poin Anda belum cukup (${user.points} / ${item.pointsPrice} Butir dibutuhkan).`
      );
    } else {
      onShowToast(
        `Klaim ${item.name} berhasil! Silakan tunjukkan barcode di outlet untuk penukaran.`
      );
      onNavigate('saya');
    }
  };

  return (
    <div className="flex flex-col w-full pb-28 pt-2">
      {/* Exclusive Merch Hero Banner */}
      <section className="relative mx-margin mt-1 rounded-3xl overflow-hidden bg-primary-container text-white shadow-md">
        <div
          className="relative w-full h-56 bg-cover bg-center flex flex-col justify-end p-5"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCPU9RWT5CVoEPJrUe2NZHUS69__xmwTXgPnKKmg2GpR0J1VXTJVlPT1yL9HtKkaYvHBpKzkTizABQMsGT4AX4hYSlsteJO3n9N9T7GCch76Tx0QfIi1sls5sHR813Xfi76lVgsEU8OxRBsmurZE3zoBYTj3q7a_MIoorTNsz8jD-tlyyuNboE92UCMc8CivXeVYSvtPzWt5uCcsxIlDOHBGLJ8PnXsydX-lqhOmchsWVmwCjG0lLA')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-primary-container/60 to-transparent" />
          <div className="relative z-10 flex flex-col gap-1">
            <div className="inline-flex items-center gap-1 bg-secondary-container/90 text-on-secondary-container px-3 py-1 rounded-full self-start shadow-xs backdrop-blur-xs">
              <span
                className="material-symbols-outlined text-[15px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                stars
              </span>
              <span className="text-[10px] uppercase tracking-wider font-bold">
                Koleksi Terbatas 2024
              </span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white leading-tight">
              Karsa Lifestyle & Merch
            </h1>
            <p className="text-xs text-surface-container-high max-w-[280px]">
              Bawa Pulang Semangat Kopi Karsa ke ruang harianmu dengan estetika artisanal.
            </p>
          </div>
        </div>
      </section>

      {/* Eco Tumbler Refill Perk Card */}
      <section className="mx-margin mt-3">
        <div className="bg-secondary-fixed text-on-secondary-fixed p-3.5 rounded-2xl flex items-center gap-3 shadow-xs border border-secondary-container/30">
          <div className="w-11 h-11 rounded-full bg-secondary text-white flex items-center justify-center shrink-0 shadow-xs">
            <span className="material-symbols-outlined text-[22px]">eco</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="text-[10px] uppercase font-bold text-secondary tracking-wider">
                Keuntungan Refill
              </span>
              <span className="bg-secondary/15 text-secondary text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                Hemat 15%
              </span>
            </div>
            <p className="text-xs text-on-secondary-fixed-variant leading-snug">
              Bawa tumbler Karsa saat refill di outlet, dapatkan diskon 15% setiap pembelian kopi
              selamanya!
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter Pills (Horizontal Scroll) */}
      <section className="mt-4 w-full">
        <div className="flex items-center justify-between px-margin mb-2">
          <span className="text-xs font-bold text-on-surface">Kategori Merch</span>
          <span className="text-[11px] text-on-surface-variant">
            {filteredMerch.length} Pilihan
          </span>
        </div>
        <div className="flex gap-2 overflow-x-auto px-margin no-scrollbar py-0.5">
          {categories.map((c) => {
            const isCatActive = selectedCategory === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCategory(c.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  isCatActive
                    ? 'bg-primary text-white shadow-xs'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Merch Product Grid */}
      <section className="mt-3 px-margin flex flex-col gap-3.5">
        {filteredMerch.map((item) => {
          const selectedSize = selectedSizes[item.id] || (item.sizes ? item.sizes[0] : undefined);
          return (
            <article
              key={item.id}
              className="bg-surface-container-lowest rounded-3xl p-4 shadow-xs border border-surface-container/60 flex flex-col gap-2.5 transition-all"
            >
              {/* Image & Stock Badge */}
              <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-surface-container">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />

                {item.capacityOrSize && (
                  <span className="absolute top-2.5 left-2.5 bg-primary/80 backdrop-blur-xs text-white text-[10px] px-2.5 py-1 rounded-full font-semibold">
                    {item.capacityOrSize}
                  </span>
                )}

                {item.sizes && (
                  <div className="absolute top-2.5 left-2.5 flex gap-1">
                    {item.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => handleSelectSize(item.id, s)}
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold transition-all ${
                          selectedSize === s
                            ? 'bg-secondary text-white shadow-xs scale-105'
                            : 'bg-primary/80 backdrop-blur-xs text-white/90 hover:bg-primary'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}

                <div className="absolute bottom-2.5 right-2.5 bg-surface-container-lowest/95 backdrop-blur-xs px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-error" />
                  <span className="text-[10px] font-bold text-on-surface">
                    {item.stockText}
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <div className="flex flex-col gap-0.5 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] text-secondary font-bold uppercase tracking-wider">
                    {item.series}
                  </span>
                  <span className="text-[11px] text-on-surface-variant font-medium">
                    {item.highlight}
                  </span>
                </div>
                <h2 className="text-sm text-on-surface font-bold leading-snug">
                  {item.name}
                </h2>
                <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Point Exchange Perk Badge */}
              <button
                type="button"
                onClick={() => handleRedeemPoints(item)}
                className="bg-surface-container-low hover:bg-surface-container px-3 py-2 rounded-xl flex items-center justify-between text-on-surface transition-colors text-left"
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="material-symbols-outlined text-secondary text-[18px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    loyalty
                  </span>
                  <span className="text-xs text-on-surface-variant">Atau tukar dengan</span>
                </div>
                <span className="text-xs font-bold text-secondary">
                  {item.pointsPrice.toLocaleString('id-ID')} Pts
                </span>
              </button>

              {/* Price & Actions */}
              <div className="flex items-center justify-between pt-1 border-t border-surface-container/50">
                <div>
                  <span className="text-[10px] text-on-surface-variant block">Harga Member</span>
                  <span className="text-sm font-extrabold text-on-surface">
                    Rp {item.price.toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={`Tambah ${item.name} ke keranjang`}
                    onClick={() => onAddToCart(item, selectedSize)}
                    className="w-10 h-10 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-container-high transition-colors active:scale-95 shadow-xs"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      add_shopping_cart
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDirectCheckout(item, selectedSize)}
                    className="h-10 px-4 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center hover:bg-primary-container transition-colors shadow-xs active:scale-95"
                  >
                    Beli Sekarang
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
