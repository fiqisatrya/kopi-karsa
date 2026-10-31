import React from 'react';
import { ScreenType } from '../types';

interface BottomNavProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  cartCount?: number;
  hasActiveOrder?: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentScreen,
  onNavigate,
  cartCount = 0,
  hasActiveOrder = false,
}) => {
  const tabs = [
    { id: 'beranda' as ScreenType, label: 'Beranda', icon: 'home' },
    { id: 'menu' as ScreenType, label: 'Menu', icon: 'local_cafe' },
    { id: 'merch' as ScreenType, label: 'Merch', icon: 'shopping_bag' },
    {
      id: 'pesanan' as ScreenType,
      label: 'Pesanan',
      icon: 'receipt_long',
      badge: cartCount > 0 ? cartCount : hasActiveOrder ? '•' : undefined,
    },
    { id: 'saya' as ScreenType, label: 'Saya', icon: 'workspace_premium' },
  ];

  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 pb-safe bg-[#fdf9f3]/95 backdrop-blur-xl shadow-[0_-8px_30px_rgba(43,29,24,0.06)] border-t border-surface-container/60">
      <div className="max-w-md mx-auto flex justify-around items-center h-16 px-space-xs">
        {tabs.map((tab) => {
          const isActive = currentScreen === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 min-w-[58px] h-12 transition-all relative ${
                isActive
                  ? 'text-secondary font-bold scale-105'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <div className="relative flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-[22px]"
                  style={
                    isActive
                      ? { fontVariationSettings: "'FILL' 1" }
                      : undefined
                  }
                >
                  {tab.icon}
                </span>

                {tab.badge !== undefined && (
                  <span
                    className={`absolute -top-1 -right-2.5 flex items-center justify-center rounded-full bg-secondary text-on-secondary font-bold shadow-xs ${
                      typeof tab.badge === 'number'
                        ? 'h-4 w-4 text-[9px]'
                        : 'h-2.5 w-2.5'
                    }`}
                  >
                    {typeof tab.badge === 'number' ? tab.badge : ''}
                  </span>
                )}
              </div>
              <span className="text-[10px] tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
