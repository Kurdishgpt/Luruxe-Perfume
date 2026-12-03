import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Heart, ShoppingBag, Star, X } from 'lucide-react';
import { formatIQD } from '../data/perfumes';
import { resolveSizePrice, useStore } from '../context/StoreContext';
import { BottleSize } from '../types/perfume';

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    navigate,
  } = useStore();
  const [size, setSize] = useState<BottleSize>('50ml');

  useEffect(() => {
    setSize('50ml');
  }, [quickViewProduct?.id]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, setQuickViewProduct]);

  if (!quickViewProduct) return null;

  const { priceIQD, oldPriceIQD } = resolveSizePrice(quickViewProduct, size);
  const wishlisted = isWishlisted(quickViewProduct.id);

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view ${quickViewProduct.name}`}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#141418] text-[#F5F2EB] border border-[#C9A45C]/30 shadow-2xl grid grid-cols-1 md:grid-cols-12"
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
            className="absolute top-3 right-3 z-10 w-10 h-10 bg-[#0B0B0D]/80 border border-white/15 flex items-center justify-center text-[#E7E2D8] hover:text-[#C9A45C] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="md:col-span-5 bg-[#0B0B0D]">
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              referrerPolicy="no-referrer"
              className="w-full h-60 md:h-full object-cover"
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="text-[11px] uppercase tracking-[0.18em] text-[#C9A45C]">
                {quickViewProduct.brand} · {quickViewProduct.category} · {quickViewProduct.specs.family}
              </div>

              <h2 className="font-display text-3xl font-semibold text-[#F5F2EB]">
                {quickViewProduct.name}
              </h2>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5 text-[#C9A45C]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-xs text-[#A59F94] tabular-nums">
                  {quickViewProduct.rating.toFixed(1)} ({quickViewProduct.reviewCount} reviews)
                </span>
              </div>

              <div className="flex items-baseline gap-2.5 pt-1">
                <span className="text-2xl font-semibold text-[#E2C588] tabular-nums">
                  {formatIQD(priceIQD)}
                </span>
                {oldPriceIQD ? (
                  <span className="text-sm text-[#888278] line-through tabular-nums">
                    {formatIQD(oldPriceIQD)}
                  </span>
                ) : null}
              </div>

              <p className="text-xs sm:text-sm text-[#CFC9BE] leading-relaxed">
                {quickViewProduct.description}
              </p>

              <p className="text-xs text-[#A59F94]">
                <span className="text-[#C9A45C]">Notes:</span>{' '}
                {quickViewProduct.shortDescription.replace(/,\s*/g, ' • ')}
              </p>

              {/* Sizes */}
              <div className="pt-2 space-y-2">
                <span className="text-[11px] uppercase tracking-wider text-[#A59F94]">
                  Select Size
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {quickViewProduct.sizes.map((opt) => (
                    <button
                      key={opt.size}
                      type="button"
                      onClick={() => setSize(opt.size)}
                      className={`py-2 text-xs border transition-colors cursor-pointer tabular-nums ${
                        size === opt.size
                          ? 'bg-[#C9A45C] text-[#0B0B0D] border-[#C9A45C] font-semibold'
                          : 'bg-[#0B0B0D] text-[#E7E2D8] border-white/15 hover:border-[#C9A45C]'
                      }`}
                    >
                      {opt.size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct.id, size, 1, true);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 min-h-[44px] bg-[#C9A45C] hover:bg-[#DFBE7D] text-[#0B0B0D] text-xs font-semibold tracking-wider uppercase inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  aria-label="Toggle wishlist"
                  className={`min-h-[44px] min-w-[44px] border flex items-center justify-center transition-colors cursor-pointer ${
                    wishlisted
                      ? 'border-[#C9A45C] bg-[#C9A45C]/15 text-[#C9A45C]'
                      : 'border-white/15 text-[#E7E2D8] hover:border-[#C9A45C]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => navigate('product', { productSlug: quickViewProduct.slug })}
                className="w-full py-2 text-xs uppercase tracking-wider text-[#C9A45C] hover:text-[#DFBE7D] inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>View Full Fragrance Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
