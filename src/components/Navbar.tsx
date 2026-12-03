import { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Navbar() {
  const {
    route,
    navigate,
    openShopWithFilter,
    cartCount,
    wishlist,
    cartPulseTick,
    setCartOpen,
    setSearchOpen,
    filters,
  } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const isNavActive = (key: string) => {
    if (key === 'home') return route === 'home';
    if (key === 'shop') return route === 'shop' && filters.gender === 'All' && filters.collection === 'All';
    if (key === 'men') return route === 'shop' && filters.gender === 'Men';
    if (key === 'women') return route === 'shop' && filters.gender === 'Women';
    if (key === 'unisex') return route === 'shop' && filters.gender === 'Unisex';
    if (key === 'collections') return route === 'shop' && filters.collection !== 'All';
    if (key === 'about') return route === 'about';
    return false;
  };

  const navLinkClass = (active: boolean) =>
    `relative text-[13px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 py-1 transition-colors duration-200 cursor-pointer ${
      active ? 'text-[#C9A45C]' : 'text-[#E7E2D8]/85 hover:text-[#F5F2EB]'
    }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled || route !== 'home'
            ? 'bg-[#0B0B0D]/88 backdrop-blur-md border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
            : 'bg-gradient-to-b from-[#0B0B0D]/85 via-[#0B0B0D]/45 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-6">
          {/* Mobile left: Hamburger */}
          <div className="flex items-center lg:hidden shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="min-h-[44px] min-w-[44px] -ml-1 flex items-center justify-center text-[#F5F2EB] hover:text-[#C9A45C] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* Left / Mobile Center: Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-display text-lg sm:text-xl lg:text-[22px] font-semibold tracking-[0.16em] sm:tracking-[0.18em] text-[#F5F2EB] hover:text-[#C9A45C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="sm:hidden">LURUXE</span>
            <span className="hidden sm:inline">LURUXE PERFUME</span>
          </button>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
            <button
              type="button"
              onClick={() => navigate('home')}
              className={navLinkClass(isNavActive('home'))}
            >
              Home
              {isNavActive('home') && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C9A45C]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => openShopWithFilter({})}
              className={navLinkClass(isNavActive('shop'))}
            >
              Shop
              {isNavActive('shop') && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C9A45C]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => openShopWithFilter({ gender: 'Men' })}
              className={navLinkClass(isNavActive('men'))}
            >
              Men
              {isNavActive('men') && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C9A45C]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => openShopWithFilter({ gender: 'Women' })}
              className={navLinkClass(isNavActive('women'))}
            >
              Women
              {isNavActive('women') && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C9A45C]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => openShopWithFilter({ gender: 'Unisex' })}
              className={navLinkClass(isNavActive('unisex'))}
            >
              Unisex
              {isNavActive('unisex') && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C9A45C]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => openShopWithFilter({ collection: 'Niche Perfumes' })}
              className={navLinkClass(isNavActive('collections'))}
            >
              Collections
              {isNavActive('collections') && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C9A45C]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('about')}
              className={navLinkClass(isNavActive('about'))}
            >
              About
              {isNavActive('about') && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C9A45C]" />
              )}
            </button>
          </nav>

          {/* Right: Action Icons */}
          <div className="flex items-center gap-0.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search perfumes"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#E7E2D8] hover:text-[#C9A45C] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => navigate('wishlist')}
              aria-label="Wishlist"
              className="hidden lg:flex relative min-h-[44px] min-w-[44px] items-center justify-center text-[#E7E2D8] hover:text-[#C9A45C] transition-colors cursor-pointer"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-2 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#C9A45C] text-[#0B0B0D] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate('account')}
              aria-label="Customer account"
              className="hidden lg:flex min-h-[44px] min-w-[44px] items-center justify-center text-[#E7E2D8] hover:text-[#C9A45C] transition-colors cursor-pointer"
            >
              <User className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              key={cartPulseTick}
              onClick={() => setCartOpen(true)}
              aria-label="Shopping bag"
              className={`relative min-h-[44px] min-w-[44px] flex items-center justify-center text-[#E7E2D8] hover:text-[#C9A45C] transition-colors cursor-pointer ${
                cartPulseTick > 0 ? 'animate-cart-pulse' : ''
              }`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {cartCount > 0 && (
                <span className="absolute top-2 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#C9A45C] text-[#0B0B0D] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-50 lg:hidden"
        >
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-[84%] max-w-xs h-full bg-[#0B0B0D] border-r border-white/10 p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <span className="font-display text-lg font-semibold tracking-[0.16em] text-[#F5F2EB]">
                  LURUXE PERFUME
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-[#E7E2D8] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 flex flex-col gap-1">
                {[
                  { label: 'Home', action: () => navigate('home') },
                  { label: 'Shop All Fragrances', action: () => openShopWithFilter({}) },
                  { label: 'Men', action: () => openShopWithFilter({ gender: 'Men' }) },
                  { label: 'Women', action: () => openShopWithFilter({ gender: 'Women' }) },
                  { label: 'Unisex', action: () => openShopWithFilter({ gender: 'Unisex' }) },
                  { label: 'Oud Collection', action: () => openShopWithFilter({ family: 'Oud' }) },
                  {
                    label: 'Niche Collections',
                    action: () => openShopWithFilter({ collection: 'Niche Perfumes' }),
                  },
                  { label: 'Fragrance Finder', action: () => navigate('finder') },
                  { label: 'Wishlist', action: () => navigate('wishlist') },
                  { label: 'My Account', action: () => navigate('account') },
                  { label: 'About Luruxe', action: () => navigate('about') },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      item.action();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left py-3 px-2 text-sm text-[#E7E2D8] hover:text-[#C9A45C] border-b border-white/5 transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 text-xs text-[#A59F94] space-y-1">
              <p className="text-[#C9A45C]">Kurdistan & Iraq Delivery</p>
              <p>Erbil · Sulaymaniyah · Duhok · Baghdad</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
