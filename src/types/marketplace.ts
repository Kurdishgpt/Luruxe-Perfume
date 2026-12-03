export type Lang = 'en' | 'ar' | 'ku';
export type UserRole = 'buyer' | 'seller' | 'admin';
export type ShopStatus = 'pending' | 'approved' | 'banned';
export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface SavedAddress {
  id: string;
  label: string;
  province: string;
  city: string;
  area: string;
  address: string;
  lat: number;
  lng: number;
  isDefault: boolean;
}

export interface UserPreferences {
  orderUpdates?: boolean;
  promoOffers?: boolean;
  quickCodCheckout?: boolean;
}

export interface UserDTO {
  id: number;
  uid: string;
  email: string;
  phone: string | null;
  phoneVerified: boolean;
  emailVerified?: boolean;
  hasPassword?: boolean;
  name: string;
  avatarUrl?: string;
  role: UserRole;
  city: string;
  deliveryAddress?: string;
  deliveryNotes?: string;
  savedAddresses?: SavedAddress[];
  preferences?: UserPreferences;
  followedShopIds?: number[];
  favoriteProductIds?: number[];
  preferredLang: Lang;
  isBanned: boolean;
  createdAt: string;
}

export interface DeliveryProfile {
  fullName: string;
  phone: string;
  phoneVerified: boolean;
  city: string;
  area: string;
  streetAddress: string;
  landmark: string;
  deliveryNotes: string;
}

export interface CategoryDTO {
  id: number;
  slug: string;
  nameEn: string;
  nameAr: string;
  nameKu: string;
  iconName: string;
  sortOrder: number;
  isActive: boolean;
}

export interface ProductVariants {
  sizes?: string[];
  colors?: string[];
}

export interface ShopDTO {
  id: number;
  ownerId: number;
  slug: string;
  name: string;
  description: string;
  logoUrl: string;
  coverUrl: string;
  phone: string;
  whatsapp: string;
  city: string;
  workingHours?: string;
  isVerified?: boolean;
  viewCount?: number;
  status: ShopStatus;
  commissionRate: string;
  avgRating: string;
  reviewCount: number;
  productCount?: number;
  createdAt: string;
}

export interface ProductDTO {
  id: number;
  shopId: number;
  categoryId: number;
  titleEn: string;
  titleAr: string;
  titleKu: string;
  description: string;
  priceIqd: number;
  discountPriceIqd?: number | null;
  variants?: ProductVariants;
  viewCount?: number;
  stock: number;
  images: string[];
  isActive: boolean;
  createdAt: string;
  shop?: {
    id: number;
    slug: string;
    name: string;
    city: string;
    avgRating: string;
    status: ShopStatus;
    isVerified?: boolean;
    workingHours?: string;
  };
  category?: {
    id: number;
    slug: string;
    nameEn: string;
    nameAr: string;
    nameKu: string;
  };
}

export interface OrderItemDTO {
  id: number;
  orderId: number;
  productId: number | null;
  titleSnapshot: string;
  unitPriceIqd: number;
  quantity: number;
  variantLabel?: string;
  imageSnapshot: string;
}

export interface OrderDTO {
  id: number;
  orderCode: string;
  buyerId: number;
  shopId: number;
  status: OrderStatus;
  paymentMethod: string;
  totalIqd: number;
  discountIqd?: number;
  couponCode?: string;
  commissionIqd: number;
  buyerName: string;
  buyerPhone: string;
  deliveryCity: string;
  deliveryAddress: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
  shopName?: string;
  shopSlug?: string;
  shopPhone?: string;
  items: OrderItemDTO[];
}

export interface ReviewDTO {
  id: number;
  shopId: number;
  buyerId: number;
  orderId: number | null;
  rating: number;
  comment: string;
  buyerName: string;
  createdAt: string;
}

export interface NotificationDTO {
  id: number;
  userId: number;
  type: string;
  title: string;
  body: string;
  metadata: Record<string, unknown>;
  isRead: boolean;
  createdAt: string;
}

export interface CartItem {
  product: ProductDTO;
  quantity: number;
  variantLabel?: string;
}

export interface SellerTopProductDTO {
  productId: number;
  title: string;
  unitsSold: number;
  revenueIqd: number;
  stock: number;
  image: string;
}

export interface SellerStatsDTO {
  totalRevenueIqd: number;
  netEarningsIqd: number;
  salesTodayIqd: number;
  salesWeekIqd: number;
  salesMonthIqd: number;
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
  productCount: number;
  lowStockCount: number;
  shopViews: number;
  avgRating: string;
  reviewCount: number;
  topProducts: SellerTopProductDTO[];
}

export type ReportTargetType = 'product' | 'shop' | 'user';
export type ReportStatus = 'open' | 'resolved' | 'dismissed';

export interface ReportDTO {
  id: number;
  reporterId: number | null;
  reporterName?: string;
  targetType: ReportTargetType;
  targetId: number;
  targetLabel?: string;
  reason: string;
  details: string;
  status: ReportStatus;
  createdAt: string;
}

export interface ChatThreadDTO {
  shopId: number;
  shopName: string;
  shopSlug: string;
  shopLogoUrl: string;
  buyerId: number;
  buyerName: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
}

export interface ChatMessageDTO {
  id: number;
  shopId: number;
  buyerId: number;
  senderId: number;
  senderName?: string;
  productId: number | null;
  productTitle?: string;
  productImage?: string;
  productPriceIqd?: number;
  body: string;
  isRead: boolean;
  createdAt: string;
}

export interface CouponDTO {
  id: number;
  code: string;
  shopId: number | null;
  discountPercent: number;
  minOrderIqd: number;
  isActive: boolean;
  expiresAt: string | null;
  createdAt: string;
}

export interface AdminOverviewDTO {
  totalUsers: number;
  totalShops: number;
  pendingShops: number;
  totalProducts: number;
  totalOrders: number;
  openReports: number;
  grossVolumeIqd: number;
  commissionRevenueIqd: number;
}

export interface AdDTO {
  id: number;
  titleEn: string;
  titleAr: string;
  titleKu: string;
  ctaEn: string;
  ctaAr: string;
  ctaKu: string;
  imageUrl: string;
  shopSlug: string;
  targetUrl: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
}

