import { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { FRAGRANCE_FAMILIES, formatIQD } from '../data/perfumes';
import { useStore } from '../context/StoreContext';
import { BottleSize, CollectionTag, FragranceFamily, GenderCategory } from '../types/perfume';
import { ProductCard } from './ProductCard';

export function ShopView() {
  const { perfumes, filters, updateFilters, resetFilters } = useStore();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileFiltersOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileFiltersOpen]);

  const brands = useMemo(
    () => Array.from(new Set(perfumes.map((p) => p.brand))),
    [perfumes]
  );

  const filteredPerfumes = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    const list = perfumes.filter((p) => {
      if (q) {
        const hay = [
          p.name,
          p.brand,
          p.category,
          p.shortDescription,
          p.description,
          p.specs.family,
          ...p.collections,
          ...p.notes.top,
          ...p.notes.heart,
          ...p.notes.base,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (filters.gender !== 'All' && p.category !== filters.gender) return false;
      if (filters.collection !== 'All' && !p.collections.includes(filters.collection)) return false;
      if (filters.family !== 'All' && p.specs.family !== filters.family) return false;
      if (filters.brand !== 'All' && p.brand !== filters.brand) return false;
      if (
        filters.size !== 'All' &&
        !p.sizes.some((s) => s.size === filters.size && s.inStock)
      ) {
        return false;
      }
      if (p.rating < filters.minRating) return false;
      if (p.priceIQD > filters.maxPriceIQD) return false;
      if (filters.dealsOnly && !p.discountPercent) return false;

      return true;
    });

    const sorted = [...list];
    if (filters.sortBy === 'newest') {
      sorted.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    }
    if (filters.sortBy === 'price-asc') sorted.sort((a, b) => a.priceIQD - b.priceIQD);
    if (filters.sortBy === 'price-desc') sorted.sort((a, b) => b.priceIQD - a.priceIQD);
    if (filters.sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [perfumes, filters]);

  const filterPanelContent = (
    <div className="space-y-6 text-sm">
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C9A45C]">
          Refine Selection
        </span>
        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1 text-xs text-[#A59F94] hover:text-[#F5F2EB] cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Gender */}
      <div className="space-y-2.5">
        <p className="text-xs uppercase tracking-wider text-[#A59F94]">Gender</p>
        <div className="flex flex-wrap gap-2">
          {(['All', 'Men', 'Women', 'Unisex'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => updateFilters({ gender: g as 'All' | GenderCategory })}
              className={`px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                filters.gender === g
                  ? 'bg-[#C9A45C] text-[#0B0B0D] font-semibold'
                  : 'bg-[#1B1B21] text-[#E7E2D8] hover:border-[#C9A45C] border border-white/10'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Category / Collection */}
      <div className="space-y-2.5">
        <p className="text-xs uppercase tracking-wider text-[#A59F94]">Category</p>
        <div className="flex flex-col gap-1.5">
          {(['All', 'Niche Perfumes', 'Best Sellers', 'New Arrivals'] as const).map((col) => (
            <button
              key={col}
              type="button"
              onClick={() => updateFilters({ collection: col as 'All' | CollectionTag })}
              className={`text-left px-3 py-2 text-xs transition-colors cursor-pointer ${
                filters.collection === col
                  ? 'bg-[#C9A45C]/15 text-[#E2C588] border border-[#C9A45C]/50'
                  : 'text-[#CFC9BE] hover:text-white border border-transparent'
              }`}
            >
              {col}
            </button>
          ))}
        </div>
      </div>

      {/* Fragrance Family */}
      <div className="space-y-2.5">
        <p className="text-xs uppercase tracking-wider text-[#A59F94]">Fragrance Family</p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => updateFilters({ family: 'All' })}
            className={`px-2.5 py-1.5 text-xs cursor-pointer ${
              filters.family === 'All'
                ? 'bg-[#C9A45C] text-[#0B0B0D] font-semibold'
                : 'bg-[#1B1B21] text-[#CFC9BE] border border-white/10'
            }`}
          >
            All
          </button>
          {FRAGRANCE_FAMILIES.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => updateFilters({ family: f.id as FragranceFamily })}
              className={`px-2.5 py-1.5 text-xs cursor-pointer ${
                filters.family === f.id
                  ? 'bg-[#C9A45C] text-[#0B0B0D] font-semibold'
                  : 'bg-[#1B1B21] text-[#CFC9BE] border border-white/10'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div className="space-y-2">
        <label htmlFor="shop-brand-filter" className="block text-xs uppercase tracking-wider text-[#A59F94]">
          Brand
        </label>
        <select
          id="shop-brand-filter"
          value={filters.brand}
          onChange={(e) => updateFilters({ brand: e.target.value })}
          className="w-full bg-[#1B1B21] border border-white/15 px-3 py-2 text-xs text-[#F5F2EB] focus:border-[#C9A45C] focus:outline-none"
        >
          <option value="All">All Luruxe Houses</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {/* Bottle Size */}
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wider text-[#A59F94]">Size</p>
        <div className="flex flex-wrap gap-2">
          {(['All', '30ml', '50ml', '100ml'] as const).map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => updateFilters({ size: size as 'All' | BottleSize })}
              className={`px-3 py-1.5 text-xs tabular-nums cursor-pointer ${
                filters.size === size
                  ? 'bg-[#C9A45C] text-[#0B0B0D] font-semibold'
                  : 'bg-[#1B1B21] text-[#CFC9BE] border border-white/10'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wider text-[#A59F94]">Rating</p>
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Any', val: 0 },
            { label: '4.5+', val: 4.5 },
            { label: '4.8+', val: 4.8 },
            { label: '4.9+', val: 4.9 },
          ].map((r) => (
            <button
              key={r.label}
              type="button"
              onClick={() => updateFilters({ minRating: r.val })}
              className={`px-3 py-1.5 text-xs tabular-nums cursor-pointer ${
                filters.minRating === r.val
                  ? 'bg-[#C9A45C] text-[#0B0B0D] font-semibold'
                  : 'bg-[#1B1B21] text-[#CFC9BE] border border-white/10'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Max Price */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="shop-price-slider" className="uppercase tracking-wider text-[#A59F94]">
            Max Price
          </label>
          <span className="text-[#E2C588] font-medium tabular-nums">
            {formatIQD(filters.maxPriceIQD)}
          </span>
        </div>
        <input
          id="shop-price-slider"
          type="range"
          min={35000}
          max={120000}
          step={5000}
          value={filters.maxPriceIQD}
          onChange={(e) => updateFilters({ maxPriceIQD: Number(e.target.value) })}
          className="w-full accent-[#C9A45C] cursor-pointer"
        />
      </div>

      {/* Special Offers Only */}
      <label className="flex items-center justify-between pt-2 border-t border-white/10 cursor-pointer">
        <span className="text-xs text-[#E7E2D8]">Special Offers Only</span>
        <input
          type="checkbox"
          checked={filters.dealsOnly}
          onChange={(e) => updateFilters({ dealsOnly: e.target.checked })}
          className="w-4 h-4 accent-[#C9A45C]"
        />
      </label>
    </div>
  );

  const headingTitle =
    filters.family !== 'All'
      ? `${filters.family} Fragrances`
      : filters.collection !== 'All'
      ? filters.collection
      : filters.gender !== 'All'
      ? `${filters.gender} Fragrances`
      : 'Shop All Fragrances';

  return (
    <section className="min-h-screen bg-[#0B0B0D] text-[#F5F2EB] pt-24 pb-20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Search */}
        <div className="pb-8 border-b border-white/10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C9A45C]">
                Luruxe Fragrance Vault
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F2EB]">
                {headingTitle}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden min-h-[42px] px-4 border border-white/15 text-xs uppercase tracking-wider inline-flex items-center gap-2 text-[#F5F2EB] cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#C9A45C]" />
                <span>Filters</span>
              </button>

              <select
                value={filters.sortBy}
                onChange={(e) =>
                  updateFilters({
                    sortBy: e.target.value as
                      | 'featured'
                      | 'newest'
                      | 'price-asc'
                      | 'price-desc'
                      | 'rating',
                  })
                }
                aria-label="Sort fragrances"
                className="min-h-[42px] bg-[#141418] border border-white/15 px-3.5 py-2 text-xs text-[#F5F2EB] focus:border-[#C9A45C] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="newest">Sort: Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Best Rated</option>
              </select>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative max-w-2xl">
            <Search className="w-4 h-4 text-[#C9A45C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              aria-label="Search perfumes, brands or fragrance notes"
              value={filters.search}
              onChange={(e) => updateFilters({ search: e.target.value })}
              placeholder="Search perfumes, brands or fragrance notes..."
              className="w-full min-h-[48px] bg-[#141418] border border-white/15 focus:border-[#C9A45C] pl-11 pr-10 py-3 text-sm text-[#F5F2EB] placeholder:text-[#888278] focus:outline-none"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => updateFilters({ search: '' })}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A59F94] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Main Split: Sidebar Filters + Grid */}
        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 bg-[#141418] border border-white/10 p-6">
              {filterPanelContent}
            </div>
          </aside>

          <div className="lg:col-span-9 space-y-6">
            <div className="flex items-center justify-between text-xs text-[#A59F94]">
              <span className="tabular-nums">
                Showing {filteredPerfumes.length} of {perfumes.length} fragrances
              </span>
              {(filters.gender !== 'All' ||
                filters.collection !== 'All' ||
                filters.family !== 'All' ||
                filters.brand !== 'All' ||
                filters.size !== 'All' ||
                filters.minRating > 0 ||
                filters.dealsOnly ||
                filters.search) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[#C9A45C] hover:underline cursor-pointer"
                >
                  Clear All Filters
                </button>
              )}
            </div>

            {filteredPerfumes.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
                {filteredPerfumes.map((perfume) => (
                  <ProductCard key={perfume.id} perfume={perfume} theme="dark" />
                ))}
              </div>
            ) : (
              <div className="bg-[#141418] border border-white/10 p-12 text-center space-y-4">
                <p className="font-display text-2xl sm:text-3xl text-[#F5F2EB]">
                  No products found
                </p>
                <p className="text-sm text-[#A59F94] max-w-md mx-auto">
                  No fragrances matched your current search or filters. Try searching a note such as Bergamot, Oud, or Vanilla.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-3 bg-[#C9A45C] hover:bg-[#DFBE7D] text-[#0B0B0D] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter fragrances"
          className="fixed inset-0 z-50 lg:hidden"
        >
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 w-[86%] max-w-sm bg-[#141418] border-l border-white/10 p-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
              <span className="font-display text-xl font-semibold text-[#F5F2EB]">
                Filter Fragrances
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#E7E2D8] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterPanelContent}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full min-h-[46px] bg-[#C9A45C] text-[#0B0B0D] text-xs font-semibold uppercase tracking-wider cursor-pointer"
            >
              Show {filteredPerfumes.length} Fragrances
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
