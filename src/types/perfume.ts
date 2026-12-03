export type GenderCategory = 'Men' | 'Women' | 'Unisex';

export type CollectionTag = 'Niche Perfumes' | 'Best Sellers' | 'New Arrivals';

export type FragranceFamily =
  | 'Fresh'
  | 'Sweet'
  | 'Woody'
  | 'Floral'
  | 'Oud'
  | 'Spicy'
  | 'Citrus'
  | 'Oriental';

export type BottleSize = '30ml' | '50ml' | '100ml';

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Preparing'
  | 'Shipped'
  | 'Delivered';

export type RouteView =
  | 'home'
  | 'shop'
  | 'product'
  | 'finder'
  | 'wishlist'
  | 'checkout'
  | 'account'
  | 'about';

export interface SizeOption {
  size: BottleSize;
  priceIQD: number;
  oldPriceIQD?: number;
  inStock: boolean;
}

export interface OlfactoryNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface FragranceSpecs {
  longevity: string;
  sillage: string;
  family: FragranceFamily;
  gender: GenderCategory;
  season: string;
  bestTime: string;
}

export interface ProductGalleryImage {
  url: string;
  alt: string;
  caption: string;
  toneClass?: string;
}

export interface Perfume {
  id: string;
  slug: string;
  brand: string;
  name: string;
  category: GenderCategory;
  collections: CollectionTag[];
  shortDescription: string;
  description: string;
  rating: number;
  reviewCount: number;
  priceIQD: number;
  oldPriceIQD?: number;
  discountPercent?: number;
  sizes: SizeOption[];
  notes: OlfactoryNotes;
  specs: FragranceSpecs;
  image: string;
  gallery: ProductGalleryImage[];
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isNiche?: boolean;
}

export interface CartItem {
  productId: string;
  size: BottleSize;
  quantity: number;
}

export interface DeliveryCity {
  name: string;
  region: 'Kurdistan Region' | 'Iraq-Wide';
  feeIQD: number;
  freeThresholdIQD: number;
  estimatedTime: string;
  hubNote: string;
  mapX: number;
  mapY: number;
}

export interface SavedAddress {
  id: string;
  label: string;
  city: string;
  area: string;
  street: string;
  building: string;
  instructions: string;
  isDefault: boolean;
}

export interface SavedPaymentMethod {
  id: string;
  type: 'Card' | 'Cash on Delivery';
  label: string;
  last4?: string;
  expiry?: string;
  isDefault: boolean;
}

export interface CustomerProfile {
  fullName: string;
  phone: string;
  email: string;
  preferredCity: string;
  newsletterOptIn: boolean;
  smsUpdates: boolean;
  isSignedIn: boolean;
}

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  brand: string;
  size: BottleSize;
  quantity: number;
  unitPriceIQD: number;
  image: string;
}

export interface Order {
  orderNumber: string;
  createdAt: string;
  items: OrderItemSnapshot[];
  customer: {
    fullName: string;
    phone: string;
    email: string;
  };
  address: {
    city: string;
    area: string;
    street: string;
    building: string;
    instructions: string;
  };
  paymentMethod: 'cod' | 'card';
  subtotalIQD: number;
  deliveryFeeIQD: number;
  totalIQD: number;
  status: OrderStatus;
}

export interface CustomerReview {
  id: string;
  customerName: string;
  city: string;
  perfumeName: string;
  rating: number;
  comment: string;
  verifiedPurchase: boolean;
  date: string;
}

export interface ShopFilterState {
  search: string;
  gender: 'All' | GenderCategory;
  collection: 'All' | CollectionTag;
  family: 'All' | FragranceFamily;
  brand: string;
  size: 'All' | BottleSize;
  minRating: number;
  maxPriceIQD: number;
  dealsOnly: boolean;
  sortBy: 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';
}
