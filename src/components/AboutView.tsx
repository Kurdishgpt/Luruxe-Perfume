import { useState } from 'react';
import { ArrowRight, ChevronDown, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_ASSETS } from '../data/perfumes';
import { useStore } from '../context/StoreContext';

const FAQS = [
  {
    q: 'Are all Luruxe Perfume fragrances high-concentration Extrait de Parfum?',
    a: 'Yes. Every signature Luruxe bottle is formulated at 20% to 26% pure aromatic oil concentration for 8 to 14+ hours of refined skin longevity.',
  },
  {
    q: 'How long does delivery take in Erbil, Sulaymaniyah, Duhok, and Baghdad?',
    a: 'Orders inside Erbil arrive the same day within 3 to 6 hours. Sulaymaniyah and Duhok arrive the next day, while Baghdad, Kirkuk, Mosul, and Basra arrive within 1 to 3 business days.',
  },
  {
    q: 'Can I pay Cash on Delivery (IQD)?',
    a: 'Yes. Cash on Delivery in Iraqi Dinar is supported across every city we serve, alongside card checkout.',
  },
  {
    q: 'How should I store my luxury perfume in warm Iraqi summers?',
    a: 'Store your flacon upright away from direct sunlight and heat. All Luruxe couriers transport parcels in insulated thermal sleeves to preserve delicate top notes.',
  },
];

export function AboutView() {
  const { openShopWithFilter, navigate, showToast } = useStore();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#0B0B0D] text-[#F5F2EB] pt-16">
      {/* Editorial Story Hero */}
      <section className="relative py-20 lg:py-28 overflow-hidden border-b border-white/10">
        <img
          src={STUDIO_ASSETS.atelierEditorial}
          alt="Luruxe Perfume atelier ingredients"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/80 to-[#0B0B0D]/70" />

        <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#C9A45C]">
            Maison Luruxe · Est. Erbil
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-balance">
            The Art of Fragrance
          </h1>
          <p className="text-base sm:text-lg text-[#CFC9BE] max-w-2xl mx-auto leading-relaxed">
            Born from a passion for both timeless Middle Eastern resin heritage and crisp contemporary perfumery, Luruxe creates signature scents for everyday rituals and unforgettable evenings.
          </p>
        </div>
      </section>

      {/* Warm Ivory Craftsmanship Section */}
      <section className="py-20 bg-[#F7F3EC] text-[#141418]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <img
              src={STUDIO_ASSETS.velvetBottle}
              alt="Luruxe Velvet luxury perfume flacon"
              referrerPolicy="no-referrer"
              className="w-full aspect-[3/4] object-cover border border-[#C9A45C]/40"
            />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <div className="w-12 h-px bg-[#C9A45C]" />
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              Crafted for Presence, Bottled Without Compromise
            </h2>
            <p className="text-base text-[#4A443C] leading-relaxed">
              Every Luruxe flacon begins with hand-selected raw botanicals: Calabrian bergamot, Iranian saffron, Damask rose, Madagascar vanilla, and aged agarwood oud. Macerated patiently in small batches, our fragrances unfold smoothly from first spray to golden dry-down.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div className="bg-white border border-[#141418]/10 p-5 space-y-1.5">
                <h3 className="font-display text-xl font-semibold">Architectural Glass</h3>
                <p className="text-xs text-[#5A534A] leading-relaxed">
                  Heavyweight smoked crystal flacons topped with brushed brass collars designed to grace any dressing table.
                </p>
              </div>
              <div className="bg-white border border-[#141418]/10 p-5 space-y-1.5">
                <h3 className="font-display text-xl font-semibold">Kurdistan & Iraq Care</h3>
                <p className="text-xs text-[#5A534A] leading-relaxed">
                  Climate-protected courier dispatch from Erbil so your fragrance arrives immaculate across all provinces.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => openShopWithFilter({})}
                className="px-7 py-3.5 bg-[#141418] hover:bg-[#C9A45C] text-[#F5F2EB] hover:text-[#0B0B0D] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Shop Fragrances</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('finder')}
                className="px-7 py-3.5 border border-[#141418]/25 text-xs font-semibold uppercase tracking-wider hover:border-[#141418] cursor-pointer"
              >
                Take Scent Finder
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq-section" className="py-20 bg-[#0B0B0D] border-t border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C9A45C]">Client Guidance</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer"
                  >
                    <span className="font-display text-xl text-[#F5F2EB]">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C9A45C] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm text-[#A59F94] leading-relaxed">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Boutique Concierge */}
      <section
        id="contact-concierge"
        className="py-16 bg-[#141418] border-t border-white/10"
      >
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#0B0B0D] border border-white/10 p-6 space-y-2">
            <MapPin className="w-5 h-5 text-[#C9A45C]" />
            <h3 className="font-display text-xl font-semibold">Erbil Flagship</h3>
            <p className="text-xs text-[#A59F94]">
              Empire World Promenade, Villa Avenue, Erbil, Kurdistan Region
            </p>
          </div>
          <div className="bg-[#0B0B0D] border border-white/10 p-6 space-y-2">
            <Phone className="w-5 h-5 text-[#C9A45C]" />
            <h3 className="font-display text-xl font-semibold">Concierge Desk</h3>
            <p className="text-xs text-[#A59F94]">Daily 10:00 – 22:00 · 0751 547 5970</p>
          </div>
          <div className="bg-[#0B0B0D] border border-white/10 p-6 space-y-2">
            <MessageCircle className="w-5 h-5 text-[#C9A45C]" />
            <h3 className="font-display text-xl font-semibold">Private Scent Advice</h3>
            <button
              type="button"
              onClick={() => showToast('WhatsApp Fragrance Specialist: 0751 547 5970')}
              className="text-xs text-[#C9A45C] hover:underline cursor-pointer"
            >
              Message on WhatsApp (0751 547 5970) →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
