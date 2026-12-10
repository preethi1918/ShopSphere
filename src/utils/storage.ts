import { DELIVERY_LOCATIONS, PRODUCTS } from '../data/products';
import {
  CartItem,
  DeliveryLocation,
  OrderConfirmation,
  UserProfile,
} from '../types/shop';

const CART_STORAGE_KEY = 'quickkart_cart_v1';
const LEGACY_CART_KEY = 'shopsphere_cart_v1';
const LOCATION_STORAGE_KEY = 'quickkart_location_v1';
const PROFILE_STORAGE_KEY = 'quickkart_profile_v1';
const ORDERS_STORAGE_KEY = 'quickkart_orders_v1';

export const FREE_DELIVERY_THRESHOLD = 25;
export const STANDARD_DELIVERY_FEE = 2.99;

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Preethi R',
  email: 'preethi@example.com',
  phone: '+1 555 234 5678',
  savedAddress: '100 Feet Road, Indiranagar',
  city: 'Bengaluru',
  postalCode: '560038',
  signedIn: false,
};

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function getDiscountPercent(originalPrice: number, price: number): number {
  if (originalPrice <= price || originalPrice <= 0) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function loadCartFromStorage(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw =
      window.localStorage.getItem(CART_STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const validMap = new Map(PRODUCTS.map((p) => [p.id, p]));
    const sanitized: CartItem[] = [];

    for (const entry of parsed) {
      if (
        entry &&
        typeof entry === 'object' &&
        typeof entry.productId === 'string' &&
        validMap.has(entry.productId) &&
        typeof entry.quantity === 'number' &&
        Number.isFinite(entry.quantity)
      ) {
        const product = validMap.get(entry.productId)!;
        const clampedQty = Math.max(1, Math.min(product.maxStock, Math.floor(entry.quantity)));
        sanitized.push({ productId: entry.productId, quantity: clampedQty });
      }
    }
    return sanitized;
  } catch {
    return [];
  }
}

export function saveCartToStorage(items: CartItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadLocationFromStorage(): DeliveryLocation {
  if (typeof window === 'undefined') return DELIVERY_LOCATIONS[0];
  try {
    const raw = window.localStorage.getItem(LOCATION_STORAGE_KEY);
    if (!raw) return DELIVERY_LOCATIONS[0];
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.id === 'string' &&
      typeof parsed.label === 'string' &&
      typeof parsed.address === 'string' &&
      typeof parsed.etaMinutes === 'number'
    ) {
      return parsed;
    }
    return DELIVERY_LOCATIONS[0];
  } catch {
    return DELIVERY_LOCATIONS[0];
  }
}

export function saveLocationToStorage(location: DeliveryLocation): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(location));
  } catch {
    // Ignore storage errors
  }
}

export function loadProfileFromStorage(): UserProfile {
  if (typeof window === 'undefined') return DEFAULT_PROFILE;
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return {
        name: typeof parsed.name === 'string' ? parsed.name : DEFAULT_PROFILE.name,
        email: typeof parsed.email === 'string' ? parsed.email : DEFAULT_PROFILE.email,
        phone: typeof parsed.phone === 'string' ? parsed.phone : DEFAULT_PROFILE.phone,
        savedAddress:
          typeof parsed.savedAddress === 'string'
            ? parsed.savedAddress
            : DEFAULT_PROFILE.savedAddress,
        city: typeof parsed.city === 'string' ? parsed.city : DEFAULT_PROFILE.city,
        postalCode:
          typeof parsed.postalCode === 'string'
            ? parsed.postalCode
            : DEFAULT_PROFILE.postalCode,
        signedIn: Boolean(parsed.signedIn),
      };
    }
    return DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfileToStorage(profile: UserProfile): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage errors
  }
}

export function loadOrdersFromStorage(): OrderConfirmation[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOrderToStorage(order: OrderConfirmation): OrderConfirmation[] {
  const existing = loadOrdersFromStorage();
  const next = [order, ...existing].slice(0, 10);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }
  return next;
}

export function generateOrderId(): string {
  const year = new Date().getFullYear();
  const num = Math.floor(10000 + Math.random() * 90000);
  return `QK-${year}-${num}`;
}
