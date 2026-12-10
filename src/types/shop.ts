export type GroceryCategory =
  | 'All'
  | 'Fruits & Vegetables'
  | 'Dairy & Breakfast'
  | 'Snacks & Munchies'
  | 'Cold Drinks'
  | 'Bakery'
  | 'Personal Care'
  | 'Household Essentials'
  | 'Instant Food';

export type CollectionFilter = 'all' | 'bestsellers' | 'trending' | 'recommended';

export type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'discount-desc';

export type ArtworkKey =
  | 'avocados'
  | 'spinach'
  | 'milk'
  | 'yogurt'
  | 'chips'
  | 'almonds'
  | 'blood-orange'
  | 'cold-brew'
  | 'sourdough'
  | 'croissant'
  | 'hand-wash'
  | 'sunscreen'
  | 'dish-liquid'
  | 'laundry-pods'
  | 'ramen'
  | 'oat-cups';

export interface CategoryMeta {
  id: Exclude<GroceryCategory, 'All'>;
  label: string;
  shortLabel: string;
  image?: string;
  artworkKey: ArtworkKey;
  bgTint: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<GroceryCategory, 'All'>;
  weight: string;
  originalPrice: number;
  price: number;
  deliveryMinutes: number;
  image?: string;
  artworkKey: ArtworkKey;
  description: string;
  storageNote: string;
  isBestseller?: boolean;
  isTrending?: boolean;
  isRecommended?: boolean;
  isBestDeal?: boolean;
  isDailyEssential?: boolean;
  maxStock: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface DeliveryLocation {
  id: string;
  label: string;
  address: string;
  etaMinutes: number;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  savedAddress: string;
  city: string;
  postalCode: string;
  signedIn: boolean;
}

export interface CheckoutFormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  deliveryNotes: string;
}

export interface OrderConfirmation {
  orderId: string;
  createdAt: string;
  etaMinutes: number;
  locationLabel: string;
  customer: CheckoutFormData;
  items: Array<{
    product: Product;
    quantity: number;
  }>;
  subtotal: number;
  deliveryFee: number;
  savings: number;
  total: number;
}
