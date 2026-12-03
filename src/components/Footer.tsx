import { Instagram, MessageCircle, Phone, Share2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Footer() {
  const { navigate, openShopWithFilter, showToast } = useStore();

  return (
    <footer className="bg-[#0B0B0D] text-[#E7E2D8] border-t border-white/10 pb-20 lg:pb-0">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-display text-2xl font-semibold tracking-[0.18em] text-[#F5F2EB] cursor-pointer"
            >
              LURUXE PERFUME
            </button>
            <p className="text-sm text-[#A59F94] leading-relaxed max-w-sm">
              Haute parfumerie curated for timeless presence, intimate memories, and effortless expression across the Kurdistan Region and Iraq.
            </p>
            <p className="text-xs text-[#C9A45C] tracking-wider">
              Empire World Boutique · Erbil · Kurdistan Region
            </p>
          </div>

          {/* Shop Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-base font-semibold tracking-wider text-[#F5F2EB]">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A59F94]">
              <li>
                <button
                  type="button"
                  onClick={() => openShopWithFilter({ gender: 'Men' })}
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Men
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openShopWithFilter({ gender: 'Women' })}
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Women
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openShopWithFilter({ gender: 'Unisex' })}
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Unisex
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openShopWithFilter({ collection: 'Best Sellers' })}
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Best Sellers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openShopWithFilter({ collection: 'New Arrivals' })}
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  New Arrivals
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-base font-semibold tracking-wider text-[#F5F2EB]">
              Customer Service
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A59F94]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about', { sectionId: 'contact-concierge' })}
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('home', { sectionId: 'delivery-iraq' })}
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Delivery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    showToast('Unopened bottles may be exchanged or returned within 7 days across Iraq.')
                  }
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Returns
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about', { sectionId: 'faq-section' })}
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* About Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-base font-semibold tracking-wider text-[#F5F2EB]">
              About
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A59F94]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('finder')}
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Fragrance Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    showToast('Your personal delivery and order details remain strictly confidential.')
                  }
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    showToast('All Luruxe fragrances are authentic extrait formulations priced in IQD.')
                  }
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Terms
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-base font-semibold tracking-wider text-[#F5F2EB]">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A59F94]">
              <li>
                <button
                  type="button"
                  onClick={() => showToast('WhatsApp Concierge: 0751 547 5970')}
                  className="inline-flex items-center gap-2 hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#C9A45C]" />
                  <span>WhatsApp · 0751 547 5970</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => showToast('Boutique Desk: 0751 547 5970')}
                  className="inline-flex items-center gap-2 hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-[#C9A45C]" />
                  <span>0751 547 5970</span>
                </button>
              </li>
              <li className="pt-2 flex items-center gap-3">
                {[
                  { name: 'Instagram', handle: '@luruxeperfume' },
                  { name: 'TikTok', handle: '@luruxeperfume' },
                  { name: 'Facebook', handle: 'Luruxe Perfume Iraq' },
                ].map((social) => (
                  <button
                    key={social.name}
                    type="button"
                    aria-label={social.name}
                    onClick={() => showToast(`${social.name}: ${social.handle}`)}
                    className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#E7E2D8] hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors cursor-pointer"
                  >
                    {social.name === 'Instagram' ? (
                      <Instagram className="w-4 h-4" />
                    ) : social.name === 'TikTok' ? (
                      <Share2 className="w-4 h-4" />
                    ) : (
                      <span className="text-xs font-semibold">f</span>
                    )}
                  </button>
                ))}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#888278]">
          <span>© 2026 Luruxe Perfume. All rights reserved.</span>
          <span>Cash on Delivery & Card Accepted · Kurdistan Region & All Iraq (IQD)</span>
        </div>
      </div>
    </footer>
  );
}
