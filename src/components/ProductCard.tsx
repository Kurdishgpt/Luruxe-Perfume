import { useState } from 'react';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatIQD } from '../data/perfumes';
import { Perfume } from '../types/perfume';

interface ProductCardProps {
  perfume: Perfume;
  theme?: 'dark' | 'ivory';
}

export function ProductCard({ perfume, theme = 'dark' }: ProductCardProps) {
  const { navigate, addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [heartPopping, setHeartPopping] = useState(false);

  const wishlisted = isWishlisted(perfume.id);
  const isDark = theme === 'dark';

  const handleWishlist = () => {
    setHeartPopping(true);
    toggleWishlist(perfume.id);
    window.setTimeout(() => setHeartPopping(false), 300);
  };

  const formattedNotes = perfume.shortDescription.replace(/,\s*/g, ' • ');

  return (
    <article
      className={`group flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
        isDark
          ? 'bg-[#141418] border border-white/10 hover:border-[#C9A45C]/45'
          : 'bg-white border border-[#141418]/10 hover:border-[#C9A45C]'
      }`}
    >
      <div>
        {/* Image Frame */}
        <div className="relative aspect-[3/4] overflow-hidden bg-[#1B1B21]">
          {!imgLoaded && !imgError && (
            <div aria-hidden="true" className="absolute inset-0 skeleton-shimmer bg-[#1B1B21]" />
          )}

          <button
            type="button"
            onClick={() => navigate('product', { productSlug: perfume.slug })}
            aria-label={`View ${perfume.name}`}
            className="block w-full h-full cursor-pointer"
          >
            {!imgError ? (
              <img
                src={perfume.image}
                alt={`${perfume.name} luxury perfume bottle`}
                loading="lazy"
                referrerPolicy="no-referrer"
                onLoad={() => setImgLoaded(true)}
                onError={() => {
                  setImgError(true);
                  setImgLoaded(true);
                }}
                className={`w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-105 ${
                  imgLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#1B1B21] to-[#0B0B0D] text-[#C9A45C] p-4 text-center">
                <svg
                  viewBox="0 0 64 80"
                  className="w-12 h-14 mb-2 opacity-75"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <rect x="24" y="8" width="16" height="10" rx="1" />
                  <path d="M27 18v5h10v-5" />
                  <rect x="14" y="23" width="36" height="48" rx="2" />
                  <line x1="22" y1="39" x2="42" y2="39" />
                </svg>
                <span className="font-display text-lg text-[#F5F2EB]">{perfume.name}</span>
              </div>
            )}
          </button>

          {/* Subtle gradient scrim */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 via-black/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

          {/* Single crisp discount tag */}
          {perfume.discountPercent ? (
            <div className="pointer-events-none absolute top-3 left-3 bg-[#0B0B0D]/90 border border-[#C9A45C]/50 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase text-[#E2C588] tabular-nums">
              -{perfume.discountPercent}% OFF
            </div>
          ) : null}

          {/* Wishlist Heart */}
          <button
            type="button"
            onClick={handleWishlist}
            aria-label={
              wishlisted ? `Remove ${perfume.name} from wishlist` : `Save ${perfume.name} to wishlist`
            }
            className={`absolute top-2.5 right-2.5 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-200 cursor-pointer ${
              wishlisted
                ? 'bg-[#C9A45C] text-[#0B0B0D] opacity-100'
                : 'bg-[#0B0B0D]/75 text-[#F5F2EB] opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 hover:bg-[#C9A45C] hover:text-[#0B0B0D]'
            } ${heartPopping ? 'animate-heart-pop' : ''}`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>

          {/* Desktop Hover Quick View */}
          <div className="hidden sm:flex absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0 transition-all duration-200">
            <button
              type="button"
              onClick={() => setQuickViewProduct(perfume)}
              className="w-full py-2 px-3 bg-[#0B0B0D]/88 backdrop-blur-md border border-white/15 text-[#F5F2EB] hover:border-[#C9A45C] hover:text-[#C9A45C] text-[11px] font-medium tracking-wider uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Quick View</span>
            </button>
          </div>
        </div>

        {/* Metadata */}
        <div className="p-3.5 sm:p-4 space-y-1.5">
          <div
            className={`flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] ${
              isDark ? 'text-[#A59F94]' : 'text-[#6A6359]'
            }`}
          >
            <span className="truncate">LURUXE</span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0 text-[#C9A45C]">{perfume.category}</span>
          </div>

          <button
            type="button"
            onClick={() => navigate('product', { productSlug: perfume.slug })}
            className="block w-full text-left cursor-pointer"
          >
            <h3
              className={`font-display text-lg sm:text-xl font-semibold leading-snug truncate transition-colors ${
                isDark
                  ? 'text-[#F5F2EB] group-hover:text-[#C9A45C]'
                  : 'text-[#141418] group-hover:text-[#9A7836]'
              }`}
            >
              {perfume.name}
            </h3>
          </button>

          <p
            className={`text-xs leading-relaxed truncate ${
              isDark ? 'text-[#A59F94]' : 'text-[#5A534A]'
            }`}
          >
            {formattedNotes}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-1.5 pt-0.5">
            <div
              className="flex items-center gap-0.5 text-[#C9A45C]"
              aria-label={`Rated ${perfume.rating} out of 5`}
            >
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="w-3 h-3 fill-current" />
              ))}
            </div>
            <span
              className={`text-[11px] tabular-nums ${
                isDark ? 'text-[#A59F94]' : 'text-[#6A6359]'
              }`}
            >
              {perfume.rating.toFixed(1)} ({perfume.reviewCount})
            </span>
          </div>
        </div>
      </div>

      {/* Price & Actions Footer */}
      <div className="px-3.5 sm:px-4 pb-4 pt-1 space-y-3">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span
            className={`text-sm sm:text-[15px] font-semibold tabular-nums ${
              isDark ? 'text-[#F5F2EB]' : 'text-[#141418]'
            }`}
          >
            {formatIQD(perfume.priceIQD)}
          </span>
          {perfume.oldPriceIQD ? (
            <span className="text-xs text-[#888278] line-through tabular-nums">
              {formatIQD(perfume.oldPriceIQD)}
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => addToCart(perfume.id, '50ml', 1, true)}
            className="flex-1 min-h-[42px] px-3 py-2 bg-[#C9A45C] hover:bg-[#DFBE7D] text-[#0B0B0D] text-[11px] sm:text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
            <span>Add to Cart</span>
          </button>

          <button
            type="button"
            onClick={() => setQuickViewProduct(perfume)}
            aria-label={`Quick view ${perfume.name}`}
            className={`sm:hidden min-h-[42px] min-w-[42px] flex items-center justify-center border transition-colors cursor-pointer ${
              isDark
                ? 'border-white/15 text-[#E7E2D8] hover:border-[#C9A45C]'
                : 'border-[#141418]/15 text-[#141418] hover:border-[#C9A45C]'
            }`}
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
