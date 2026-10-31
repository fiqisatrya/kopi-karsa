import { useState } from 'react';
import { Branch, CartItem, MenuItem, MerchItem, OrderMode, OrderRecord, ScreenType, UserProfile } from './types';
import { BRANCHES, INITIAL_ORDERS, INITIAL_USER, MENU_ITEMS } from './data/mockData';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { BranchModal } from './components/BranchModal';
import { QrModal } from './components/QrModal';
import { NotificationModal } from './components/NotificationModal';
import { ItemCustomizerModal } from './components/ItemCustomizerModal';
import { Toast } from './components/Toast';

import { LoginScreen } from './screens/LoginScreen';
import { BerandaScreen } from './screens/BerandaScreen';
import { MenuScreen } from './screens/MenuScreen';
import { MerchScreen } from './screens/MerchScreen';
import { PesananScreen } from './screens/PesananScreen';
import { SayaScreen } from './screens/SayaScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('login');
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [selectedBranch, setSelectedBranch] = useState<Branch>(BRANCHES[0]);
  const [orderMode, setOrderMode] = useState<OrderMode>('pickup');

  // Initial cart matching prototype state (2 items: Karsa Aren Latte + Pistachio Cloud Foam)
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'karsa-aren-latte',
      name: 'Karsa Aren Latte',
      category: 'signature',
      price: 24000,
      originalPrice: 28000,
      qty: 1,
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuClTELYLnS8YCz2DUM8v41SHDey3zomcAgpDCLj5XEFZkujDn95Tqcu8kzHbJIOub0xzFgpviSPFQvrUUc0Yb2kMBGDXQa5wFybIrQITMogyJVqp2E9ZnC1zWOya_AansQjmwF2dhCNQx3yfjMcPUBS0yEDc7JUhofzCbPem1kOX7Li536UKd8JQqNay7qpBSleFoM8V8x7LSYjItDWzdP3Y4QaO9z6Pao0SfZ4vSI4taOtUpVXJFM',
      options: {
        sweetness: 'Less Sugar (70%)',
        ice: 'Normal Ice',
        milk: 'Dairy (Fresh Milk)',
        hotOrIced: 'cold',
      },
    },
    {
      id: 'pistachio-cloud-foam',
      name: 'Pistachio Cloud Foam',
      category: 'signature',
      price: 34000,
      qty: 1,
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuALHEB_sV0STc_Raxw2J9lksYO-ARFQfdDsdohiDQ8ZM8Xz4Zwx0ZobL6R0XO2hYdKDz1FMQZzCMPWbYK20Aw5BBrXDlpkTEPsENPdjzrLZe0znhDUbMA3s_VVaVCRZP5DQZmC0xIrJvFf-kFeOzotfUtSyAJztl6kL0Mgts1v-bQXtRMsbmHQzFjZrTxzODlJqBkk5wlHRrlXKwuMHjbT2woG5PRtPiDesfRle2GCbGdrZp4V6KJ8',
      options: {
        sweetness: 'Normal Sugar (100%)',
        ice: 'Normal Ice',
        hotOrIced: 'cold',
      },
    },
  ]);

  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);

  // Modals state
  const [customizerItem, setCustomizerItem] = useState<MenuItem | null>(null);
  const [isBranchModalOpen, setIsBranchModalOpen] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  // Login handler
  const handleLoginSuccess = (name?: string) => {
    if (name) {
      setUser((prev) => ({ ...prev, name }));
    }
    setCurrentScreen('beranda');
  };

  // Logout handler
  const handleLogout = () => {
    setCurrentScreen('login');
    showToast('Anda telah keluar dari akun.');
  };

  // Cart operations
  const handleAddToCart = (
    item: MenuItem,
    qty: number,
    options?: {
      sweetness?: string;
      ice?: string;
      milk?: string;
      hotOrIced?: 'cold' | 'hot';
      notes?: string;
    }
  ) => {
    const milkAddon =
      options?.milk?.includes('Oatside')
        ? 6000
        : options?.milk?.includes('Almond')
        ? 8000
        : 0;
    const finalPrice = item.price + milkAddon;

    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, qty: c.qty + qty, options: options || c.options } : c
        );
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          category: item.category,
          price: finalPrice,
          originalPrice: item.originalPrice,
          qty,
          image: item.image,
          options,
        },
      ];
    });

    showToast(`+${qty} ${item.name} berhasil ditambahkan!`);
  };

  const handleQuickAddToCart = (item: MenuItem) => {
    handleAddToCart(item, 1, {
      sweetness: 'Less Sugar (70%)',
      ice: 'Normal Ice',
      hotOrIced: 'cold',
      milk: 'Dairy (Fresh Milk)',
    });
  };

  const handleAddMerchToCart = (merch: MerchItem, size?: string) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === merch.id);
      if (existing) {
        return prev.map((c) => (c.id === merch.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [
        ...prev,
        {
          id: merch.id,
          name: merch.name,
          category: merch.category,
          price: merch.price,
          qty: 1,
          image: merch.image,
          options: size ? { size } : undefined,
        },
      ];
    });
    showToast(`+1 ${merch.name} masuk keranjang!`);
  };

  const handleDirectCheckoutMerch = (merch: MerchItem, size?: string) => {
    handleAddMerchToCart(merch, size);
    setCurrentScreen('pesanan');
  };

  const handleUpdateCartQty = (itemId: string, delta: number) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === itemId);
      if (!existing) {
        if (delta > 0) {
          const menuItem = MENU_ITEMS.find((m) => m.id === itemId);
          if (menuItem) {
            return [
              ...prev,
              {
                id: menuItem.id,
                name: menuItem.name,
                category: menuItem.category,
                price: menuItem.price,
                originalPrice: menuItem.originalPrice,
                qty: 1,
                image: menuItem.image,
              },
            ];
          }
        }
        return prev;
      }
      const newQty = existing.qty + delta;
      if (newQty <= 0) {
        return prev.filter((c) => c.id !== itemId);
      }
      return prev.map((c) => (c.id === itemId ? { ...c, qty: newQty } : c));
    });
  };

  const handleRemoveCartItem = (itemId: string) => {
    setCart((prev) => prev.filter((c) => c.id !== itemId));
    showToast('Item dihapus dari keranjang.');
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleAddNewOrder = (newOrder: OrderRecord) => {
    setOrders((prev) => [newOrder, ...prev]);
    // update balance if KarsaPay was used
    setUser((prev) => ({
      ...prev,
      karsaPayBalance: Math.max(0, prev.karsaPayBalance - newOrder.total),
      points: prev.points + Math.floor(newOrder.total / 1000), // earned points
    }));
  };

  const handleQuickReorder = () => {
    const karsaAren = MENU_ITEMS.find((i) => i.id === 'karsa-aren-latte');
    if (karsaAren) {
      handleAddToCart(karsaAren, 1, {
        sweetness: 'Less Sugar (70%)',
        ice: 'Normal Ice',
        milk: 'Fresh Milk',
      });
      setCurrentScreen('pesanan');
    }
  };

  const cartTotalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const hasActiveOrder = orders.some((o) => o.status === 'brewing' || o.status === 'ready');

  return (
    <div className="min-h-screen bg-[#ece7df] text-on-surface flex justify-center selection:bg-secondary-container selection:text-white">
      {/* Mobile/Tablet Application Shell */}
      <div className="w-full max-w-md bg-[#fdf9f3] min-h-screen flex flex-col relative shadow-2xl overflow-x-hidden">
        {/* Navigation Flow Screen Switcher for Prototype Quick Inspection */}
        <div className="bg-[#110604] text-[#f7ddd5] text-[10px] px-3 py-1 flex items-center justify-between z-50 shrink-0 border-b border-white/10">
          <div className="flex items-center gap-1.5 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary-container" />
            <span className="font-bold uppercase tracking-wider text-white">KOPI KARSA</span>
            <span className="text-white/40">/</span>
            <span className="text-secondary-fixed capitalize font-semibold">{currentScreen}</span>
          </div>
          <div className="flex items-center gap-1">
            {(['login', 'beranda', 'menu', 'merch', 'pesanan', 'saya'] as ScreenType[]).map(
              (scr) => (
                <button
                  key={scr}
                  onClick={() => setCurrentScreen(scr)}
                  className={`px-1.5 py-0.5 rounded text-[9px] font-semibold transition-all ${
                    currentScreen === scr
                      ? 'bg-secondary text-white font-bold'
                      : 'text-white/60 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {scr === 'login' ? 'Masuk' : scr.charAt(0).toUpperCase() + scr.slice(1)}
                </button>
              )
            )}
          </div>
        </div>

        {/* Global Persistent Header (Shown on all screens except login) */}
        {currentScreen !== 'login' && (
          <Header
            currentScreen={currentScreen}
            selectedBranch={selectedBranch}
            user={user}
            unreadCount={3}
            onSelectBranchClick={() => setIsBranchModalOpen(true)}
            onNotificationClick={() => setIsNotificationModalOpen(true)}
            onProfileClick={() => setCurrentScreen('saya')}
            onLogoClick={() => setCurrentScreen('beranda')}
          />
        )}

        {/* Main Content Viewport */}
        <main className={`flex-1 flex flex-col ${currentScreen !== 'login' ? 'pt-20' : ''}`}>
          {currentScreen === 'login' && (
            <LoginScreen
              onLoginSuccess={handleLoginSuccess}
              onShowToast={showToast}
            />
          )}

          {currentScreen === 'beranda' && (
            <BerandaScreen
              user={user}
              cart={cart}
              onNavigate={setCurrentScreen}
              onOpenCustomizer={(item) => setCustomizerItem(item)}
              onQuickAddToCart={handleQuickAddToCart}
              onShowToast={showToast}
            />
          )}

          {currentScreen === 'menu' && (
            <MenuScreen
              selectedBranch={selectedBranch}
              cart={cart}
              orderMode={orderMode}
              onSetOrderMode={setOrderMode}
              onOpenBranchModal={() => setIsBranchModalOpen(true)}
              onOpenCustomizer={(item) => setCustomizerItem(item)}
              onUpdateCartQty={handleUpdateCartQty}
              onNavigate={setCurrentScreen}
              onShowToast={showToast}
            />
          )}

          {currentScreen === 'merch' && (
            <MerchScreen
              user={user}
              onAddToCart={handleAddMerchToCart}
              onDirectCheckout={handleDirectCheckoutMerch}
              onNavigate={setCurrentScreen}
              onShowToast={showToast}
            />
          )}

          {currentScreen === 'pesanan' && (
            <PesananScreen
              user={user}
              cart={cart}
              orders={orders}
              selectedBranch={selectedBranch}
              orderMode={orderMode}
              onUpdateCartQty={handleUpdateCartQty}
              onRemoveCartItem={handleRemoveCartItem}
              onClearCart={handleClearCart}
              onAddNewOrder={handleAddNewOrder}
              onNavigate={setCurrentScreen}
              onShowToast={showToast}
            />
          )}

          {currentScreen === 'saya' && (
            <SayaScreen
              user={user}
              onOpenQrModal={() => setIsQrModalOpen(true)}
              onOpenNotifications={() => setIsNotificationModalOpen(true)}
              onNavigate={setCurrentScreen}
              onLogout={handleLogout}
              onShowToast={showToast}
              onQuickReorder={handleQuickReorder}
            />
          )}
        </main>

        {/* Global Bottom Navigation (Shown on main app screens) */}
        {currentScreen !== 'login' && (
          <BottomNav
            currentScreen={currentScreen}
            onNavigate={setCurrentScreen}
            cartCount={cartTotalItems}
            hasActiveOrder={hasActiveOrder}
          />
        )}

        {/* Outlets / Branch Selection Bottom Sheet */}
        <BranchModal
          isOpen={isBranchModalOpen}
          selectedBranchId={selectedBranch.id}
          onSelect={(b) => {
            setSelectedBranch(b);
            showToast(`Cabang diubah ke ${b.name}`);
          }}
          onClose={() => setIsBranchModalOpen(false)}
        />

        {/* Member QR Code Modal */}
        <QrModal
          isOpen={isQrModalOpen}
          user={user}
          onClose={() => setIsQrModalOpen(false)}
        />

        {/* Notification Modal */}
        <NotificationModal
          isOpen={isNotificationModalOpen}
          onClose={() => setIsNotificationModalOpen(false)}
        />

        {/* Product Customization Modal */}
        <ItemCustomizerModal
          item={customizerItem}
          isOpen={!!customizerItem}
          onClose={() => setCustomizerItem(null)}
          onAddToCart={handleAddToCart}
        />

        {/* Toast Notification */}
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      </div>
    </div>
  );
}
