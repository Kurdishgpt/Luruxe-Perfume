import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CUSTOMER_REVIEWS, formatIQD } from '../data/perfumes';
import { resolveSizePrice, useStore } from '../context/StoreContext';
import { BottleSize } from '../types/perfume';
import { ProductCard } from './ProductCard';

export function ProductDetailView() {
  const {
    perfumes,
    selectedProductSlug,
    navigate,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const perfume =
    perfumes.find((p) => p.slug === selectedProductSlug) ?? perfumes[0];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<BottleSize>('50ml');
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [mainImageLoaded, setMainImageLoaded] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedSize('50ml');
    setQuantity(1);
    setZoomed(false);
    setMainImageLoaded(false);
  }, [perfume.slug]);

  const { priceIQD, oldPriceIQD } = resolveSizePrice(perfume, selectedSize);
  const wishlisted = isWishlisted(perfume.id);
  const activeMedia = perfume.gallery[activeImageIdx] ?? perfume.gallery[0];

  const productReviews = CUSTOMER_REVIEWS.filter(
    (r) => r.perfumeName.toLowerCase() === perfume.name.toLowerCase()
  );
  const displayReviews =
    productReviews.length > 0 ? productReviews : CUSTOMER_REVIEWS.slice(0, 2);

  const related = perfumes
    .filter((p) => p.id !== perfume.id)
    .sort((a, b) => {
      const aMatch = a.category === perfume.category ? 1 : 0;
      const bMatch = b.category === perfume.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, 4);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const handleBuyNow = () => {
    addToCart(perfume.id, selectedSize, quantity, false);
    navigate('checkout');
  };

  return (
    <div className="bg-[#0B0B0D] text-[#F5F2EB] pt-24 pb-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#A59F94] hover:text-[#C9A45C] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Fragrances</span>
          </button>
          <span className="text-xs text-[#888278]">
            {perfume.brand} · {perfume.category}
          </span>
        </div>

        {/* Main 2-Column PDP Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Gallery + Zoom */}
          <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-24">
            <div
              onClick={() => setZoomed((z) => !z)}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setZoomed(false)}
              className="relative aspect-[3/4] overflow-hidden bg-[#141418] border border-white/10 cursor-zoom-in"
            >
              {!mainImageLoaded && (
                <div aria-hidden="true" className="absolute inset-0 skeleton-shimmer bg-[#141418]" />
              )}

              <img
                src={activeMedia?.url ?? perfume.image}
                alt={activeMedia?.alt ?? perfume.name}
                referrerPolicy="no-referrer"
                onLoad={() => setMainImageLoaded(true)}
                style={
                  zoomed
                    ? {
                        transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                        transform: 'scale(1.85)',
                      }
                    : undefined
                }
                className={`w-full h-full object-cover transition-all duration-300 ${
                  mainImageLoaded ? 'opacity-100' : 'opacity-0'
                } ${activeMedia?.toneClass ?? ''}`}
              />

              {perfume.discountPercent ? (
                <div className="absolute top-4 left-4 bg-[#0B0B0D]/90 border border-[#C9A45C]/50 px-3 py-1 text-xs font-semibold tracking-[0.14em] uppercase text-[#E2C588]">
                  -{perfume.discountPercent}% OFF
                </div>
              ) : null}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomed((z) => !z);
                }}
                aria-label={zoomed ? 'Reset image zoom' : 'Zoom product image'}
                className="absolute bottom-4 right-4 w-10 h-10 bg-[#0B0B0D]/80 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#F5F2EB] hover:text-[#C9A45C] transition-colors cursor-pointer"
              >
                {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-3 gap-3">
              {perfume.gallery.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (activeImageIdx !== idx) setMainImageLoaded(false);
                    setActiveImageIdx(idx);
                    setZoomed(false);
                  }}
                  aria-label={`View gallery angle ${idx + 1}`}
                  className={`relative aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                    activeImageIdx === idx
                      ? 'border-[#C9A45C]'
                      : 'border-white/10 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.url}
                    alt={item.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${item.toneClass ?? ''}`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2 pb-5 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#C9A45C]">
                <span>Luruxe Perfume</span>
                <span aria-hidden="true">·</span>
                <span>{perfume.category}</span>
                <span aria-hidden="true">·</span>
                <span>{perfume.specs.family}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F2EB]">
                {perfume.name}
              </h1>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-2.5 pt-1">
                <div className="flex items-center gap-0.5 text-[#C9A45C]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm text-[#E7E2D8] font-medium tabular-nums">
                  {perfume.rating.toFixed(1)}
                </span>
                <span className="text-xs text-[#888278] tabular-nums">
                  ({perfume.reviewCount} verified reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-semibold text-[#E2C588] tabular-nums">
                {formatIQD(priceIQD)}
              </span>
              {oldPriceIQD ? (
                <span className="text-base text-[#888278] line-through tabular-nums">
                  {formatIQD(oldPriceIQD)}
                </span>
              ) : null}
              {perfume.discountPercent ? (
                <span className="text-xs font-semibold uppercase tracking-wider text-[#C9A45C]">
                  Save {perfume.discountPercent}%
                </span>
              ) : null}
            </div>

            <p className="text-sm sm:text-base text-[#CFC9BE] leading-relaxed">
              {perfume.description}
            </p>

            {/* Size Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-wider text-[#A59F94]">Available Sizes</span>
                <span className="text-[#C9A45C]">Extrait de Parfum</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {perfume.sizes.map((option) => {
                  const active = selectedSize === option.size;
                  return (
                    <button
                      key={option.size}
                      type="button"
                      onClick={() => setSelectedSize(option.size)}
                      className={`py-3 px-3 border text-center transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#C9A45C] text-[#0B0B0D] border-[#C9A45C] font-semibold'
                          : 'bg-[#141418] text-[#F5F2EB] border-white/15 hover:border-[#C9A45C]'
                      }`}
                    >
                      <div className="text-sm tabular-nums">{option.size}</div>
                      <div
                        className={`text-[11px] mt-0.5 tabular-nums ${
                          active ? 'text-[#0B0B0D]/80' : 'text-[#A59F94]'
                        }`}
                      >
                        {formatIQD(option.priceIQD)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-white/15 bg-[#141418] h-12">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-full flex items-center justify-center text-[#E7E2D8] hover:text-[#C9A45C] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-full flex items-center justify-center text-[#E7E2D8] hover:text-[#C9A45C] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(perfume.id, selectedSize, quantity, true)}
                  className="flex-1 h-12 bg-[#C9A45C] hover:bg-[#DFBE7D] text-[#0B0B0D] text-xs font-semibold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="h-12 border border-[#C9A45C] text-[#E2C588] hover:bg-[#C9A45C] hover:text-[#0B0B0D] text-xs font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer"
                >
                  Buy Now
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(perfume.id)}
                  className={`h-12 border text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    wishlisted
                      ? 'border-[#C9A45C] bg-[#C9A45C]/15 text-[#E2C588]'
                      : 'border-white/15 text-[#E7E2D8] hover:border-[#C9A45C]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                  <span>{wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
                </button>
              </div>
            </div>

            {/* Olfactory Pyramid */}
            <div className="bg-[#141418] border border-white/10 p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h2 className="font-display text-2xl font-semibold text-[#F5F2EB]">
                  Fragrance Notes
                </h2>
                <Sparkles className="w-4 h-4 text-[#C9A45C]" />
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A45C] mb-1">
                    Top Notes
                  </p>
                  <p className="text-[#F5F2EB]">{perfume.notes.top.join(' • ')}</p>
                </div>
                <div className="pt-3 border-t border-white/5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A45C] mb-1">
                    Heart Notes
                  </p>
                  <p className="text-[#F5F2EB]">{perfume.notes.heart.join(' • ')}</p>
                </div>
                <div className="pt-3 border-t border-white/5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A45C] mb-1">
                    Base Notes
                  </p>
                  <p className="text-[#F5F2EB]">{perfume.notes.base.join(' • ')}</p>
                </div>
              </div>
            </div>

            {/* Fragrance Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { label: 'Longevity', value: perfume.specs.longevity },
                { label: 'Sillage', value: perfume.specs.sillage },
                { label: 'Fragrance Family', value: perfume.specs.family },
                { label: 'Gender', value: perfume.specs.gender },
                { label: 'Season', value: perfume.specs.season },
                { label: 'Best Time to Wear', value: perfume.specs.bestTime },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="bg-[#141418] border border-white/10 p-3.5 space-y-1"
                >
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#888278]">
                    {spec.label}
                  </p>
                  <p className="text-xs font-medium text-[#F5F2EB]">{spec.value}</p>
                </div>
              ))}
            </div>

            {/* Delivery & Authenticity Assurances */}
            <div className="pt-2 space-y-2 text-xs text-[#A59F94]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#C9A45C]" />
                <span>Same-day delivery in Erbil · Next-day across Kurdistan · 1–3 days Iraq-wide</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C9A45C]" />
                <span>Cash on Delivery (IQD) & Card payment supported</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C9A45C]" />
                <span>Sealed luxury boutique presentation with complimentary sample</span>
                <Check className="w-3.5 h-3.5 text-[#C9A45C] ml-auto" />
              </div>
            </div>
          </div>
        </div>

        {/* Client Impressions for this Fragrance */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C9A45C]">
              Client Impressions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F2EB] mt-1">
              Verified Reviews
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {displayReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-[#141418] border border-white/10 p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-[#C9A45C]">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#888278]">{rev.date}</span>
                </div>
                <p className="text-sm text-[#D6D0C5] leading-relaxed">“{rev.comment}”</p>
                <p className="text-xs text-[#A59F94]">
                  {rev.customerName} · {rev.city}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Recommendations */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="flex items-end justify-between mb-8">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C9A45C]">
                Complementary Signatures
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EB]">
                You May Also Appreciate
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} perfume={item} theme="dark" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
