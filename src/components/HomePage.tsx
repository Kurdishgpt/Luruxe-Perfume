import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Star,
} from 'lucide-react';
import {
  CUSTOMER_REVIEWS,
  SHOPPING_CATEGORIES,
  STUDIO_ASSETS,
  formatIQD,
} from '../data/perfumes';
import { useStore } from '../context/StoreContext';
import { CollectionTag, FragranceFamily, GenderCategory } from '../types/perfume';
import { ProductCard } from './ProductCard';
import { FragranceFinder } from './FragranceFinder';
import { DeliveryIraqSection } from './DeliveryIraqSection';

function useOfferCountdown() {
  const [secondsLeft, setSecondsLeft] = useState(
    2 * 86400 + 14 * 3600 + 38 * 60 + 42
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 2 * 86400));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export function HomePage() {
  const { perfumes, navigate, openShopWithFilter, addToCart } = useStore();
  const bestSellersRef = useRef<HTMLDivElement | null>(null);
  const countdown = useOfferCountdown();

  const bestSellers = perfumes.filter((p) => p.isBestSeller);

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (!bestSellersRef.current) return;
    const offset = dir === 'left' ? -340 : 340;
    bestSellersRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#0B0B0D] text-[#F5F2EB]">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[600px] lg:min-h-[88vh] flex items-center pt-24 pb-12 lg:pt-24 lg:pb-16 overflow-hidden bg-[#0B0B0D]">
        {/* Ambient golden atmospheric gradients */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(201,164,92,0.16),transparent_48%),radial-gradient(circle_at_18%_80%,rgba(201,164,92,0.07),transparent_40%)]"
        />

        {/* Subtle Floating Light Particles around the perfume bottle */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {[
            { top: '22%', left: '62%', delay: '0s', size: 'w-1.5 h-1.5' },
            { top: '34%', left: '84%', delay: '1.1s', size: 'w-2 h-2' },
            { top: '58%', left: '56%', delay: '2.2s', size: 'w-1 h-1' },
            { top: '70%', left: '78%', delay: '0.6s', size: 'w-1.5 h-1.5' },
          ].map((dot, idx) => (
            <span
              key={idx}
              style={{ top: dot.top, left: dot.left, animationDelay: dot.delay }}
              className={`absolute ${dot.size} rounded-full bg-[#E2C588] blur-[0.5px] animate-shimmer-particle`}
            />
          ))}
        </div>

        <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-5 text-center lg:text-left"
            >
              <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#C9A45C]">
                Luruxe Perfume · Luxury Fragrance House
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-semibold leading-[1.06] tracking-tight text-[#F5F2EB] text-balance">
                Discover Your Signature Scent
              </h1>

              <p className="text-sm sm:text-lg text-[#B9B2A6] max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Luxury fragrances selected for those who want to leave a lasting impression.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => openShopWithFilter({})}
                  className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 bg-[#C9A45C] hover:bg-[#DFBE7D] text-[#0B0B0D] text-xs font-semibold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Shop Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('finder')}
                  className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 border border-[#C9A45C]/45 hover:border-[#C9A45C] text-[#F5F2EB] hover:text-[#C9A45C] text-xs font-semibold tracking-[0.16em] uppercase inline-flex items-center justify-center transition-colors whitespace-nowrap cursor-pointer"
                >
                  Explore Fragrances
                </button>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1.5 text-xs text-[#888278]">
                <span>Extrait Concentration</span>
                <span aria-hidden="true">·</span>
                <span>Kurdistan & Iraq Express Delivery</span>
                <span aria-hidden="true">·</span>
                <span>Cash on Delivery (IQD)</span>
              </div>
            </motion.div>

            {/* Hero Perfume Bottle Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative max-w-xl lg:max-w-2xl mx-auto">
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 bg-[radial-gradient(circle,rgba(201,164,92,0.18)_0%,transparent_65%)] blur-2xl"
                />
                <div className="relative overflow-hidden border border-white/10 bg-[#141418] animate-float-slow shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                  <img
                    src={STUDIO_ASSETS.heroObsidian}
                    alt="Luruxe signature luxury perfume bottle on dark obsidian marble"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[16/10] lg:aspect-[4/3] object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 sm:left-5 sm:right-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#C9A45C]">
                        Signature Flacon
                      </p>
                      <p className="font-display text-lg sm:text-xl text-[#F5F2EB]">
                        Luruxe Noir & Reserve Collection
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('product', { productSlug: 'luruxe-noir' })}
                      className="text-xs tracking-wider uppercase text-[#E2C588] hover:text-white underline underline-offset-4 whitespace-nowrap cursor-pointer"
                    >
                      View Scent →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY SECTION */}
      <section className="py-16 lg:py-24 bg-[#101014] border-t border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C9A45C]">
                Curated Departments
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5F2EB]">
                Explore by Collection
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openShopWithFilter({})}
              className="self-start sm:self-auto text-xs tracking-[0.16em] uppercase text-[#C9A45C] hover:text-[#DFBE7D] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {SHOPPING_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  if (cat.filterType === 'gender') {
                    openShopWithFilter({ gender: cat.filterValue as GenderCategory });
                  } else if (cat.filterType === 'family') {
                    openShopWithFilter({ family: cat.filterValue as FragranceFamily });
                  } else {
                    openShopWithFilter({ collection: cat.filterValue as CollectionTag });
                  }
                }}
                className="group relative aspect-[4/3] overflow-hidden border border-white/10 hover:border-[#C9A45C]/60 bg-[#141418] text-left transition-all duration-300 cursor-pointer"
              >
                <img
                  src={cat.image}
                  alt={`${cat.title} luxury fragrance collection`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/95 via-[#0B0B0D]/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 space-y-1.5">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#C9A45C]">
                    {cat.accentLabel}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F2EB]">
                    {cat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#CFC9BE] line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold tracking-wider uppercase text-[#E2C588] group-hover:translate-x-1 transition-transform">
                    Explore →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCT CATALOG (4 desktop / 3 tablet / 2 mobile) */}
      <section className="py-16 lg:py-24 bg-[#0B0B0D] border-t border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C9A45C]">
                Signature Creations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5F2EB]">
                The Luruxe Collection
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openShopWithFilter({})}
              className="self-start sm:self-auto px-5 py-2.5 border border-[#C9A45C]/40 hover:border-[#C9A45C] text-xs font-semibold tracking-[0.14em] uppercase text-[#E2C588] transition-colors cursor-pointer"
            >
              Filter & Search All
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {perfumes.map((perfume) => (
              <ProductCard key={perfume.id} perfume={perfume} theme="dark" />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BEST SELLERS HORIZONTAL CAROUSEL */}
      <section className="py-16 lg:py-24 bg-[#141418] border-t border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C9A45C]">
                Client Favorites
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5F2EB]">
                Our Best Sellers
              </h2>
              <p className="text-sm sm:text-base text-[#A59F94]">
                Discover the fragrances our customers love most.
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel('left')}
                aria-label="Scroll best sellers left"
                className="w-11 h-11 border border-white/15 hover:border-[#C9A45C] flex items-center justify-center text-[#F5F2EB] hover:text-[#C9A45C] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('right')}
                aria-label="Scroll best sellers right"
                className="w-11 h-11 border border-white/15 hover:border-[#C9A45C] flex items-center justify-center text-[#F5F2EB] hover:text-[#C9A45C] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={bestSellersRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
          >
            {bestSellers.map((perfume) => (
              <div
                key={perfume.id}
                className="snap-start shrink-0 w-[230px] sm:w-[285px] bg-[#0B0B0D] border border-white/10 hover:border-[#C9A45C]/50 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => navigate('product', { productSlug: perfume.slug })}
                    className="relative aspect-[3/4] w-full overflow-hidden block cursor-pointer"
                  >
                    <img
                      src={perfume.image}
                      alt={perfume.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </button>
                  <div className="p-4 space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[#A59F94]">
                      <span>{perfume.category}</span>
                      <span className="inline-flex items-center gap-1 text-[#C9A45C] tabular-nums">
                        <Star className="w-3 h-3 fill-current" />
                        {perfume.rating.toFixed(1)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('product', { productSlug: perfume.slug })}
                      className="block w-full text-left cursor-pointer"
                    >
                      <h3 className="font-display text-xl font-semibold text-[#F5F2EB] hover:text-[#C9A45C] truncate">
                        {perfume.name}
                      </h3>
                    </button>
                    <p className="text-sm font-semibold text-[#E2C588] tabular-nums">
                      {formatIQD(perfume.priceIQD)}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4">
                  <button
                    type="button"
                    onClick={() => addToCart(perfume.id, '50ml', 1, true)}
                    className="w-full min-h-[42px] bg-[#1B1B21] hover:bg-[#C9A45C] text-[#F5F2EB] hover:text-[#0B0B0D] border border-white/10 hover:border-[#C9A45C] text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE FRAGRANCE FINDER */}
      <FragranceFinder />

      {/* 6. LUXURY COLLECTION EDITORIAL SECTION */}
      <section className="relative py-20 lg:py-32 bg-[#0B0B0D] overflow-hidden">
        <img
          src={STUDIO_ASSETS.atelierEditorial}
          alt="Dark luxury fragrance apothecary featuring oud wood, saffron, and crystal decanters"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/95 via-[#0B0B0D]/75 to-[#0B0B0D]/45" />

        <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl space-y-5">
            <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#C9A45C]">
              Privé & Oud Reserve
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F2EB] leading-tight text-balance">
              A Fragrance That Becomes Your Signature
            </h2>
            <p className="text-base text-[#D6D0C5] leading-relaxed">
              Discover carefully selected fragrances designed to express personality, confidence and individuality.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => openShopWithFilter({ collection: 'Niche Perfumes' })}
                className="min-h-[48px] px-8 py-3.5 bg-[#C9A45C] hover:bg-[#DFBE7D] text-[#0B0B0D] text-xs font-semibold tracking-[0.16em] uppercase inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ABOUT LURUXE (Warm Ivory Section) */}
      <section className="py-16 lg:py-24 bg-[#F7F3EC] text-[#141418]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="relative border border-[#C9A45C]/40 p-3 bg-white">
                <img
                  src={STUDIO_ASSETS.roseElegance}
                  alt="Luruxe Perfume crystal bottle sculpted on warm travertine"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="w-14 h-px bg-[#C9A45C]" />
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#9A7836]">
                Maison Luruxe
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#141418]">
                The Art of Fragrance
              </h2>
              <p className="text-base text-[#4A443C] leading-relaxed">
                Luruxe is dedicated to helping discerning customers discover extraordinary fragrances for everyday moments, milestone celebrations, and personal expression. Each composition balances rare Middle Eastern resins with timeless European perfumery craft.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-[#141418]/12">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-[#141418] tabular-nums">
                    24%
                  </p>
                  <p className="text-xs text-[#6A6359]">Extrait Oil Density</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-[#141418] tabular-nums">
                    12h+
                  </p>
                  <p className="text-xs text-[#6A6359]">Skin Longevity</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-[#141418] tabular-nums">
                    7 Cities
                  </p>
                  <p className="text-xs text-[#6A6359]">Direct Courier Iraq</p>
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#141418] hover:text-[#9A7836] border-b border-[#141418] hover:border-[#9A7836] pb-1 transition-colors cursor-pointer"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SPECIAL OFFER WITH LIVE COUNTDOWN */}
      <section className="py-16 lg:py-20 bg-[#121216] border-y border-[#C9A45C]/30">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B0B0D] border border-[#C9A45C]/35 p-6 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center lg:text-left max-w-xl">
              <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#C9A45C]">
                Limited Offer
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5F2EB]">
                Up to 20% OFF Selected Fragrances
              </h2>
              <p className="text-sm sm:text-base text-[#A59F94]">
                Find your next signature scent before the seasonal archive offer concludes.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
              <div className="grid grid-cols-4 gap-2 sm:gap-2.5 text-center">
                {[
                  { label: 'Days', value: countdown.days },
                  { label: 'Hours', value: countdown.hours },
                  { label: 'Mins', value: countdown.minutes },
                  { label: 'Secs', value: countdown.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="w-15 sm:w-[70px] py-2.5 bg-[#141418] border border-white/10"
                  >
                    <p className="font-display text-xl sm:text-2xl font-semibold text-[#E2C588] tabular-nums">
                      {unit.value}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-[#888278]">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => openShopWithFilter({ dealsOnly: true })}
                className="min-h-[48px] px-8 py-3.5 bg-[#C9A45C] hover:bg-[#DFBE7D] text-[#0B0B0D] text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap transition-colors cursor-pointer"
              >
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. KURDISTAN & IRAQ DELIVERY SECTION */}
      <DeliveryIraqSection />

      {/* 10. CUSTOMER REVIEWS (Warm Ivory Section) */}
      <section className="py-16 lg:py-24 bg-[#F7F3EC] text-[#141418] border-t border-[#141418]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#9A7836]">
              Verified Client Impressions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#141418]">
              Loved by Fragrance Enthusiasts
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CUSTOMER_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="bg-white border border-[#141418]/10 p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-0.5 text-[#C9A45C]">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-[#2E2A25] leading-relaxed">
                    “{review.comment}”
                  </p>
                </div>

                <div className="pt-4 border-t border-[#141418]/10 text-xs">
                  <p className="font-semibold text-[#141418]">{review.customerName}</p>
                  <p className="text-[#6A6359] mt-0.5">
                    {review.city} · {review.perfumeName}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
