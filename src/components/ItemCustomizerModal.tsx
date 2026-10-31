import React, { useState } from 'react';
import { MenuItem } from '../types';

interface ItemCustomizerModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: MenuItem, qty: number, options: {
    sweetness?: string;
    ice?: string;
    milk?: string;
    hotOrIced?: 'cold' | 'hot';
    notes?: string;
  }) => void;
}

export const ItemCustomizerModal: React.FC<ItemCustomizerModalProps> = ({
  item,
  isOpen,
  onClose,
  onAddToCart,
}) => {
  if (!isOpen || !item) return null;

  const [qty, setQty] = useState(1);
  const [hotOrIced, setHotOrIced] = useState<'cold' | 'hot'>(
    item.isHotOnly ? 'hot' : 'cold'
  );
  const [sweetness, setSweetness] = useState('Less Sugar (70%)');
  const [iceLevel, setIceLevel] = useState('Normal Ice');
  const [milk, setMilk] = useState('Dairy (Fresh Milk)');
  const [notes, setNotes] = useState('');

  // Additional price for premium milk
  const milkPriceAddon = milk.includes('Oatside')
    ? 6000
    : milk.includes('Almond')
    ? 8000
    : 0;

  const unitPrice = item.price + milkPriceAddon;
  const totalPrice = unitPrice * qty;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart(item, qty, {
      sweetness,
      ice: hotOrIced === 'hot' ? 'Hot' : iceLevel,
      milk,
      hotOrIced,
      notes,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#110604]/50 backdrop-blur-xs flex items-end justify-center animate-in fade-in duration-200">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md bg-[#fdf9f3] rounded-t-[2rem] p-5 shadow-2xl flex flex-col max-h-[90vh] overflow-y-auto z-10 animate-in slide-in-from-bottom duration-300">
        <div className="w-12 h-1.5 bg-surface-container-highest rounded-full mx-auto mb-3" />

        {/* Header Preview */}
        <div className="flex items-start gap-3 pb-3 border-b border-surface-container">
          <img
            src={item.image}
            alt={item.name}
            className="w-20 h-20 rounded-xl object-cover bg-surface-container shrink-0"
          />
          <div className="flex flex-col flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1">
              <h3 className="text-base font-bold text-on-surface truncate">{item.name}</h3>
              <button
                onClick={onClose}
                className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface shrink-0"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            </div>
            <p className="text-xs text-on-surface-variant line-clamp-2 mt-0.5">
              {item.description}
            </p>
            <span className="text-sm font-bold text-secondary mt-1">
              Rp {item.price.toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-3">
          {/* Hot or Cold Selection (if available) */}
          {item.hasHotAndCold && (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-on-surface uppercase tracking-wide">
                Pilihan Suhu
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setHotOrIced('cold')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                    hotOrIced === 'cold'
                      ? 'bg-primary text-on-primary border-primary shadow-xs'
                      : 'bg-surface-container-lowest text-on-surface-variant border-surface-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">ac_unit</span>
                  Dingin (Iced)
                </button>
                <button
                  type="button"
                  onClick={() => setHotOrIced('hot')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                    hotOrIced === 'hot'
                      ? 'bg-primary text-on-primary border-primary shadow-xs'
                      : 'bg-surface-container-lowest text-on-surface-variant border-surface-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                  Panas (Hot)
                </button>
              </div>
            </div>
          )}

          {/* Sweetness Level */}
          {item.canCustomize && (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-on-surface uppercase tracking-wide">
                Tingkat Gula Aren (Sweetness)
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  'Normal Sugar (100%)',
                  'Less Sugar (70%)',
                  'Mild Sugar (50%)',
                  'No Sugar (0%)',
                ].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSweetness(opt)}
                    className={`py-2 px-2.5 rounded-xl font-medium border text-left transition-all ${
                      sweetness === opt
                        ? 'bg-secondary text-on-secondary border-secondary font-bold shadow-xs'
                        : 'bg-surface-container-lowest text-on-surface-variant border-surface-container hover:bg-surface-container'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Ice Level (if cold) */}
          {item.canCustomize && hotOrIced === 'cold' && (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-on-surface uppercase tracking-wide">
                Jumlah Es (Ice Level)
              </label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {['Normal Ice', 'Less Ice', 'No Ice'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setIceLevel(opt)}
                    className={`py-2 px-2 rounded-xl text-center font-medium border transition-all ${
                      iceLevel === opt
                        ? 'bg-secondary text-on-secondary border-secondary font-bold shadow-xs'
                        : 'bg-surface-container-lowest text-on-surface-variant border-surface-container hover:bg-surface-container'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Milk Preference */}
          {item.canCustomize && (
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-on-surface uppercase tracking-wide">
                  Pilihan Susu
                </label>
                <span className="text-[10px] text-secondary font-semibold">Opsi Barista</span>
              </div>
              <div className="flex flex-col gap-1.5 text-xs">
                {[
                  { label: 'Dairy (Fresh Milk)', add: '+Rp 0' },
                  { label: '🌾 Oat Milk (Oatside)', add: '+Rp 6.000' },
                  { label: '🥜 Almond Milk Barista', add: '+Rp 8.000' },
                ].map((m) => (
                  <label
                    key={m.label}
                    onClick={() => setMilk(m.label)}
                    className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                      milk === m.label
                        ? 'bg-surface-container-lowest border-secondary text-on-surface font-semibold ring-1 ring-secondary/30'
                        : 'bg-surface-container-lowest border-surface-container text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    <span>{m.label}</span>
                    <span className="text-[11px] text-secondary font-bold">{m.add}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Notes for Barista */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-on-surface uppercase tracking-wide">
              Catatan untuk Barista
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: Pisahkan es, sediakan sedotan ramah lingkungan..."
              className="w-full bg-surface-container-low text-on-surface text-xs p-2.5 rounded-xl outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-secondary/50 placeholder:text-on-surface-variant/60"
            />
          </div>

          {/* Quantity Stepper & Add Button */}
          <div className="pt-2 flex items-center justify-between gap-3 border-t border-surface-container">
            <div className="flex items-center bg-surface-container rounded-full p-1 gap-2 shadow-xs">
              <button
                type="button"
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-8 h-8 rounded-full bg-surface-container-lowest text-on-surface flex items-center justify-center font-bold hover:bg-surface transition-colors active:scale-95"
              >
                <span className="material-symbols-outlined text-[16px]">remove</span>
              </button>
              <span className="text-sm font-bold text-on-surface px-1 w-6 text-center">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty(qty + 1)}
                className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold hover:bg-primary-container transition-colors active:scale-95"
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
              </button>
            </div>

            <button
              type="submit"
              className="flex-1 py-3 px-4 rounded-full bg-secondary hover:bg-secondary-container text-on-secondary font-bold text-xs shadow-md flex items-center justify-between active:scale-98 transition-all"
            >
              <span>+ Masukkan Pesanan</span>
              <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
