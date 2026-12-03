import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  IRAQ_DELIVERY_CITIES,
  PERFUMES,
} from '../data/perfumes';
import {
  BottleSize,
  CartItem,
  CustomerProfile,
  Order,
  OrderStatus,
  Perfume,
  RouteView,
  SavedAddress,
  SavedPaymentMethod,
  ShopFilterState,
} from '../types/perfume';

const STORAGE_KEYS = {
  cart: 'luruxe_cart_v1',
  wishlist: 'luruxe_wishlist_v1',
  orders: 'luruxe_orders_v1',
  profile: 'luruxe_profile_v1',
  addresses: 'luruxe_addresses_v1',
  payments: 'luruxe_payments_v1',
  city: 'luruxe_selected_city_v1',
};

const DEFAULT_FILTERS: ShopFilterState = {
  search: '',
  gender: 'All',
  collection: 'All',
  family: 'All',
  brand: 'All',
  size: 'All',
  minRating: 0,
  maxPriceIQD: 120000,
  dealsOnly: false,
  sortBy: 'featured',
};

const DEFAULT_PROFILE: CustomerProfile = {
  fullName: 'Alan Soran',
  phone: '+964 750 412 8890',
  email: 'alan.soran@luruxeperfume.iq',
  preferredCity: 'Erbil',
  newsletterOptIn: true,
  smsUpdates: true,
  isSignedIn: true,
};

const DEFAULT_ADDRESSES: SavedAddress[] = [
  {
    id: 'addr-erbil',
    label: 'Home Residence',
    city: 'Erbil',
    area: 'Empire World, Villa Quarter',
    street: 'Gulan Boulevard 4',
    building: 'Villa 18B',
    instructions: 'Call 15 minutes before arrival at the main gate.',
    isDefault: true,
  },
  {
    id: 'addr-suli',
    label: 'Office Suite',
    city: 'Sulaymaniyah',
    area: 'Salim Street',
    street: 'Bazzar Commercial Lane',
    building: 'Tower 2, Floor 5',
    instructions: 'Deliver to reception desk between 10:00 and 17:00.',
    isDefault: false,
  },
];

const DEFAULT_PAYMENTS: SavedPaymentMethod[] = [
  {
    id: 'pay-cod',
    type: 'Cash on Delivery',
    label: 'Cash on Delivery (IQD)',
    isDefault: true,
  },
  {
    id: 'pay-card',
    type: 'Card',
    label: 'Visa Platinum',
    last4: '4829',
    expiry: '09/28',
    isDefault: false,
  },
];

const INITIAL_ORDERS: Order[] = [
  {
    orderNumber: 'LRX-2048',
    createdAt: 'November 24, 2026',
    items: [
      {
        productId: 'luruxe-oud-royale',
        name: 'Luruxe Oud Royale',
        brand: 'Luruxe Oud House',
        size: '50ml',
        quantity: 1,
        unitPriceIQD: 65000,
        image: PERFUMES[2].image,
      },
      {
        productId: 'luruxe-noir',
        name: 'Luruxe Noir',
        brand: 'Luruxe Privé',
        size: '50ml',
        quantity: 1,
        unitPriceIQD: 45000,
        image: PERFUMES[0].image,
      },
    ],
    customer: {
      fullName: 'Alan Soran',
      phone: '+964 750 412 8890',
      email: 'alan.soran@luruxeperfume.iq',
    },
    address: {
      city: 'Erbil',
      area: 'Empire World, Villa Quarter',
      street: 'Gulan Boulevard 4',
      building: 'Villa 18B',
      instructions: 'Call upon arrival.',
    },
    paymentMethod: 'cod',
    subtotalIQD: 110000,
    deliveryFeeIQD: 0,
    totalIQD: 110000,
    status: 'Shipped',
  },
  {
    orderNumber: 'LRX-1984',
    createdAt: 'October 18, 2026',
    items: [
      {
        productId: 'luruxe-rose-elegance',
        name: 'Luruxe Rose Élégance',
        brand: 'Luruxe Atelier',
        size: '50ml',
        quantity: 1,
        unitPriceIQD: 50000,
        image: PERFUMES[1].image,
      },
    ],
    customer: {
      fullName: 'Alan Soran',
      phone: '+964 750 412 8890',
      email: 'alan.soran@luruxeperfume.iq',
    },
    address: {
      city: 'Erbil',
      area: 'Empire World, Villa Quarter',
      street: 'Gulan Boulevard 4',
      building: 'Villa 18B',
      instructions: 'Gift wrap requested.',
    },
    paymentMethod: 'card',
    subtotalIQD: 50000,
    deliveryFeeIQD: 3000,
    totalIQD: 53000,
    status: 'Delivered',
  },
];

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function parseHashRoute(): { view: RouteView; slug?: string } {
  if (typeof window === 'undefined') return { view: 'home' };
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { view: 'home' };
  const [segment, param] = raw.split('/');
  const validViews: RouteView[] = [
    'home',
    'shop',
    'product',
    'finder',
    'wishlist',
    'checkout',
    'account',
    'about',
  ];
  if (validViews.includes(segment as RouteView)) {
    if (segment === 'product' && param) {
      const exists = PERFUMES.some((p) => p.slug === param);
      return { view: 'product', slug: exists ? param : PERFUMES[0].slug };
    }
    return { view: segment as RouteView };
  }
  return { view: 'home' };
}

export function resolveSizePrice(perfume: Perfume, size: BottleSize) {
  const match = perfume.sizes.find((s) => s.size === size);
  return {
    priceIQD: match?.priceIQD ?? perfume.priceIQD,
    oldPriceIQD: match?.oldPriceIQD ?? perfume.oldPriceIQD,
  };
}

interface StoreContextValue {
  perfumes: Perfume[];
  route: RouteView;
  selectedProductSlug: string;
  filters: ShopFilterState;
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  profile: CustomerProfile;
  addresses: SavedAddress[];
  payments: SavedPaymentMethod[];
  selectedCity: string;
  cartOpen: boolean;
  cartPulseTick: number;
  searchOpen: boolean;
  quickViewProduct: Perfume | null;
  toastMessage: string | null;
  cartCount: number;
  subtotalIQD: number;
  deliveryFeeIQD: number;
  totalIQD: number;
  navigate: (view: RouteView, options?: { productSlug?: string; sectionId?: string }) => void;
  openShopWithFilter: (partial: Partial<ShopFilterState>) => void;
  updateFilters: (partial: Partial<ShopFilterState>) => void;
  resetFilters: () => void;
  addToCart: (productId: string, size?: BottleSize, quantity?: number, openDrawer?: boolean) => void;
  updateCartQty: (productId: string, size: BottleSize, delta: number) => void;
  removeFromCart: (productId: string, size: BottleSize) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Perfume | null) => void;
  setSelectedCity: (city: string) => void;
  placeOrder: (input: {
    customer: Order['customer'];
    address: Order['address'];
    paymentMethod: 'cod' | 'card';
  }) => Order;
  advanceOrderStatus: (orderNumber: string) => void;
  updateProfile: (partial: Partial<CustomerProfile>) => void;
  addAddress: (address: Omit<SavedAddress, 'id'>) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  setDefaultPayment: (id: string) => void;
  showToast: (message: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const initialHash = useMemo(() => parseHashRoute(), []);
  const validIds = useMemo(() => new Set(PERFUMES.map((p) => p.id)), []);

  const [route, setRoute] = useState<RouteView>(initialHash.view);
  const [selectedProductSlug, setSelectedProductSlug] = useState<string>(
    initialHash.slug ?? PERFUMES[0].slug
  );
  const [filters, setFilters] = useState<ShopFilterState>(DEFAULT_FILTERS);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const raw = safeReadStorage<CartItem[]>(STORAGE_KEYS.cart, [
      { productId: 'luruxe-noir', size: '50ml', quantity: 1 },
    ]);
    return Array.isArray(raw)
      ? raw.filter((item) => validIds.has(item.productId) && item.quantity > 0)
      : [];
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const raw = safeReadStorage<string[]>(STORAGE_KEYS.wishlist, [
      'luruxe-oud-royale',
      'luruxe-rose-elegance',
    ]);
    return Array.isArray(raw) ? raw.filter((id) => validIds.has(id)) : [];
  });
  const [orders, setOrders] = useState<Order[]>(() =>
    safeReadStorage<Order[]>(STORAGE_KEYS.orders, INITIAL_ORDERS)
  );
  const [profile, setProfile] = useState<CustomerProfile>(() =>
    safeReadStorage<CustomerProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );
  const [addresses, setAddresses] = useState<SavedAddress[]>(() =>
    safeReadStorage<SavedAddress[]>(STORAGE_KEYS.addresses, DEFAULT_ADDRESSES)
  );
  const [payments, setPayments] = useState<SavedPaymentMethod[]>(() =>
    safeReadStorage<SavedPaymentMethod[]>(STORAGE_KEYS.payments, DEFAULT_PAYMENTS)
  );
  const [selectedCity, setSelectedCity] = useState<string>(() =>
    safeReadStorage<string>(STORAGE_KEYS.city, 'Erbil')
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [cartPulseTick, setCartPulseTick] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Perfume | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHashRoute();
      setRoute(parsed.view);
      if (parsed.slug) {
        setSelectedProductSlug(parsed.slug);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // Ignore
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(addresses));
    } catch {
      // Ignore
    }
  }, [addresses]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.payments, JSON.stringify(payments));
    } catch {
      // Ignore
    }
  }, [payments]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.city, JSON.stringify(selectedCity));
    } catch {
      // Ignore
    }
  }, [selectedCity]);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const syncHash = (view: RouteView, slug?: string) => {
    const nextHash =
      view === 'home'
        ? '#home'
        : view === 'product' && slug
        ? `#product/${slug}`
        : `#${view}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  };

  const navigate = (
    view: RouteView,
    options?: { productSlug?: string; sectionId?: string }
  ) => {
    if (options?.productSlug) {
      setSelectedProductSlug(options.productSlug);
    }
    setRoute(view);
    setSearchOpen(false);
    setQuickViewProduct(null);
    syncHash(view, options?.productSlug ?? selectedProductSlug);

    if (options?.sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(options.sectionId!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openShopWithFilter = (partial: Partial<ShopFilterState>) => {
    setFilters({ ...DEFAULT_FILTERS, ...partial });
    setRoute('shop');
    setSearchOpen(false);
    setQuickViewProduct(null);
    syncHash('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateFilters = (partial: Partial<ShopFilterState>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const addToCart = (
    productId: string,
    size: BottleSize = '50ml',
    quantity = 1,
    openDrawer = true
  ) => {
    const product = PERFUMES.find((p) => p.id === productId);
    if (!product) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId && item.size === size);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { productId, size, quantity }];
    });
    setCartPulseTick((t) => t + 1);
    if (openDrawer) {
      setCartOpen(true);
    }
    showToast(`Added ${product.name} (${size}) to your bag`);
  };

  const updateCartQty = (productId: string, size: BottleSize, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: Math.min(20, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, size: BottleSize) => {
    setCart((prev) => prev.filter((item) => !(item.productId === productId && item.size === size)));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    const product = PERFUMES.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`Removed ${product.name} from wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved ${product.name} to wishlist`);
      return [...prev, productId];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const { cartCount, subtotalIQD, deliveryFeeIQD, totalIQD } = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    for (const item of cart) {
      const p = PERFUMES.find((perf) => perf.id === item.productId);
      if (!p) continue;
      const { priceIQD } = resolveSizePrice(p, item.size);
      count += item.quantity;
      subtotal += priceIQD * item.quantity;
    }
    const cityInfo =
      IRAQ_DELIVERY_CITIES.find((c) => c.name === selectedCity) ?? IRAQ_DELIVERY_CITIES[0];
    const delivery =
      subtotal === 0 ? 0 : subtotal >= cityInfo.freeThresholdIQD ? 0 : cityInfo.feeIQD;
    return {
      cartCount: count,
      subtotalIQD: subtotal,
      deliveryFeeIQD: delivery,
      totalIQD: subtotal + delivery,
    };
  }, [cart, selectedCity]);

  const placeOrder = ({
    customer,
    address,
    paymentMethod,
  }: {
    customer: Order['customer'];
    address: Order['address'];
    paymentMethod: 'cod' | 'card';
  }) => {
    const snapshots = cart
      .map((item) => {
        const p = PERFUMES.find((perf) => perf.id === item.productId);
        if (!p) return null;
        const { priceIQD } = resolveSizePrice(p, item.size);
        return {
          productId: p.id,
          name: p.name,
          brand: p.brand,
          size: item.size,
          quantity: item.quantity,
          unitPriceIQD: priceIQD,
          image: p.image,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const cityInfo =
      IRAQ_DELIVERY_CITIES.find((c) => c.name === address.city) ?? IRAQ_DELIVERY_CITIES[0];
    const subtotal = snapshots.reduce((sum, s) => sum + s.unitPriceIQD * s.quantity, 0);
    const deliveryFee =
      subtotal === 0 ? 0 : subtotal >= cityInfo.freeThresholdIQD ? 0 : cityInfo.feeIQD;

    const newOrder: Order = {
      orderNumber: `LRX-${Math.floor(3000 + Math.random() * 6999)}`,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      items: snapshots,
      customer,
      address,
      paymentMethod,
      subtotalIQD: subtotal,
      deliveryFeeIQD: deliveryFee,
      totalIQD: subtotal + deliveryFee,
      status: 'Pending',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setSelectedCity(address.city);
    showToast(`Order ${newOrder.orderNumber} placed successfully`);
    return newOrder;
  };

  const advanceOrderStatus = (orderNumber: string) => {
    const flow: OrderStatus[] = ['Pending', 'Confirmed', 'Preparing', 'Shipped', 'Delivered'];
    setOrders((prev) =>
      prev.map((o) => {
        if (o.orderNumber !== orderNumber) return o;
        const idx = flow.indexOf(o.status);
        const nextStatus = idx < flow.length - 1 ? flow[idx + 1] : flow[0];
        return { ...o, status: nextStatus };
      })
    );
  };

  const updateProfile = (partial: Partial<CustomerProfile>) => {
    setProfile((prev) => ({ ...prev, ...partial }));
  };

  const addAddress = (address: Omit<SavedAddress, 'id'>) => {
    const id = `addr-${Date.now()}`;
    setAddresses((prev) => {
      const cleared = address.isDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev;
      return [...cleared, { ...address, id }];
    });
    showToast('Delivery address saved');
  };

  const removeAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    showToast('Address removed');
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
    const found = addresses.find((a) => a.id === id);
    if (found) setSelectedCity(found.city);
  };

  const setDefaultPayment = (id: string) => {
    setPayments((prev) => prev.map((p) => ({ ...p, isDefault: p.id === id })));
    showToast('Default payment method updated');
  };

  return (
    <StoreContext.Provider
      value={{
        perfumes: PERFUMES,
        route,
        selectedProductSlug,
        filters,
        cart,
        wishlist,
        orders,
        profile,
        addresses,
        payments,
        selectedCity,
        cartOpen,
        cartPulseTick,
        searchOpen,
        quickViewProduct,
        toastMessage,
        cartCount,
        subtotalIQD,
        deliveryFeeIQD,
        totalIQD,
        navigate,
        openShopWithFilter,
        updateFilters,
        resetFilters,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        setCartOpen,
        setSearchOpen,
        setQuickViewProduct,
        setSelectedCity,
        placeOrder,
        advanceOrderStatus,
        updateProfile,
        addAddress,
        removeAddress,
        setDefaultAddress,
        setDefaultPayment,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
