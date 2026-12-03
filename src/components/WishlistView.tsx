import { Heart, ShoppingBag, Star, Trash2 } from 'lucide-react';
import { formatIQD } from '../data/perfumes';
import { useStore } from '../context/StoreContext';

export function WishlistView() {
  const { perfumes, wishlist, toggleWishlist, addToCart, navigate, openShopWithFilter } =
    useStore();

  const savedPerfumes = perfumes.filter((p) => wishlist.includes(p.id));

  return (
    <section className="min-h-screen bg-[#0B0B0D] text-[#F5F2EB] pt-24 pb-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-8 border-b border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C9A45C]">
              Personal Curation
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F2EB]">
              Your Wishlist
            </h1>
          </div>
          <span className="text-xs text-[#A59F94] tabular-nums">
            {savedPerfumes.length} {savedPerfumes.length === 1 ? 'fragrance' : 'fragrances'} saved
          </span>
        </div>

        {savedPerfumes.length === 0 ? (
          <div className="mt-12 bg-[#141418] border border-white/10 p-10 sm:p-14 text-center space-y-4">
            <Heart className="w-8 h-8 text-[#C9A45C] mx-auto" />
            <h2 className="font-display text-2xl sm:text-3xl text-[#F5F2EB]">
              Your wishlist is waiting for a signature scent.
            </h2>
            <p className="text-sm text-[#A59F94] max-w-md mx-auto">
              Tap the heart icon on any fragrance to curate your personal collection or save gifts for special occasions.
            </p>
            <button
              type="button"
              onClick={() => openShopWithFilter({})}
              className="px-7 py-3 bg-[#C9A45C] hover:bg-[#DFBE7D] text-[#0B0B0D] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
            >
              Explore Fragrances
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {savedPerfumes.map((perfume) => (
              <article
                key={perfume.id}
                className="bg-[#141418] border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => navigate('product', { productSlug: perfume.slug })}
                    aria-label={`View ${perfume.name}`}
                    className="block w-full aspect-[3/4] overflow-hidden cursor-pointer"
                  >
                    <img
                      src={perfume.image}
                      alt={perfume.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </button>
                  <div className="p-3.5 sm:p-4 space-y-1.5">
                    <p className="text-[11px] uppercase tracking-wider text-[#A59F94]">
                      {perfume.brand} · {perfume.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('product', { productSlug: perfume.slug })}
                      className="block w-full text-left cursor-pointer"
                    >
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F5F2EB] hover:text-[#C9A45C] truncate">
                        {perfume.name}
                      </h3>
                    </button>
                    <div className="flex items-center gap-1.5 text-xs text-[#C9A45C]">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="tabular-nums">{perfume.rating.toFixed(1)}</span>
                    </div>
                    <p className="text-sm font-semibold text-[#E2C588] pt-1 tabular-nums">
                      {formatIQD(perfume.priceIQD)}
                    </p>
                  </div>
                </div>

                <div className="p-3.5 sm:p-4 pt-0 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(perfume.id, '50ml', 1, true);
                      toggleWishlist(perfume.id);
                    }}
                    className="flex-1 min-h-[42px] bg-[#C9A45C] hover:bg-[#DFBE7D] text-[#0B0B0D] text-[11px] sm:text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                    <span>Move to Cart</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(perfume.id)}
                    aria-label={`Remove ${perfume.name} from wishlist`}
                    className="min-h-[42px] min-w-[42px] border border-white/15 hover:border-rose-400 text-[#A59F94] hover:text-rose-400 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
