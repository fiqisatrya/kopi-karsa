export type ScreenType = 'login' | 'beranda' | 'menu' | 'merch' | 'pesanan' | 'saya';

export type OrderMode = 'pickup' | 'delivery';

export interface CartItem {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  qty: number;
  image: string;
  notes?: string;
  options?: {
    sweetness?: string;
    ice?: string;
    milk?: string;
    size?: string;
    hotOrIced?: 'cold' | 'hot';
  };
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: 'signature' | 'espresso' | 'noncoffee' | 'manual' | 'pastry' | 'bottled';
  categoryLabel: string;
  image: string;
  altText: string;
  rating?: number;
  soldCount?: string;
  tag?: string;
  notesTag?: string;
  canCustomize?: boolean;
  hasHotAndCold?: boolean;
  isHotOnly?: boolean;
  isColdOnly?: boolean;
}

export interface MerchItem {
  id: string;
  name: string;
  series: string;
  highlight: string;
  description: string;
  price: number;
  pointsPrice: number;
  category: 'tumbler' | 'apparel' | 'bag' | 'brew';
  image: string;
  altText: string;
  stockText: string;
  capacityOrSize?: string;
  sizes?: string[];
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  distance: string;
  hours: string;
  isOpen: boolean;
}

export interface UserProfile {
  name: string;
  idNumber: string;
  membershipTier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  joinDate: string;
  regularBranch: string;
  points: number;
  avatar: string;
  karsaPayBalance: number;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'brewing' | 'ready' | 'completed' | 'cancelled';
  statusText: string;
  mode: OrderMode;
  branch: string;
  pickupPin: string;
  eta: string;
}
