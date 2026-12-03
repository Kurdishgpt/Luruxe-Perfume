import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { IRAQ_DELIVERY_CITIES, formatIQD } from '../data/perfumes';
import { resolveSizePrice, useStore } from '../context/StoreContext';

export function CartDrawer() {
  const {
    perfumes,
    cart,
    cartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    subtotalIQD,
    deliveryFeeIQD,
    totalIQD,
    selectedCity,
    navigate,
    openShopWithFilter,
  } = useStore();

  useEffect(() => {
    if (!cartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cartOpen, setCartOpen]);

  const cityInfo =
    IRAQ_DELIVERY_CITIES.find((c) => c.name === selectedCity) ?? IRAQ_DELIVERY_CITIES[0];

  const remainingForFree = Math.max(0, cityInfo.freeThresholdIQD - subtotalIQD);

  return (
    <AnimatePresence>
      {cartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md bg-[#111115] text-[#F5F2EB] border-l border-white/10 h-full flex flex-col justify-between shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#C9A45C]" />
                <h2 className="font-display text-2xl font-semibold">Your Shopping Bag</h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close shopping bag"
                className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-[#A59F94] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Progress Note */}
            {cart.length > 0 && (
              <div className="px-6 py-2.5 bg-[#0B0B0D] border-b border-white/5 text-[11px] text-[#A59F94] tabular-nums">
                {remainingForFree === 0 ? (
                  <span className="text-[#C9A45C]">
                    Complimentary courier delivery unlocked for {cityInfo.name}
                  </span>
                ) : (
                  <span>
                    Add {formatIQD(remainingForFree)} more for complimentary delivery to{' '}
                    {cityInfo.name}
                  </span>
                )}
              </div>
            )}

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-14 h-14 rounded-full border border-[#C9A45C]/30 flex items-center justify-center text-[#C9A45C]">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-display text-2xl text-[#F5F2EB]">Your bag is empty</p>
                    <p className="text-xs text-[#A59F94] max-w-xs">
                      Explore our luxury extracts to discover your signature scent.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      openShopWithFilter({});
                    }}
                    className="px-6 py-3 bg-[#C9A45C] text-[#0B0B0D] text-xs font-semibold tracking-wider uppercase cursor-pointer"
                  >
                    Explore Fragrances
                  </button>
                </div>
              ) : (
                cart.map((item) => {
                  const perfume = perfumes.find((p) => p.id === item.productId);
                  if (!perfume) return null;
                  const { priceIQD } = resolveSizePrice(perfume, item.size);

                  return (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="flex gap-4 pb-4 border-b border-white/10"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setCartOpen(false);
                          navigate('product', { productSlug: perfume.slug });
                        }}
                        aria-label={`View ${perfume.name}`}
                        className="shrink-0 cursor-pointer"
                      >
                        <img
                          src={perfume.image}
                          alt={perfume.name}
                          referrerPolicy="no-referrer"
                          className="w-20 h-24 object-cover bg-[#1B1B21] border border-white/10"
                        />
                      </button>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[11px] uppercase tracking-wider text-[#A59F94]">
                              {perfume.brand} · {item.size}
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                setCartOpen(false);
                                navigate('product', { productSlug: perfume.slug });
                              }}
                              className="block w-full text-left cursor-pointer"
                            >
                              <h3 className="font-display text-lg font-semibold text-[#F5F2EB] truncate hover:text-[#C9A45C]">
                                {perfume.name}
                              </h3>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId, item.size)}
                            aria-label={`Remove ${perfume.name} (${item.size})`}
                            className="p-1.5 text-[#888278] hover:text-rose-400 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-2">
                          <div className="flex items-center border border-white/15 bg-[#1B1B21]">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.productId, item.size, -1)}
                              aria-label="Decrease quantity"
                              className="w-8 h-8 flex items-center justify-center text-[#E7E2D8] hover:text-[#C9A45C] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.productId, item.size, 1)}
                              aria-label="Increase quantity"
                              className="w-8 h-8 flex items-center justify-center text-[#E7E2D8] hover:text-[#C9A45C] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-[#E2C588] tabular-nums">
                            {formatIQD(priceIQD * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Totals */}
            {cart.length > 0 && (
              <div className="p-6 bg-[#0B0B0D] border-t border-white/10 space-y-4">
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between text-[#A59F94]">
                    <span>Subtotal</span>
                    <span className="text-[#F5F2EB] tabular-nums">{formatIQD(subtotalIQD)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#A59F94]">
                    <span>Delivery ({cityInfo.name})</span>
                    <span className="text-[#F5F2EB] tabular-nums">
                      {deliveryFeeIQD === 0 ? 'Complimentary' : formatIQD(deliveryFeeIQD)}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-sm font-semibold">
                    <span>Total</span>
                    <span className="text-[#E2C588] text-base tabular-nums">
                      {formatIQD(totalIQD)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      navigate('checkout');
                    }}
                    className="w-full min-h-[48px] bg-[#C9A45C] hover:bg-[#DFBE7D] text-[#0B0B0D] text-xs font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer"
                  >
                    Checkout
                  </button>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className="w-full min-h-[44px] border border-white/15 hover:border-[#C9A45C] text-[#E7E2D8] text-xs font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
