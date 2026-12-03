import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { formatIQD } from '../data/perfumes';
import { useStore } from '../context/StoreContext';

export function SearchModal() {
  const { perfumes, searchOpen, setSearchOpen, navigate, openShopWithFilter } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, setSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return perfumes.slice(0, 4);
    return perfumes.filter((p) => {
      const hay = [
        p.name,
        p.brand,
        p.category,
        p.shortDescription,
        p.specs.family,
        ...p.collections,
        ...p.notes.top,
        ...p.notes.heart,
        ...p.notes.base,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [perfumes, query]);

  if (!searchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openShopWithFilter({ search: query });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search fragrances"
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-24 px-4"
    >
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={() => setSearchOpen(false)}
      />

      <div className="relative w-full max-w-3xl bg-[#111115] text-[#F5F2EB] border border-[#C9A45C]/30 shadow-2xl overflow-hidden">
        <form onSubmit={handleSubmit} className="flex items-center border-b border-white/10 px-4 sm:px-6">
          <Search className="w-5 h-5 text-[#C9A45C] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            aria-label="Search perfumes, brands or fragrance notes"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search perfumes, brands or fragrance notes..."
            className="w-full py-4 px-3.5 bg-transparent text-sm sm:text-base text-[#F5F2EB] placeholder:text-[#888278] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-[#A59F94] hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        {/* Quick Note Suggestions */}
        <div className="px-4 sm:px-6 py-3 bg-[#0B0B0D]/60 border-b border-white/5 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#888278]">Popular Notes:</span>
          {['Oud', 'Bergamot', 'Rose', 'Vanilla', 'Saffron', 'Leather'].map((note) => (
            <button
              key={note}
              type="button"
              onClick={() => setQuery(note)}
              className="px-2.5 py-1 bg-[#1B1B21] hover:bg-[#C9A45C] text-[#E7E2D8] hover:text-[#0B0B0D] transition-colors cursor-pointer"
            >
              {note}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto p-4 sm:p-6 space-y-3">
          {matches.length === 0 ? (
            <div className="py-8 text-center space-y-2">
              <p className="font-display text-2xl text-[#F5F2EB]">
                No products found
              </p>
              <p className="text-xs text-[#A59F94]">
                No fragrances match “{query}”. Try searching by note (Oud, Vanilla, Rose) or category (Men, Women, Unisex).
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {matches.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => navigate('product', { productSlug: p.slug })}
                  className="flex items-center gap-3.5 p-2.5 bg-[#141418] hover:bg-[#1B1B21] border border-white/10 hover:border-[#C9A45C]/50 text-left transition-colors cursor-pointer"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-18 object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-wider text-[#C9A45C]">
                      {p.brand} · {p.category}
                    </p>
                    <p className="font-display text-lg font-semibold text-[#F5F2EB] truncate">
                      {p.name}
                    </p>
                    <p className="text-xs text-[#A59F94] truncate">
                      {p.shortDescription.replace(/,\s*/g, ' • ')}
                    </p>
                    <p className="text-xs font-semibold text-[#E2C588] mt-1 tabular-nums">
                      {formatIQD(p.priceIQD)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="px-4 sm:px-6 py-3.5 bg-[#0B0B0D] border-t border-white/10 flex items-center justify-between">
          <span className="text-xs text-[#888278] tabular-nums">
            {matches.length} matching fragrances
          </span>
          <button
            type="button"
            onClick={() => openShopWithFilter({ search: query })}
            className="text-xs font-semibold uppercase tracking-wider text-[#C9A45C] hover:text-[#DFBE7D] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Open Full Filter Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
