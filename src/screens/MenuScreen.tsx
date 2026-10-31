import React, { useState } from 'react';
import { Branch, CartItem, MenuItem, OrderMode, ScreenType } from '../types';
import { MENU_ITEMS } from '../data/mockData';

interface MenuScreenProps {
  selectedBranch: Branch;
  cart: CartItem[];
  orderMode: OrderMode;
  onSetOrderMode: (mode: OrderMode) => void;
  onOpenBranchModal: () => void;
  onOpenCustomizer: (item: MenuItem) => void;
  onUpdateCartQty: (itemId: string, delta: number) => void;
  onNavigate: (screen: ScreenType) => void;
  onShowToast: (message: string) => void;
}

export const MenuScreen: React.FC<MenuScreenProps> = ({
  selectedBranch,
  cart,
  orderMode,
  onSetOrderMode,
  onOpenBranchModal,
  onOpenCustomizer,
  onUpdateCartQty,
  onNavigate,
  onShowToast,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMilk, setSelectedMilk] = useState<string | null>(null);
  const [deliveryAddress, setDeliveryAddress] = useState(
    'Apartemen Botanica Tower 2, Kebayoran Lama'
  );

  const categories = [
    { id: 'all', label: 'Semua' },
    { id: 'signature', label: '✨ Signature Karsa' },
    { id: 'espresso', label: 'Espresso Based' },
    { id: 'noncoffee', label: 'Matcha & Non-Coffee' },
    { id: 'manual', label: 'Manual Brew' },
    { id: 'pastry', label: '🥐 Pastry & Toast' },
    { id: 'bottled', label: '1 Liter Bottle' },
  ];

  const milkOptions = [
    'Dairy (Fresh Milk)',
    '🌾 Oat Milk (Oatside)',
    '🥜 Almond Milk',
    'Soy Lactose-Free',
  ];

  // Filtering products
  const filteredItems = MENU_ITEMS.filter((item) => {
    // category filter
    if (activeCategory !== 'all' && item.category !== activeCategory) {
      return false;
    }
    // search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (!item.name.toLowerCase().includes(q) && !item.description.toLowerCase().includes(q)) {
        return false;
      }
    }
    // milk tag highlight
    if (selectedMilk) {
      if (selectedMilk.includes('Oat') && !item.name.toLowerCase().includes('oat') && !item.canCustomize) {
        return false;
      }
    }
    return true;
  });

  const totalCartPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalCartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  // Helper to get cart item qty for an item
  const getCartQty = (itemId: string) => {
    const found = cart.find((c) => c.id === itemId);
    return found ? found.qty : 0;
  };

  return (
    <div className="flex flex-col w-full pb-32 pt-2">
      {/* Mode Switcher Section (Pickup vs Delivery) */}
      <div className="px-margin pt-1 pb-2">
        <div className="bg-surface-container-high p-1 rounded-full flex items-center justify-between shadow-xs relative">
          <button
            type="button"
            onClick={() => onSetOrderMode('pickup')}
            aria-pressed={orderMode === 'pickup'}
            className={`flex-1 py-2 px-3 rounded-full flex items-center justify-center gap-1.5 transition-all duration-200 text-xs font-bold ${
              orderMode === 'pickup'
                ? 'bg-primary text-on-primary shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[17px]">shopping_bag</span>
            <span className="truncate">Ambil di Outlet</span>
          </button>
          <button
            type="button"
            onClick={() => onSetOrderMode('delivery')}
            aria-pressed={orderMode === 'delivery'}
            className={`flex-1 py-2 px-3 rounded-full flex items-center justify-center gap-1.5 transition-all duration-200 text-xs font-bold ${
              orderMode === 'delivery'
                ? 'bg-primary text-on-primary shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[17px]">moped</span>
            <span className="truncate">Antar ke Alamat</span>
          </button>
        </div>
      </div>

      {/* Dynamic Location & ETA Banner */}
      <div className="px-margin mb-3">
        {orderMode === 'pickup' ? (
          <div className="bg-surface-container-lowest p-3.5 rounded-2xl shadow-xs flex flex-col gap-2.5 border border-surface-container/60">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[18px]">storefront</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-bold text-on-surface truncate">
                      {selectedBranch.name}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-bold">
                      {selectedBranch.distance}
                    </span>
                  </div>
                  <span className="text-[11px] text-on-surface-variant truncate">
                    Buka sampai {selectedBranch.hours.split('-')[1]?.trim() || '23:00'} • 5 cabang terdekat
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenBranchModal}
                className="px-3 py-1 rounded-full bg-surface-container text-secondary text-xs font-bold whitespace-nowrap hover:bg-surface-container-high transition-colors"
              >
                Ubah
              </button>
            </div>

            <div className="flex items-center justify-between pt-1.5 bg-surface-container-low px-3 py-1.5 rounded-xl border border-surface-container/40">
              <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px]">
                <span className="material-symbols-outlined text-secondary text-[16px]">schedule</span>
                <span>Estimasi siap:</span>
              </div>
              <span className="text-xs font-bold text-secondary">10 - 15 Menit</span>
            </div>
          </div>
        ) : (
          <div className="bg-surface-container-lowest p-3.5 rounded-2xl shadow-xs flex flex-col gap-2.5 border border-surface-container/60">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[18px]">location_on</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] text-secondary uppercase font-bold tracking-wider">
                    Tujuan Pengantaran
                  </span>
                  <span className="text-xs font-bold text-on-surface truncate">
                    {deliveryAddress}
                  </span>
                  <span className="text-[11px] text-on-surface-variant truncate">
                    Diantar langsung dari {selectedBranch.name}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const newAddr = prompt('Masukkan alamat baru:', deliveryAddress);
                  if (newAddr) {
                    setDeliveryAddress(newAddr);
                    onShowToast('Alamat berhasil diperbarui!');
                  }
                }}
                className="px-3 py-1 rounded-full bg-surface-container text-secondary text-xs font-bold whitespace-nowrap hover:bg-surface-container-high transition-colors"
              >
                Ganti
              </button>
            </div>

            <div className="flex items-center justify-between pt-1.5 bg-surface-container-low px-3 py-1.5 rounded-xl border border-surface-container/40">
              <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px]">
                <span className="material-symbols-outlined text-secondary text-[16px]">electric_moped</span>
                <span>Perkiraan tiba di lokasimu:</span>
              </div>
              <span className="text-xs font-bold text-secondary">25 - 35 Menit</span>
            </div>
          </div>
        )}
      </div>

      {/* Search & Milk Preferences */}
      <div className="px-margin flex flex-col gap-2.5 mb-3">
        <div className="relative flex items-center w-full">
          <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[18px] pointer-events-none">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari es kopi susu, pastry, cold brew..."
            className="w-full bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/60 text-xs pl-10 pr-9 py-2.5 rounded-full outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-secondary/40 shadow-xs transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 text-on-surface-variant hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          )}
        </div>

        {/* Milk Selection Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          <span className="text-[11px] font-bold text-on-surface-variant shrink-0 mr-0.5 flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px] text-secondary">water_drop</span>
            Susu:
          </span>
          {milkOptions.map((opt) => {
            const isSelected = selectedMilk === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedMilk(isSelected ? null : opt)}
                className={`px-3 py-1 rounded-full text-[11px] whitespace-nowrap transition-all font-semibold active:scale-95 ${
                  isSelected
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sticky Category Navigation Bar */}
      <div className="sticky top-20 z-20 bg-[#fdf9f3]/95 backdrop-blur-md py-2 px-margin shadow-[0_4px_12px_rgba(43,29,24,0.03)] border-b border-surface-container/50">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {categories.map((c) => {
            const isCatActive = activeCategory === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveCategory(c.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  isCatActive
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Curated Promo Banner Highlight */}
      <div className="px-margin mt-3 mb-3">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary-container via-[#231713] to-secondary-fixed p-4 shadow-sm text-white flex items-center justify-between">
          <div className="relative z-10 max-w-[70%]">
            <span className="inline-block px-2 py-0.5 rounded-full bg-secondary text-white text-[10px] font-bold uppercase tracking-wider mb-1">
              Promo Sore Ini
            </span>
            <h3 className="text-sm font-bold leading-snug">Diskon 25% Pasangan Senja</h3>
            <p className="text-[11px] text-surface-container-high mt-0.5">
              1 Kopi Karsa Aren + 1 Butter Croissant hangat cuma Rp 38.000
            </p>
            <button
              onClick={() => onShowToast('Paket Pasangan Senja ditambahkan!')}
              className="mt-2.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-bold shadow-xs active:scale-95"
            >
              Ambil Promo
            </button>
          </div>
          <div className="absolute right-[-10px] bottom-[-10px] w-28 h-28 opacity-90 rounded-full overflow-hidden">
            <img
              className="w-full h-full object-cover"
              alt="Promo coffee and croissant"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDh7zWdGPUp7f2Ia-jrZ5QiL9DhEfB_FW7iC191K6nqtjrlPUq9FaDEx9m7fdKES3cqPHqUbOKzvUUESnbj2_LrT6ADGvRQtkcumJdbZ2CMQw55BA26XJZE3rEfnlRn6v-72YOfJL5gUbj0fcODR3KJCppD5hQEsaVXVL-gLJA8qrZBQjRk25c1WzY6F3NCb81yHnhyhk-AxB3ZjeTyNPClQn8BdSU_M7PBWj5RfNf6D3UT0G_MnQ"
            />
          </div>
        </div>
      </div>

      {/* Products List */}
      <div className="px-margin flex flex-col gap-3">
        {filteredItems.map((item) => {
          const qty = getCartQty(item.id);
          return (
            <div
              key={item.id}
              className="bg-surface-container-lowest p-3.5 rounded-2xl shadow-xs flex gap-3 relative transition-all border border-surface-container/60"
            >
              {/* Product Thumbnail */}
              <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-surface-container">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                {item.tag && (
                  <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-secondary text-white text-[9px] font-bold shadow-xs">
                    {item.tag}
                  </span>
                )}
              </div>

              {/* Product Info */}
              <div className="flex flex-col justify-between flex-1 min-w-0">
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="text-xs font-bold text-on-surface truncate">{item.name}</h4>
                    <div className="flex items-center gap-1 shrink-0">
                      {item.hasHotAndCold && (
                        <>
                          <span
                            className="w-5 h-5 rounded-full bg-surface-container flex items-center justify-center text-secondary text-[10px]"
                            title="Dingin"
                          >
                            <span className="material-symbols-outlined text-[13px]">ac_unit</span>
                          </span>
                          <span
                            className="w-5 h-5 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant text-[10px]"
                            title="Panas"
                          >
                            <span className="material-symbols-outlined text-[13px]">
                              local_fire_department
                            </span>
                          </span>
                        </>
                      )}
                      {item.isColdOnly && (
                        <span className="w-5 h-5 rounded-full bg-surface-container flex items-center justify-center text-secondary text-[10px]">
                          <span className="material-symbols-outlined text-[13px]">ac_unit</span>
                        </span>
                      )}
                      {item.isHotOnly && (
                        <span className="w-5 h-5 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant text-[10px]">
                          <span className="material-symbols-outlined text-[13px]">
                            local_fire_department
                          </span>
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-[11px] text-on-surface-variant line-clamp-1 mt-0.5">
                    {item.description}
                  </p>

                  <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                    {item.notesTag && (
                      <span className="px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant text-[10px]">
                        {item.notesTag}
                      </span>
                    )}
                    {item.canCustomize && (
                      <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-secondary text-[10px] font-semibold">
                        Bisa atur gula & es
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-2 pt-1 border-t border-surface-container/40">
                  <div className="flex flex-col">
                    {item.originalPrice && (
                      <span className="text-[10px] text-on-surface-variant/70 line-through">
                        Rp {item.originalPrice.toLocaleString('id-ID')}
                      </span>
                    )}
                    <span className="text-xs font-bold text-on-surface">
                      Rp {item.price.toLocaleString('id-ID')}
                    </span>
                  </div>

                  {/* Quantity Stepper vs Add Button */}
                  {qty > 0 ? (
                    <div className="flex items-center bg-surface-container-high rounded-full p-0.5 gap-2 shadow-xs">
                      <button
                        type="button"
                        aria-label="Kurangi"
                        onClick={() => onUpdateCartQty(item.id, -1)}
                        className="w-7 h-7 rounded-full bg-surface-container-lowest text-on-surface flex items-center justify-center font-bold hover:bg-surface transition-colors active:scale-95"
                      >
                        <span className="material-symbols-outlined text-[16px]">remove</span>
                      </button>
                      <span className="text-xs font-bold text-on-surface px-1">{qty}</span>
                      <button
                        type="button"
                        aria-label="Tambah"
                        onClick={() => onUpdateCartQty(item.id, 1)}
                        className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold hover:bg-primary-container transition-colors active:scale-95"
                      >
                        <span className="material-symbols-outlined text-[16px]">add</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (item.canCustomize) {
                          onOpenCustomizer(item);
                        } else {
                          onUpdateCartQty(item.id, 1);
                        }
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-secondary text-white text-xs font-bold flex items-center gap-1 shadow-xs hover:bg-secondary-container transition-all active:scale-95"
                    >
                      <span className="material-symbols-outlined text-[16px]">add</span>
                      Tambah
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Sticky Cart Summary Trigger */}
      {totalCartCount > 0 && (
        <aside
          aria-label="Ringkasan Keranjang Belanja"
          className="fixed bottom-20 inset-x-0 z-30 px-margin pointer-events-none animate-in slide-in-from-bottom duration-300"
        >
          <div className="pointer-events-auto bg-primary text-white rounded-full p-2 pl-4 pr-2 shadow-[0_8px_24px_rgba(43,29,24,0.30)] flex items-center justify-between max-w-md mx-auto">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-white shrink-0">
                <span className="material-symbols-outlined text-[18px]">local_mall</span>
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white text-primary text-[10px] font-bold flex items-center justify-center">
                  {totalCartCount}
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] text-surface-container-high truncate font-medium">
                  {totalCartCount} Item dalam pesanan
                </span>
                <span className="text-xs font-bold text-white truncate">
                  Rp {totalCartPrice.toLocaleString('id-ID')}
                </span>
              </div>
            </div>
            <button
              onClick={() => onNavigate('pesanan')}
              className="px-4 py-2 rounded-full bg-secondary hover:bg-secondary-container text-white text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 shadow-xs"
            >
              <span>Lihat Pesanan</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </aside>
      )}
    </div>
  );
};
