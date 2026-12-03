import { Heart, Home, ShoppingBag, Store, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function MobileBottomNav() {
  const { route, navigate, openShopWithFilter, wishlist, cartCount, setCartOpen, cartOpen } =
    useStore();

  const items = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      active: route === 'home' && !cartOpen,
      onClick: () => navigate('home'),
    },
    {
      id: 'shop',
      label: 'Shop',
      icon: Store,
      active: (route === 'shop' || route === 'product') && !cartOpen,
      onClick: () => openShopWithFilter({}),
    },
    {
      id: 'wishlist',
      label: 'Wishlist',
      icon: Heart,
      active: route === 'wishlist' && !cartOpen,
      badge: wishlist.length,
      onClick: () => navigate('wishlist'),
    },
    {
      id: 'cart',
      label: 'Cart',
      icon: ShoppingBag,
      active: cartOpen,
      badge: cartCount,
      onClick: () => setCartOpen(true),
    },
    {
      id: 'account',
      label: 'Account',
      icon: User,
      active: (route === 'account' || route === 'checkout') && !cartOpen,
      onClick: () => navigate('account'),
    },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#0B0B0D]/94 backdrop-blur-md border-t border-white/10"
    >
      <div className="grid grid-cols-5 h-15">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              aria-label={item.label}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-colors cursor-pointer ${
                item.active ? 'text-[#C9A45C]' : 'text-[#A59F94] hover:text-[#F5F2EB]'
              }`}
            >
              <div className="relative">
                <Icon className="w-[19px] h-[19px]" />
                {item.badge && item.badge > 0 ? (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[15px] h-3.5 px-1 rounded-full bg-[#C9A45C] text-[#0B0B0D] text-[9px] font-bold flex items-center justify-center tabular-nums">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
