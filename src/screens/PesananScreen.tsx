import React, { useState } from 'react';
import { Branch, CartItem, OrderMode, OrderRecord, ScreenType, UserProfile } from '../types';

interface PesananScreenProps {
  user: UserProfile;
  cart: CartItem[];
  orders: OrderRecord[];
  selectedBranch: Branch;
  orderMode: OrderMode;
  onUpdateCartQty: (itemId: string, delta: number) => void;
  onRemoveCartItem: (itemId: string) => void;
  onClearCart: () => void;
  onAddNewOrder: (newOrder: OrderRecord) => void;
  onNavigate: (screen: ScreenType) => void;
  onShowToast: (message: string) => void;
}

export const PesananScreen: React.FC<PesananScreenProps> = ({
  user,
  cart,
  orders,
  selectedBranch,
  orderMode,
  onUpdateCartQty,
  onRemoveCartItem,
  onClearCart,
  onAddNewOrder,
  onNavigate,
  onShowToast,
}) => {
  // If cart has items, default to 'cart' tab; if cart is empty and active order exists, default to 'active'
  const hasActiveOrder = orders.some((o) => o.status === 'brewing' || o.status === 'ready');
  const [activeTab, setActiveTab] = useState<'cart' | 'history'>(
    cart.length > 0 ? 'cart' : hasActiveOrder ? 'history' : 'cart'
  );

  const [usePoints, setUsePoints] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'karsapay' | 'qris' | 'bca' | 'debit'>(
    'karsapay'
  );
  const [isProcessing, setIsProcessing] = useState(false);

  // Cart calculations
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const pointsDiscount = usePoints && user.points >= 400 ? 20000 : 0;
  const deliveryFee = orderMode === 'delivery' && subtotal > 0 ? 10000 : 0;
  const packagingFee = subtotal > 0 ? 2000 : 0;
  const total = Math.max(0, subtotal - discountAmount - pointsDiscount + deliveryFee + packagingFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCode.trim()) return;
    const code = promoCode.trim().toUpperCase();
    if (code === 'KARSASENJA' || code === 'HEMATBARU' || code === 'GOLD50') {
      const disc = Math.round(subtotal * 0.25);
      setDiscountAmount(disc);
      onShowToast(`Kode promo ${code} berhasil! Hemat Rp ${disc.toLocaleString('id-ID')}`);
    } else {
      onShowToast('Kode promo tidak valid atau kuota telah habis.');
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    if (paymentMethod === 'karsapay' && user.karsaPayBalance < total) {
      onShowToast(
        `Saldo KarsaPay tidak mencukupi (Rp ${user.karsaPayBalance.toLocaleString('id-ID')}). Silakan pilih metode lain.`
      );
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const newOrderNum = 'KRS-' + Math.floor(100000 + Math.random() * 900000);
      const randomPin = 'K-' + Math.floor(10 + Math.random() * 89);

      const newOrder: OrderRecord = {
        id: 'ord-' + Date.now(),
        orderNumber: newOrderNum,
        date: 'Baru saja, ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
        items: [...cart],
        total,
        status: 'brewing',
        statusText: `Sedang diseduh Barista ${selectedBranch.name.replace('Kopi Karsa - ', '')}`,
        mode: orderMode,
        branch: selectedBranch.name,
        pickupPin: randomPin,
        eta: orderMode === 'pickup' ? '10 - 15 Menit' : '25 - 35 Menit',
      };

      onAddNewOrder(newOrder);
      onClearCart();
      setActiveTab('history');
      onShowToast(`Pesanan #${newOrderNum} berhasil dibuat! Barista sedang menyiapkan.`);
    }, 1200);
  };

  return (
    <div className="flex flex-col w-full pb-28 pt-2">
      {/* Tabs Header */}
      <div className="px-margin pt-1 pb-2">
        <div className="bg-surface-container-high p-1 rounded-full flex items-center justify-between shadow-xs">
          <button
            type="button"
            onClick={() => setActiveTab('cart')}
            className={`flex-1 py-2 px-3 rounded-full text-xs font-bold transition-all ${
              activeTab === 'cart'
                ? 'bg-primary text-on-primary shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Keranjang ({cart.reduce((a, b) => a + b.qty, 0)})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-2 px-3 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'history'
                ? 'bg-primary text-on-primary shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span>Pesanan & Riwayat</span>
            {hasActiveOrder && (
              <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
            )}
          </button>
        </div>
      </div>

      {activeTab === 'cart' ? (
        /* CART & CHECKOUT TAB */
        <div className="px-margin flex flex-col gap-4">
          {cart.length === 0 ? (
            <div className="p-8 my-6 text-center bg-surface-container-lowest rounded-3xl border border-surface-container/60 shadow-xs flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant/60 mb-3">
                <span className="material-symbols-outlined text-[32px]">shopping_bag</span>
              </div>
              <h3 className="text-base font-bold text-on-surface">Keranjangmu masih kosong</h3>
              <p className="text-xs text-on-surface-variant max-w-[240px] mt-1 leading-relaxed">
                Pilih menu kopi nusantara atau merchandise favoritmu untuk memulai pesanan.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="mt-4 px-6 py-2.5 rounded-full bg-primary text-white text-xs font-bold shadow-xs active:scale-95 transition-transform"
              >
                Jelajahi Menu
              </button>
            </div>
          ) : (
            <>
              {/* Order Mode & Outlet Info Card */}
              <div className="bg-surface-container-lowest p-3.5 rounded-2xl shadow-xs border border-surface-container/60 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px]">
                      {orderMode === 'pickup' ? 'storefront' : 'moped'}
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[10px] text-secondary font-bold uppercase tracking-wider">
                      {orderMode === 'pickup' ? 'Ambil Sendiri di Bar' : 'Antar ke Alamat'}
                    </span>
                    <span className="text-xs font-bold text-on-surface truncate">
                      {selectedBranch.name}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('menu')}
                  className="text-xs text-secondary font-bold hover:underline"
                >
                  Ganti
                </button>
              </div>

              {/* Cart Items List */}
              <div className="bg-surface-container-lowest rounded-3xl p-4 shadow-xs border border-surface-container/60 flex flex-col gap-3">
                <div className="flex items-center justify-between pb-2 border-b border-surface-container/60">
                  <span className="text-xs font-bold text-on-surface">Menu Pesanan</span>
                  <button
                    onClick={onClearCart}
                    className="text-[11px] text-error hover:underline font-semibold"
                  >
                    Kosongkan
                  </button>
                </div>

                <div className="flex flex-col gap-3 divide-y divide-surface-container/40">
                  {cart.map((item) => (
                    <div key={item.id} className="pt-2.5 first:pt-0 flex gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover bg-surface-container shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-1">
                            <h4 className="text-xs font-bold text-on-surface truncate">
                              {item.name}
                            </h4>
                            <button
                              type="button"
                              onClick={() => onRemoveCartItem(item.id)}
                              className="text-on-surface-variant hover:text-error transition-colors"
                            >
                              <span className="material-symbols-outlined text-[16px]">delete</span>
                            </button>
                          </div>

                          {/* Options badges */}
                          {item.options && (
                            <div className="flex flex-wrap gap-1 mt-1">
                              {item.options.sweetness && (
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant">
                                  {item.options.sweetness}
                                </span>
                              )}
                              {item.options.ice && (
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant">
                                  {item.options.ice}
                                </span>
                              )}
                              {item.options.milk && item.options.milk !== 'Dairy (Fresh Milk)' && (
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-secondary-fixed/50 text-secondary font-semibold">
                                  {item.options.milk}
                                </span>
                              )}
                              {item.options.size && (
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant font-bold">
                                  Size {item.options.size}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs font-bold text-secondary">
                            Rp {(item.price * item.qty).toLocaleString('id-ID')}
                          </span>

                          <div className="flex items-center bg-surface-container rounded-full p-0.5 gap-1.5">
                            <button
                              type="button"
                              onClick={() => onUpdateCartQty(item.id, -1)}
                              className="w-6 h-6 rounded-full bg-surface-container-lowest text-on-surface flex items-center justify-center font-bold active:scale-95"
                            >
                              <span className="material-symbols-outlined text-[14px]">remove</span>
                            </button>
                            <span className="text-xs font-bold text-on-surface px-1">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateCartQty(item.id, 1)}
                              className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center font-bold active:scale-95"
                            >
                              <span className="material-symbols-outlined text-[14px]">add</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Promo Code & Loyalty Points Voucher */}
              <div className="bg-surface-container-lowest rounded-3xl p-4 shadow-xs border border-surface-container/60 flex flex-col gap-3">
                <span className="text-xs font-bold text-on-surface">Voucher & Diskon</span>

                {/* Promo Code Input */}
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="material-symbols-outlined absolute left-3 top-2.5 text-on-surface-variant text-[18px]">
                      redeem
                    </span>
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Masukkan kode promo (KARSASENJA)"
                      className="w-full pl-9 pr-3 py-2 bg-surface-container-low text-xs rounded-xl outline-none focus:bg-surface-container-highest uppercase placeholder:normal-case font-mono"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-surface-container text-secondary text-xs font-bold hover:bg-surface-container-high transition-colors"
                  >
                    Terapkan
                  </button>
                </form>

                {/* Points Redemption Toggle */}
                <label className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low cursor-pointer border border-surface-container/50">
                  <div className="flex items-center gap-2">
                    <span
                      className="material-symbols-outlined text-secondary text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      stars
                    </span>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-on-surface">Tukar 400 Poin Karsa</span>
                      <span className="text-[10px] text-on-surface-variant">
                        Saldo kamu: {user.points} Pts • Potongan Rp 20.000
                      </span>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={usePoints}
                    onChange={(e) => setUsePoints(e.target.checked)}
                    className="accent-secondary w-4 h-4 rounded cursor-pointer"
                  />
                </label>
              </div>

              {/* Payment Method Selector */}
              <div className="bg-surface-container-lowest rounded-3xl p-4 shadow-xs border border-surface-container/60 flex flex-col gap-2.5">
                <span className="text-xs font-bold text-on-surface">Metode Pembayaran</span>

                <div className="flex flex-col gap-2">
                  {/* KarsaPay */}
                  <label
                    onClick={() => setPaymentMethod('karsapay')}
                    className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                      paymentMethod === 'karsapay'
                        ? 'border-secondary bg-secondary-fixed/20 ring-1 ring-secondary/30'
                        : 'border-surface-container bg-surface-container-lowest hover:bg-surface-container'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-xs">
                        KP
                      </div>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-on-surface">KarsaPay</span>
                          <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-secondary text-white font-bold">
                            Utama
                          </span>
                        </div>
                        <span className="text-[11px] text-on-surface-variant">
                          Saldo: Rp {user.karsaPayBalance.toLocaleString('id-ID')}
                        </span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-secondary text-[20px]">
                      {paymentMethod === 'karsapay' ? 'radio_button_checked' : 'radio_button_unchecked'}
                    </span>
                  </label>

                  {/* QRIS */}
                  <label
                    onClick={() => setPaymentMethod('qris')}
                    className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                      paymentMethod === 'qris'
                        ? 'border-secondary bg-secondary-fixed/20 ring-1 ring-secondary/30'
                        : 'border-surface-container bg-surface-container-lowest hover:bg-surface-container'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center">
                        <span className="material-symbols-outlined text-[18px]">qr_code_2</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-on-surface">
                          QRIS (GoPay, BCA, OVO, ShopeePay)
                        </span>
                        <span className="text-[11px] text-emerald-700 font-semibold">
                          Cashback 30% Non-Stop
                        </span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-secondary text-[20px]">
                      {paymentMethod === 'qris' ? 'radio_button_checked' : 'radio_button_unchecked'}
                    </span>
                  </label>

                  {/* Debit Card */}
                  <label
                    onClick={() => setPaymentMethod('debit')}
                    className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                      paymentMethod === 'debit'
                        ? 'border-secondary bg-secondary-fixed/20 ring-1 ring-secondary/30'
                        : 'border-surface-container bg-surface-container-lowest hover:bg-surface-container'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center">
                        <span className="material-symbols-outlined text-[18px]">credit_card</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-on-surface">
                          Kartu Debit / Kredit Online
                        </span>
                        <span className="text-[11px] text-on-surface-variant">
                          Diskon 50% Bank Partner
                        </span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-secondary text-[20px]">
                      {paymentMethod === 'debit' ? 'radio_button_checked' : 'radio_button_unchecked'}
                    </span>
                  </label>
                </div>
              </div>

              {/* Cost Breakdown */}
              <div className="bg-surface-container-lowest rounded-3xl p-4 shadow-xs border border-surface-container/60 flex flex-col gap-2 text-xs">
                <span className="font-bold text-on-surface pb-1 border-b border-surface-container/50">
                  Rincian Pembayaran
                </span>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Subtotal Menu</span>
                  <span>Rp {subtotal.toLocaleString('id-ID')}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Diskon Promo</span>
                    <span>-Rp {discountAmount.toLocaleString('id-ID')}</span>
                  </div>
                )}
                {pointsDiscount > 0 && (
                  <div className="flex justify-between text-secondary font-semibold">
                    <span>Diskon Butir Poin (400 Pts)</span>
                    <span>-Rp {pointsDiscount.toLocaleString('id-ID')}</span>
                  </div>
                )}
                {packagingFee > 0 && (
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Biaya Kemasan Ramah Lingkungan</span>
                    <span>Rp {packagingFee.toLocaleString('id-ID')}</span>
                  </div>
                )}
                {orderMode === 'delivery' && (
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Biaya Pengantaran</span>
                    <span>Rp {deliveryFee.toLocaleString('id-ID')}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-surface-container flex justify-between font-bold text-sm text-on-surface">
                  <span>Total Pembayaran</span>
                  <span className="text-secondary text-base">
                    Rp {total.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              {/* Checkout Action Button */}
              <button
                type="button"
                disabled={isProcessing}
                onClick={handleCheckout}
                className="w-full py-3.5 px-6 rounded-full bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-white text-xs font-bold shadow-md active:scale-98 transition-all flex items-center justify-between disabled:opacity-60"
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center gap-2 w-full">
                    <span className="material-symbols-outlined animate-spin text-lg">
                      progress_activity
                    </span>
                    <span>Memproses Pesanan Anda...</span>
                  </div>
                ) : (
                  <>
                    <span>Bayar Sekarang ({paymentMethod.toUpperCase()})</span>
                    <span className="text-sm font-extrabold">
                      Rp {total.toLocaleString('id-ID')} →
                    </span>
                  </>
                )}
              </button>
            </>
          )}
        </div>
      ) : (
        /* ACTIVE ORDER TRACKER & RIWAYAT PESANAN TAB */
        <div className="px-margin flex flex-col gap-4">
          {orders.map((ord) => {
            const isBrewing = ord.status === 'brewing';
            return (
              <div
                key={ord.id}
                className="bg-surface-container-lowest rounded-3xl p-4 shadow-xs border border-surface-container/60 flex flex-col gap-3"
              >
                {/* Header Card */}
                <div className="flex items-start justify-between pb-2 border-b border-surface-container/60">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-on-surface">
                        {ord.orderNumber}
                      </span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          isBrewing
                            ? 'bg-secondary-fixed text-on-secondary-fixed animate-pulse'
                            : 'bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        {ord.statusText}
                      </span>
                    </div>
                    <span className="text-[11px] text-on-surface-variant mt-0.5">
                      {ord.branch} • {ord.date}
                    </span>
                  </div>
                  {isBrewing && (
                    <span className="text-xs font-bold text-secondary font-mono">
                      ETA {ord.eta}
                    </span>
                  )}
                </div>

                {/* Pickup PIN & Barcode for Active Order */}
                {isBrewing && (
                  <div className="p-3 bg-primary-container text-white rounded-2xl flex items-center justify-between shadow-xs">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-surface-container-high tracking-wider uppercase font-semibold">
                        PIN Pengambilan di Bar
                      </span>
                      <span className="text-2xl font-bold font-mono tracking-widest text-secondary-fixed">
                        {ord.pickupPin}
                      </span>
                      <span className="text-[10px] text-surface-container-high">
                        Tunjukkan pada barista saat nama dipanggil
                      </span>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-primary text-[28px]">
                        qr_code_2
                      </span>
                    </div>
                  </div>
                )}

                {/* Step Timeline for Active Order */}
                {isBrewing && (
                  <div className="py-1 px-2">
                    <div className="flex items-center justify-between text-[11px] text-on-surface-variant mb-1">
                      <span className="font-bold text-on-surface">1. Diterima</span>
                      <span className="font-bold text-secondary">2. Sedang Diseduh</span>
                      <span className="text-on-surface-variant/50">3. Siap Diambil</span>
                    </div>
                    <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                      <div className="bg-secondary h-full w-[65%] rounded-full animate-pulse" />
                    </div>
                  </div>
                )}

                {/* Items in order */}
                <div className="flex flex-col gap-2 pt-1">
                  {ord.items.map((it, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-bold text-secondary">{it.qty}x</span>
                        <span className="text-on-surface truncate">{it.name}</span>
                      </div>
                      <span className="text-on-surface font-medium shrink-0">
                        Rp {(it.price * it.qty).toLocaleString('id-ID')}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bottom Footer Actions */}
                <div className="pt-3 border-t border-surface-container/60 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-on-surface-variant">Total Pesanan</span>
                    <span className="text-xs font-bold text-on-surface">
                      Rp {ord.total.toLocaleString('id-ID')}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onShowToast(`Nota digital dikirim ke email ${user.idNumber}@kopikarsa.id`)
                      }
                      className="px-3 py-1.5 rounded-full bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high transition-colors"
                    >
                      Nota
                    </button>
                    {!isBrewing && (
                      <button
                        type="button"
                        onClick={() => {
                          ord.items.forEach((it) => onUpdateCartQty(it.id, it.qty));
                          setActiveTab('cart');
                          onShowToast('Item berhasil dimasukkan kembali ke keranjang!');
                        }}
                        className="px-3 py-1.5 rounded-full bg-primary text-white text-xs font-bold flex items-center gap-1 active:scale-95 transition-transform"
                      >
                        <span className="material-symbols-outlined text-[14px]">replay</span>
                        Pesan Lagi
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
