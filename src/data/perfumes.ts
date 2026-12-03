import {
  CollectionTag,
  CustomerReview,
  DeliveryCity,
  FragranceFamily,
  GenderCategory,
  Perfume,
} from '../types/perfume';

// Generated luxury studio photography assets — easy to swap with CDN/CMS URLs later
export const STUDIO_ASSETS = {
  heroObsidian: '/src/assets/images/luruxe_hero_obsidian_1796304711025.jpg',
  noirFlacon: '/src/assets/images/perfume_noir_flacon_1796304711374.jpg',
  roseElegance: '/src/assets/images/perfume_rose_elegance_1796304711706.jpg',
  oudRoyale: '/src/assets/images/perfume_oud_royale_1796304711802.jpg',
  velvetBottle: '/src/assets/images/perfume_velvet_bottle_1796304711483.jpg',
  atelierEditorial: '/src/assets/images/luruxe_atelier_editorial_1796304712205.jpg',
} as const;

export function formatIQD(amount: number): string {
  return `${Math.round(amount).toLocaleString('en-US')} IQD`;
}

export const PERFUMES: Perfume[] = [
  {
    id: 'luruxe-noir',
    slug: 'luruxe-noir',
    brand: 'Luruxe Privé',
    name: 'Luruxe Noir',
    category: 'Men',
    collections: ['Best Sellers', 'Niche Perfumes'],
    shortDescription: 'Bergamot, Amber, Cedarwood',
    description:
      'An architectural evening signature opening with crisp Calabrian bergamot before settling into smoky amber resin and aged Atlas cedarwood. Crafted for commanding presence after dusk.',
    rating: 4.9,
    reviewCount: 142,
    priceIQD: 45000,
    sizes: [
      { size: '30ml', priceIQD: 30000, inStock: true },
      { size: '50ml', priceIQD: 45000, inStock: true },
      { size: '100ml', priceIQD: 68000, inStock: true },
    ],
    notes: {
      top: ['Bergamot', 'Black Pepper', 'Elemi'],
      heart: ['Labdanum', 'Lavender', 'Nutmeg'],
      base: ['Amber', 'Cedarwood', 'Smoked Vetiver'],
    },
    specs: {
      longevity: '10–12 Hours',
      sillage: 'Strong Projection',
      family: 'Woody',
      gender: 'Men',
      season: 'Autumn / Winter',
      bestTime: 'Evening & Formal Occasions',
    },
    image: STUDIO_ASSETS.noirFlacon,
    gallery: [
      {
        url: STUDIO_ASSETS.noirFlacon,
        alt: 'Luruxe Noir matte black faceted flacon on dark slate',
        caption: 'Signature 50ml Obsidian Flacon',
      },
      {
        url: STUDIO_ASSETS.heroObsidian,
        alt: 'Luruxe Noir amber glass refraction on black marble',
        caption: 'Light & Glass Craftsmanship',
        toneClass: 'contrast-105 brightness-95',
      },
      {
        url: STUDIO_ASSETS.atelierEditorial,
        alt: 'Luruxe Noir raw wood and saffron apothecary table',
        caption: 'Raw Botanical Extraction',
      },
    ],
    isBestSeller: true,
    isNiche: true,
  },
  {
    id: 'luruxe-rose-elegance',
    slug: 'luruxe-rose-elegance',
    brand: 'Luruxe Atelier',
    name: 'Luruxe Rose Élégance',
    category: 'Women',
    collections: ['Best Sellers', 'New Arrivals'],
    shortDescription: 'Rose, Jasmine, Vanilla',
    description:
      'Velvety Damask rose petals layered over sunlit white jasmine and whipped Madagascar vanilla. A timeless, luminous floral signature wrapped in warm silk.',
    rating: 4.9,
    reviewCount: 186,
    priceIQD: 50000,
    oldPriceIQD: 60000,
    discountPercent: 17,
    sizes: [
      { size: '30ml', priceIQD: 34000, oldPriceIQD: 40000, inStock: true },
      { size: '50ml', priceIQD: 50000, oldPriceIQD: 60000, inStock: true },
      { size: '100ml', priceIQD: 76000, oldPriceIQD: 92000, inStock: true },
    ],
    notes: {
      top: ['Pink Grapefruit', 'Lychee', 'Citrus Blossom'],
      heart: ['Damask Rose', 'Jasmine Sambac', 'Peony'],
      base: ['Madagascar Vanilla', 'White Musk', 'Cashmere Wood'],
    },
    specs: {
      longevity: '8–10 Hours',
      sillage: 'Moderate to Strong',
      family: 'Floral',
      gender: 'Women',
      season: 'Spring / All Season',
      bestTime: 'Daytime & Romantic Evenings',
    },
    image: STUDIO_ASSETS.roseElegance,
    gallery: [
      {
        url: STUDIO_ASSETS.roseElegance,
        alt: 'Luruxe Rose Élégance crystal flacon on warm travertine stone',
        caption: 'Cut Crystal Edition',
      },
      {
        url: STUDIO_ASSETS.velvetBottle,
        alt: 'Luruxe Rose Élégance boutique gallery display',
        caption: 'Boutique Presentation',
        toneClass: 'brightness-105 saturate-90',
      },
      {
        url: STUDIO_ASSETS.atelierEditorial,
        alt: 'Luruxe floral and resin essence atelier',
        caption: 'Atelier Reserve Ingredients',
      },
    ],
    isBestSeller: true,
    isNewArrival: true,
  },
  {
    id: 'luruxe-oud-royale',
    slug: 'luruxe-oud-royale',
    brand: 'Luruxe Oud House',
    name: 'Luruxe Oud Royale',
    category: 'Unisex',
    collections: ['Niche Perfumes', 'Best Sellers'],
    shortDescription: 'Oud, Saffron, Amber',
    description:
      'Rare aged agarwood infused with crimson Iranian saffron and liquid golden amber. Deeply resonant, refined, and crafted for connoisseurs of Middle Eastern haute parfumerie.',
    rating: 5.0,
    reviewCount: 214,
    priceIQD: 65000,
    oldPriceIQD: 80000,
    discountPercent: 19,
    sizes: [
      { size: '30ml', priceIQD: 45000, oldPriceIQD: 55000, inStock: true },
      { size: '50ml', priceIQD: 65000, oldPriceIQD: 80000, inStock: true },
      { size: '100ml', priceIQD: 98000, oldPriceIQD: 120000, inStock: true },
    ],
    notes: {
      top: ['Saffron', 'Bergamot', 'Cardamom'],
      heart: ['Turkish Rose', 'Agarwood', 'Incense'],
      base: ['Royal Oud', 'Amber', 'Sandalwood'],
    },
    specs: {
      longevity: '14+ Hours',
      sillage: 'Enveloping Royal Trail',
      family: 'Oud',
      gender: 'Unisex',
      season: 'Autumn / Winter / Celebrations',
      bestTime: 'Evening & Special Gatherings',
    },
    image: STUDIO_ASSETS.oudRoyale,
    gallery: [
      {
        url: STUDIO_ASSETS.oudRoyale,
        alt: 'Luruxe Oud Royale amber glass bottle with sculpted bronze cap',
        caption: 'Hand-Poured Extrait Bottle',
      },
      {
        url: STUDIO_ASSETS.atelierEditorial,
        alt: 'Raw agarwood chips and saffron threads in brass vessel',
        caption: 'Aged Oud & Saffron Infusion',
      },
      {
        url: STUDIO_ASSETS.heroObsidian,
        alt: 'Luruxe Oud Royale dark obsidian marble pedestal',
        caption: 'Collector Showcase',
      },
    ],
    isBestSeller: true,
    isNiche: true,
  },
  {
    id: 'luruxe-velvet',
    slug: 'luruxe-velvet',
    brand: 'Luruxe Atelier',
    name: 'Luruxe Velvet',
    category: 'Women',
    collections: ['Best Sellers', 'Niche Perfumes'],
    shortDescription: 'Vanilla, Musk, Sandalwood',
    description:
      'Sensual skin-warmth woven from roasted bourbon vanilla pod, creamy Mysore sandalwood, and velvety musk. Softly addictive with an unmistakable golden dry-down.',
    rating: 4.8,
    reviewCount: 119,
    priceIQD: 48000,
    oldPriceIQD: 58000,
    discountPercent: 17,
    sizes: [
      { size: '30ml', priceIQD: 32000, oldPriceIQD: 38000, inStock: true },
      { size: '50ml', priceIQD: 48000, oldPriceIQD: 58000, inStock: true },
      { size: '100ml', priceIQD: 74000, oldPriceIQD: 89000, inStock: true },
    ],
    notes: {
      top: ['Warm Pear', 'Almond Blossom', 'Bergamot'],
      heart: ['Jasmine', 'Orris Butter', 'Tonka Bean'],
      base: ['Vanilla', 'Musk', 'Sandalwood'],
    },
    specs: {
      longevity: '9–11 Hours',
      sillage: 'Intimate to Moderate',
      family: 'Sweet',
      gender: 'Women',
      season: 'Autumn / Winter / Spring',
      bestTime: 'Date Nights & Everyday Luxury',
    },
    image: STUDIO_ASSETS.velvetBottle,
    gallery: [
      {
        url: STUDIO_ASSETS.velvetBottle,
        alt: 'Luruxe Velvet smoked plum crystal flacon with ornate gold collar',
        caption: 'Filigree Gold Edition',
      },
      {
        url: STUDIO_ASSETS.roseElegance,
        alt: 'Luruxe Velvet beside rose quartz travertine display',
        caption: 'Warm Ivory Display',
        toneClass: 'sepia-[.15] contrast-105',
      },
      {
        url: STUDIO_ASSETS.atelierEditorial,
        alt: 'Vanilla and sandalwood botanical composition',
        caption: 'Artisanal Maceration',
      },
    ],
    isBestSeller: true,
    isNiche: true,
  },
  {
    id: 'luruxe-adventure',
    slug: 'luruxe-adventure',
    brand: 'Luruxe Privé',
    name: 'Luruxe Adventure',
    category: 'Men',
    collections: ['New Arrivals', 'Best Sellers'],
    shortDescription: 'Citrus, Lavender, Woody Notes',
    description:
      'Crisp Mediterranean citrus and crushed wild mountain lavender anchored by dry cedar and mineral woods. Effortlessly clean, vibrant, and tailored for daily confidence.',
    rating: 4.8,
    reviewCount: 97,
    priceIQD: 42000,
    sizes: [
      { size: '30ml', priceIQD: 28000, inStock: true },
      { size: '50ml', priceIQD: 42000, inStock: true },
      { size: '100ml', priceIQD: 64000, inStock: true },
    ],
    notes: {
      top: ['Citrus Zest', 'Bergamot', 'Crushed Mint'],
      heart: ['Wild Lavender', 'Geranium', 'Clary Sage'],
      base: ['Woody Notes', 'Ambroxan', 'White Cedar'],
    },
    specs: {
      longevity: '8–9 Hours',
      sillage: 'Crisp & Uplifting',
      family: 'Fresh',
      gender: 'Men',
      season: 'Spring / Summer',
      bestTime: 'Daytime, Office & Travel',
    },
    image: STUDIO_ASSETS.heroObsidian,
    gallery: [
      {
        url: STUDIO_ASSETS.heroObsidian,
        alt: 'Luruxe Adventure faceted dark glass flacon on Nero Marquina marble',
        caption: 'Obsidian Horizon Edition',
      },
      {
        url: STUDIO_ASSETS.noirFlacon,
        alt: 'Luruxe Adventure matte dark silhouette',
        caption: 'Minimalist Brushed Brass Cap',
      },
      {
        url: STUDIO_ASSETS.atelierEditorial,
        alt: 'Luruxe botanical workshop',
        caption: 'Distillation Craft',
      },
    ],
    isNewArrival: true,
    isBestSeller: true,
  },
  {
    id: 'luruxe-imperial',
    slug: 'luruxe-imperial',
    brand: 'Luruxe Oud House',
    name: 'Luruxe Imperial',
    category: 'Unisex',
    collections: ['Niche Perfumes', 'New Arrivals'],
    shortDescription: 'Oud, Leather, Amber',
    description:
      'Saddle-soft black leather, smoky ceremonial oud, and warm ambergris balanced with subtle spice. Bold, regal, and unmistakably high-craft.',
    rating: 4.9,
    reviewCount: 84,
    priceIQD: 70000,
    oldPriceIQD: 85000,
    discountPercent: 18,
    sizes: [
      { size: '30ml', priceIQD: 48000, oldPriceIQD: 58000, inStock: true },
      { size: '50ml', priceIQD: 70000, oldPriceIQD: 85000, inStock: true },
      { size: '100ml', priceIQD: 105000, oldPriceIQD: 128000, inStock: true },
    ],
    notes: {
      top: ['Saffron', 'Black Cardamom', 'Thyme'],
      heart: ['Tuscan Leather', 'Dark Rose', 'Olibanum'],
      base: ['Aged Oud', 'Amber', 'Patchouli'],
    },
    specs: {
      longevity: '14+ Hours',
      sillage: 'Commanding Projection',
      family: 'Oriental',
      gender: 'Unisex',
      season: 'Autumn / Winter',
      bestTime: 'Evening Galas & Signature Wear',
    },
    image: STUDIO_ASSETS.atelierEditorial,
    gallery: [
      {
        url: STUDIO_ASSETS.atelierEditorial,
        alt: 'Luruxe Imperial crystal decanter beside raw oud bark and brass vessels',
        caption: 'Imperial Private Reserve',
      },
      {
        url: STUDIO_ASSETS.oudRoyale,
        alt: 'Luruxe Imperial amber elixir reflection',
        caption: 'Extrait Concentration',
      },
      {
        url: STUDIO_ASSETS.noirFlacon,
        alt: 'Luruxe Imperial dark flacon profile',
        caption: 'Sculpted Glass Silhouette',
      },
    ],
    isNiche: true,
    isNewArrival: true,
  },
  {
    id: 'luruxe-saffron-spice',
    slug: 'luruxe-saffron-spice',
    brand: 'Luruxe Privé',
    name: 'Luruxe Épice d’Or',
    category: 'Unisex',
    collections: ['Niche Perfumes', 'New Arrivals'],
    shortDescription: 'Cardamom, Cinnamon, Amberwood',
    description:
      'Radiant toasted cardamom and warm Ceylon cinnamon suspended over golden resin and creamy sandalwood. An inviting spicy veil made for cool evenings.',
    rating: 4.7,
    reviewCount: 63,
    priceIQD: 54000,
    oldPriceIQD: 64000,
    discountPercent: 16,
    sizes: [
      { size: '30ml', priceIQD: 37000, oldPriceIQD: 44000, inStock: true },
      { size: '50ml', priceIQD: 54000, oldPriceIQD: 64000, inStock: true },
      { size: '100ml', priceIQD: 82000, oldPriceIQD: 98000, inStock: true },
    ],
    notes: {
      top: ['Green Cardamom', 'Pink Pepper', 'Bergamot'],
      heart: ['Ceylon Cinnamon', 'Saffron', 'Clove Bud'],
      base: ['Amber', 'Sandalwood', 'Benzoin'],
    },
    specs: {
      longevity: '10–12 Hours',
      sillage: 'Warm & Textured',
      family: 'Spicy',
      gender: 'Unisex',
      season: 'Autumn / Winter',
      bestTime: 'Evening & Intimate Dinners',
    },
    image: STUDIO_ASSETS.oudRoyale,
    gallery: [
      {
        url: STUDIO_ASSETS.oudRoyale,
        alt: 'Luruxe Épice d’Or amber-gold perfume bottle',
        caption: 'Spiced Amber Extrait',
        toneClass: 'hue-rotate-[-8deg] contrast-105',
      },
      {
        url: STUDIO_ASSETS.atelierEditorial,
        alt: 'Saffron and brass apothecary spices',
        caption: 'Botanical Spice Origins',
      },
    ],
    isNiche: true,
    isNewArrival: true,
  },
  {
    id: 'luruxe-bergamot-lumiere',
    slug: 'luruxe-bergamot-lumiere',
    brand: 'Luruxe Atelier',
    name: 'Luruxe Citrus Lumière',
    category: 'Women',
    collections: ['New Arrivals'],
    shortDescription: 'Amalfi Lemon, Neroli, White Musk',
    description:
      'Sun-drenched Amalfi citrus zest and delicate orange blossom neroli softened by airy white musk. Crisp elegance bottled for luminous mornings.',
    rating: 4.8,
    reviewCount: 71,
    priceIQD: 44000,
    sizes: [
      { size: '30ml', priceIQD: 29000, inStock: true },
      { size: '50ml', priceIQD: 44000, inStock: true },
      { size: '100ml', priceIQD: 66000, inStock: true },
    ],
    notes: {
      top: ['Amalfi Lemon', 'Bergamot', 'Mandarin'],
      heart: ['Neroli', 'Jasmine Tea', 'Lavender'],
      base: ['White Musk', 'Cedarwood', 'Ambergris'],
    },
    specs: {
      longevity: '7–9 Hours',
      sillage: 'Radiant & Airy',
      family: 'Citrus',
      gender: 'Women',
      season: 'Spring / Summer',
      bestTime: 'Morning, Brunch & Resort Wear',
    },
    image: STUDIO_ASSETS.roseElegance,
    gallery: [
      {
        url: STUDIO_ASSETS.roseElegance,
        alt: 'Luruxe Citrus Lumière sunlit crystal bottle on travertine',
        caption: 'Sunlit Crystal Flacon',
        toneClass: 'brightness-105 saturate-110',
      },
      {
        url: STUDIO_ASSETS.velvetBottle,
        alt: 'Luruxe Citrus Lumière gallery angle',
        caption: 'Boutique Shelf View',
      },
    ],
    isNewArrival: true,
  },
];

export interface CategoryShowcaseItem {
  id: string;
  title: string;
  description: string;
  filterType: 'gender' | 'collection' | 'family';
  filterValue: GenderCategory | CollectionTag | FragranceFamily;
  image: string;
  accentLabel: string;
}

export const SHOPPING_CATEGORIES: CategoryShowcaseItem[] = [
  {
    id: 'men',
    title: 'MEN',
    description: 'Powerful and sophisticated fragrances.',
    filterType: 'gender',
    filterValue: 'Men',
    image: STUDIO_ASSETS.noirFlacon,
    accentLabel: 'Woody · Fresh · Noir',
  },
  {
    id: 'women',
    title: 'WOMEN',
    description: 'Elegant floral and sensual fragrances.',
    filterType: 'gender',
    filterValue: 'Women',
    image: STUDIO_ASSETS.roseElegance,
    accentLabel: 'Floral · Silk · Vanilla',
  },
  {
    id: 'unisex',
    title: 'UNISEX',
    description: 'Modern scents for everyone.',
    filterType: 'gender',
    filterValue: 'Unisex',
    image: STUDIO_ASSETS.heroObsidian,
    accentLabel: 'Balanced Extrait',
  },
  {
    id: 'oud',
    title: 'OUD',
    description: 'Rich oriental fragrances.',
    filterType: 'family',
    filterValue: 'Oud',
    image: STUDIO_ASSETS.oudRoyale,
    accentLabel: 'Aged Agarwood · Saffron',
  },
  {
    id: 'niche',
    title: 'NICHE',
    description: 'Unique and distinctive fragrances.',
    filterType: 'collection',
    filterValue: 'Niche Perfumes',
    image: STUDIO_ASSETS.atelierEditorial,
    accentLabel: 'Small-Batch Reserve',
  },
  {
    id: 'bestsellers',
    title: 'BEST SELLERS',
    description: 'Customer favorites.',
    filterType: 'collection',
    filterValue: 'Best Sellers',
    image: STUDIO_ASSETS.velvetBottle,
    accentLabel: 'Signature Classics',
  },
];

export const FRAGRANCE_FAMILIES: {
  id: FragranceFamily;
  label: FragranceFamily;
  notesPreview: string;
  mood: string;
}[] = [
  { id: 'Fresh', label: 'Fresh', notesPreview: 'Mint · Marine · Lavender', mood: 'Crisp & Effortless' },
  { id: 'Sweet', label: 'Sweet', notesPreview: 'Vanilla · Tonka · Almond', mood: 'Warm & Velvety' },
  { id: 'Woody', label: 'Woody', notesPreview: 'Cedar · Vetiver · Sandalwood', mood: 'Grounded & Refined' },
  { id: 'Floral', label: 'Floral', notesPreview: 'Damask Rose · Jasmine · Peony', mood: 'Luminous & Romantic' },
  { id: 'Oud', label: 'Oud', notesPreview: 'Agarwood · Saffron · Incense', mood: 'Regal & Resonant' },
  { id: 'Spicy', label: 'Spicy', notesPreview: 'Cardamom · Cinnamon · Pepper', mood: 'Magnetic & Bold' },
  { id: 'Citrus', label: 'Citrus', notesPreview: 'Bergamot · Amalfi Lemon · Neroli', mood: 'Bright & Uplifting' },
  { id: 'Oriental', label: 'Oriental', notesPreview: 'Amber · Leather · Olibanum', mood: 'Opulent & Long-Lasting' },
];

export const IRAQ_DELIVERY_CITIES: DeliveryCity[] = [
  {
    name: 'Erbil',
    region: 'Kurdistan Region',
    feeIQD: 3000,
    freeThresholdIQD: 90000,
    estimatedTime: 'Same Day (3–6 Hours)',
    hubNote: 'Dispatched from our Empire World Boutique Hub',
    mapX: 47,
    mapY: 20,
  },
  {
    name: 'Sulaymaniyah',
    region: 'Kurdistan Region',
    feeIQD: 4000,
    freeThresholdIQD: 90000,
    estimatedTime: 'Next Day (12–24 Hours)',
    hubNote: 'Express climate-controlled courier',
    mapX: 60,
    mapY: 28,
  },
  {
    name: 'Duhok',
    region: 'Kurdistan Region',
    feeIQD: 4000,
    freeThresholdIQD: 90000,
    estimatedTime: 'Next Day (12–24 Hours)',
    hubNote: 'Direct Kurdistan Region express line',
    mapX: 31,
    mapY: 13,
  },
  {
    name: 'Kirkuk',
    region: 'Iraq-Wide',
    feeIQD: 5000,
    freeThresholdIQD: 110000,
    estimatedTime: '1–2 Business Days',
    hubNote: 'Insured boutique parcel handoff',
    mapX: 50,
    mapY: 34,
  },
  {
    name: 'Mosul',
    region: 'Iraq-Wide',
    feeIQD: 5000,
    freeThresholdIQD: 110000,
    estimatedTime: '1–2 Business Days',
    hubNote: 'Protected thermal fragrance packaging',
    mapX: 35,
    mapY: 24,
  },
  {
    name: 'Baghdad',
    region: 'Iraq-Wide',
    feeIQD: 6000,
    freeThresholdIQD: 120000,
    estimatedTime: '1–3 Business Days',
    hubNote: 'Scheduled doorstep Cash on Delivery',
    mapX: 50,
    mapY: 54,
  },
  {
    name: 'Basra',
    region: 'Iraq-Wide',
    feeIQD: 7000,
    freeThresholdIQD: 130000,
    estimatedTime: '2–3 Business Days',
    hubNote: 'Temperature-shielded southern express',
    mapX: 73,
    mapY: 82,
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    customerName: 'Narin Hawrami',
    city: 'Erbil',
    perfumeName: 'Luruxe Rose Élégance',
    rating: 5,
    comment:
      'Beautiful fragrance and amazing quality. The scent lasts all day and leaves the softest trail of rose and vanilla.',
    verifiedPurchase: true,
    date: 'November 2026',
  },
  {
    id: 'rev-2',
    customerName: 'Zana Barzani',
    city: 'Sulaymaniyah',
    perfumeName: 'Luruxe Oud Royale',
    rating: 5,
    comment:
      'Very elegant packaging and fast delivery. Received my bottle in Sulaymaniyah the next afternoon in a sealed luxury box.',
    verifiedPurchase: true,
    date: 'November 2026',
  },
  {
    id: 'rev-3',
    customerName: 'Mustafa Al-Jubouri',
    city: 'Baghdad',
    perfumeName: 'Luruxe Noir',
    rating: 5,
    comment:
      'Luruxe has become my favorite place to find perfumes. Noir projects effortlessly for evenings without feeling overpowering.',
    verifiedPurchase: true,
    date: 'October 2026',
  },
  {
    id: 'rev-4',
    customerName: 'Shilan Doski',
    city: 'Duhok',
    perfumeName: 'Luruxe Velvet',
    rating: 5,
    comment:
      'The sandalwood and vanilla balance feels genuinely niche. Everyone asks what I am wearing whenever I visit family.',
    verifiedPurchase: true,
    date: 'October 2026',
  },
];
