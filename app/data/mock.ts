/**
 * BLEU AMOURE — MOCK DATA
 *
 * This file mirrors the exact shape that Shopify's Storefront API returns.
 * When you connect Shopify later, your components need ZERO changes —
 * just swap these mock functions for real API calls in the loaders.
 *
 * Shape reference: https://shopify.dev/docs/api/storefront
 */

// ─── Types (mirrors Shopify Storefront API) ───────────────────────────────

export interface MockImage {
  id: string;
  url: string;
  altText: string;
  width: number;
  height: number;
}

export interface MockMoney {
  amount: string;
  currencyCode: string;
}

export interface MockVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: MockMoney;
  compareAtPrice: MockMoney | null;
  selectedOptions: { name: string; value: string }[];
}

export interface MockProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  tags: string[];
  availableForSale: boolean;
  createdAt: string;
  featuredImage: MockImage;
  images: { nodes: MockImage[] };
  priceRange: { minVariantPrice: MockMoney };
  compareAtPriceRange: { minVariantPrice: MockMoney };
  variants: { nodes: MockVariant[] };
  // Bleu Amoure metafields (flat for mock simplicity)
  moodLabel: string | null;
  story: string | null;
  occasionNote: string | null;
  careInstructions: string | null;
}

export interface MockCollection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: MockImage | null;
  heroSubtitle: string | null;
  collectionStory: string | null;
  products: { nodes: MockProduct[] };
}

// ─── Image placeholders ───────────────────────────────────────────────────
// Using Unsplash for realistic jewelry photos in dev

const IMG = (id: string, q: string, w = 800, h = 1000): MockImage => ({
  id,
  url: `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80`,
  altText: q,
  width: w,
  height: h,
});

// Jewelry-themed Unsplash photo IDs
const PHOTOS = {
  kundan1:    '1611085583191-a3b181a88401',
  kundan2:    '1596944924616-7b38e7cfac36',
  polki1:     '1573408301185-9521e7d27e13',
  temple1:    '1602173574767-37c590cd1ae3',
  navratna1:  '1515562141207-7a88fb7ce338',
  silver1:    '1584302179602-e4c3d3d5d9fc',
  modern1:    '1617038260897-41a1f14a8ca0',
  bridal1:    '1594736797933-d0501ba2fe65',
  rajasthani1:'1610030469983-98e550d6193c',
  earring1:   '1535632066927-ab7c9ab60908',
  earring2:   '1611652022419-a9419f74343d',
  necklace1:  '1599643477877-530eb83abc8e',
  necklace2:  '1573408280741-4b4f7e9a3d2e',
  bracelet1:  '1573408296880-2ee89b4b4e39',
  ring1:      '1605100804763-247f67b3557e',
  collHero1:  '1611085583191-a3b181a88401',
  collHero2:  '1596944924616-7b38e7cfac36',
  collHero3:  '1573408301185-9521e7d27e13',
};

// ─── Helper builders ──────────────────────────────────────────────────────

const money = (amount: string, currency = 'INR'): MockMoney => ({
  amount,
  currencyCode: currency,
});

let _pid = 1;
const makeVariant = (
  price: string,
  compareAt?: string,
  title = 'Default Title',
): MockVariant => ({
  id: `variant-${_pid++}`,
  title,
  availableForSale: true,
  price: money(price),
  compareAtPrice: compareAt ? money(compareAt) : null,
  selectedOptions: [{ name: 'Title', value: title }],
});

// ─── PRODUCTS ─────────────────────────────────────────────────────────────

export const MOCK_PRODUCTS: MockProduct[] = [
  // ── Kundan ──────────────────────────────────────────────────────────────
  {
    id: 'prod-001',
    handle: 'kundan-royal-choker',
    title: 'Kundan Royal Choker',
    description:
      'An heirloom-quality choker adorned with hand-set Kundan stones in a traditional Rajput setting. Each stone is individually placed by master artisans, making every piece subtly unique.',
    tags: ['category:necklaces', 'material:kundan', 'occasion:wedding', 'occasion:festive', 'theme:royal', 'special:bestseller', 'special:featured'],
    availableForSale: true,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    featuredImage: IMG(PHOTOS.kundan1, 'Kundan Royal Choker front view'),
    images: {
      nodes: [
        IMG(PHOTOS.kundan1, 'Kundan Royal Choker front view'),
        IMG(PHOTOS.kundan2, 'Kundan Royal Choker detail'),
      ],
    },
    priceRange:        { minVariantPrice: money('2499') },
    compareAtPriceRange: { minVariantPrice: money('3299') },
    variants: { nodes: [makeVariant('2499', '3299')] },
    moodLabel: 'Regal',
    story: 'Born from the courts of Rajputana, where queens wore their stories in gold.',
    occasionNote: 'Perfect for your most cherished celebrations.',
    careInstructions: 'Wipe gently with a soft dry cloth. Store in the pouch provided. Avoid contact with perfume and water.',
  },
  {
    id: 'prod-002',
    handle: 'kundan-jhumki-drops',
    title: 'Kundan Jhumki Drops',
    description:
      'Delicate bell-shaped jhumkis with layered Kundan work and a gentle pearl drop. The sound they make is as beautiful as the way they look.',
    tags: ['category:earrings', 'material:kundan', 'occasion:festive', 'occasion:wedding', 'region:jaipuri', 'special:new'],
    availableForSale: true,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    featuredImage: IMG(PHOTOS.earring1, 'Kundan Jhumki earrings'),
    images: { nodes: [IMG(PHOTOS.earring1, 'Kundan Jhumki earrings'), IMG(PHOTOS.earring2, 'Kundan Jhumki earrings detail')] },
    priceRange:        { minVariantPrice: money('899') },
    compareAtPriceRange: { minVariantPrice: money('1199') },
    variants: { nodes: [makeVariant('899', '1199')] },
    moodLabel: 'Radiant',
    story: 'Inspired by the bazaars of Jaipur — where every alley smells of marigold and gold dust.',
    occasionNote: 'Wear them to every celebration that matters.',
    careInstructions: 'Store individually to protect the pearl drop. Avoid moisture.',
  },

  // ── Polki ────────────────────────────────────────────────────────────────
  {
    id: 'prod-003',
    handle: 'polki-uncut-necklace',
    title: 'Polki Uncut Statement Necklace',
    description:
      'Uncut diamond-like Polki stones set in a 22-carat gold-finished frame. This piece carries the philosophy of Bleu Amoure — beauty that does not need to shout.',
    tags: ['category:necklaces', 'material:polki', 'occasion:wedding', 'theme:heritage', 'special:bestseller'],
    availableForSale: true,
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    featuredImage: IMG(PHOTOS.polki1, 'Polki uncut necklace'),
    images: { nodes: [IMG(PHOTOS.polki1, 'Polki uncut necklace')] },
    priceRange:        { minVariantPrice: money('4299') },
    compareAtPriceRange: { minVariantPrice: money('5500') },
    variants: { nodes: [makeVariant('4299', '5500')] },
    moodLabel: 'Luminous',
    story: 'Polki stones carry the memory of the earth — uncut, imperfect, and completely irreplaceable.',
    occasionNote: 'For the bride who wants quiet grandeur.',
    careInstructions: 'Handle with care. Polish gently with a microfiber cloth. Keep away from water.',
  },

  // ── Temple ───────────────────────────────────────────────────────────────
  {
    id: 'prod-004',
    handle: 'temple-goddess-maangtika',
    title: 'Temple Goddess Maangtika',
    description:
      'Inspired by the intricate metalwork of South Indian temples. The central motif features Goddess Lakshmi, hand-carved and finished in antique gold.',
    tags: ['category:maangtika', 'material:temple-gold', 'occasion:wedding', 'occasion:festive', 'theme:pure', 'special:new'],
    availableForSale: true,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    featuredImage: IMG(PHOTOS.temple1, 'Temple Goddess Maangtika'),
    images: { nodes: [IMG(PHOTOS.temple1, 'Temple Goddess Maangtika')] },
    priceRange:        { minVariantPrice: money('1299') },
    compareAtPriceRange: { minVariantPrice: money('1699') },
    variants: { nodes: [makeVariant('1299', '1699')] },
    moodLabel: 'Pure',
    story: 'Every deity carved into this piece carries a blessing. Wear it where your story begins.',
    occasionNote: 'Made for weddings and spiritual celebrations.',
    careInstructions: 'Clean with a dry soft cloth. Avoid chemical cleaners.',
  },

  // ── Silver ───────────────────────────────────────────────────────────────
  {
    id: 'prod-005',
    handle: 'silver-oxidised-bangles-set',
    title: 'Oxidised Silver Bangle Set',
    description:
      'A set of 4 oxidised silver bangles with a hammered texture finish. Quiet enough for a workday, bold enough for a night out.',
    tags: ['category:bangles', 'material:silver', 'occasion:everyday', 'occasion:work', 'theme:minimal', 'special:bestseller'],
    availableForSale: true,
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    featuredImage: IMG(PHOTOS.silver1, 'Oxidised silver bangles set'),
    images: { nodes: [IMG(PHOTOS.silver1, 'Oxidised silver bangles set')] },
    priceRange:        { minVariantPrice: money('699') },
    compareAtPriceRange: { minVariantPrice: money('0') },
    variants: { nodes: [makeVariant('699')] },
    moodLabel: 'Minimal',
    story: 'Silver knows how to be quiet. These bangles follow suit.',
    occasionNote: 'Stack them your way. There is no wrong answer.',
    careInstructions: 'Oxidised silver naturally darkens over time — this is beautiful, not a flaw.',
  },

  // ── Modern ───────────────────────────────────────────────────────────────
  {
    id: 'prod-006',
    handle: 'modern-blue-stone-studs',
    title: 'Blue Stone Geometric Studs',
    description:
      'Hexagonal studs with a deep lapis-blue stone and a gold vermeil frame. Everyday luxury that takes 30 seconds to put on and changes your entire mood.',
    tags: ['category:earrings', 'occasion:everyday', 'occasion:work', 'theme:minimal', 'special:new', 'gift:under-1000'],
    availableForSale: true,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    featuredImage: IMG(PHOTOS.modern1, 'Blue stone geometric stud earrings'),
    images: { nodes: [IMG(PHOTOS.modern1, 'Blue stone geometric stud earrings')] },
    priceRange:        { minVariantPrice: money('599') },
    compareAtPriceRange: { minVariantPrice: money('799') },
    variants: { nodes: [makeVariant('599', '799')] },
    moodLabel: 'Gentle',
    story: 'The colour blue has always meant calm. These studs carry that meaning on your ears.',
    occasionNote: 'For mornings when you want to feel put-together without the effort.',
    careInstructions: 'Keep away from water and perfume for lasting shine.',
  },

  // ── Ethnic Bridal ────────────────────────────────────────────────────────
  {
    id: 'prod-007',
    handle: 'bridal-full-set-rani',
    title: 'Rani Haar Bridal Full Set',
    description:
      'The complete Rani Haar set — necklace, jhumki earrings, maangtika, and a matching nose ring — in layered Kundan and meenakari work. For the bride who is ready to be remembered.',
    tags: ['category:sets', 'material:kundan', 'occasion:wedding', 'theme:bridal', 'special:featured', 'gift:luxury'],
    availableForSale: true,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    featuredImage: IMG(PHOTOS.bridal1, 'Rani Haar Bridal Full Set'),
    images: { nodes: [IMG(PHOTOS.bridal1, 'Rani Haar Bridal Full Set')] },
    priceRange:        { minVariantPrice: money('8999') },
    compareAtPriceRange: { minVariantPrice: money('12000') },
    variants: { nodes: [makeVariant('8999', '12000')] },
    moodLabel: 'Bridal',
    story: 'Every bride deserves a set that makes her feel like the story she has been writing her whole life.',
    occasionNote: 'For your wedding day and every anniversary after.',
    careInstructions: 'Store in the gift box provided. Clean only with a soft dry cloth.',
  },

  // ── Rajasthani ───────────────────────────────────────────────────────────
  {
    id: 'prod-008',
    handle: 'rajasthani-anklet-ghungroo',
    title: 'Ghungroo Anklet Pair',
    description:
      'Traditional Rajasthani ghungroo anklets in antique gold finish. The sound they make when you walk is not noise — it is poetry.',
    tags: ['category:anklets', 'region:jodhpuri', 'region:jaipuri', 'occasion:festive', 'occasion:wedding', 'theme:heritage'],
    availableForSale: true,
    createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    featuredImage: IMG(PHOTOS.rajasthani1, 'Ghungroo anklet pair Rajasthani'),
    images: { nodes: [IMG(PHOTOS.rajasthani1, 'Ghungroo anklet pair Rajasthani')] },
    priceRange:        { minVariantPrice: money('799') },
    compareAtPriceRange: { minVariantPrice: money('999') },
    variants: { nodes: [makeVariant('799', '999')] },
    moodLabel: 'Heritage',
    story: 'From the desert dunes where every step tells a story.',
    occasionNote: 'Pair with a lehenga or saree for festivals and weddings.',
    careInstructions: 'Polish occasionally with a dry cloth. Store in a dry place.',
  },

  // ── Navratna ─────────────────────────────────────────────────────────────
  {
    id: 'prod-009',
    handle: 'navratna-ring-gold',
    title: 'Navratna Statement Ring',
    description:
      'Nine auspicious stones set in a gold-plated traditional Navratna ring. Worn for beauty, kept for meaning.',
    tags: ['category:rings', 'material:kundan', 'occasion:festive', 'theme:heritage', 'special:bestseller'],
    availableForSale: true,
    createdAt: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(),
    featuredImage: IMG(PHOTOS.ring1, 'Navratna statement ring gold'),
    images: { nodes: [IMG(PHOTOS.ring1, 'Navratna statement ring gold')] },
    priceRange:        { minVariantPrice: money('1199') },
    compareAtPriceRange: { minVariantPrice: money('1499') },
    variants: { nodes: [makeVariant('1199', '1499', 'Size 6'), makeVariant('1199', '1499', 'Size 7'), makeVariant('1199', '1499', 'Size 8')] },
    moodLabel: 'Radiant',
    story: 'Nine stones. Nine planets. One ring that holds the universe.',
    occasionNote: 'A meaningful gift or a meaningful choice for yourself.',
    careInstructions: 'Remove before washing hands. Store in a pouch.',
  },

  // ── More products for variety ────────────────────────────────────────────
  {
    id: 'prod-010',
    handle: 'silver-chain-layered',
    title: 'Layered Silver Chain Necklace',
    description: 'Three delicate chains at different lengths, designed to be worn together. Minimalism stacked beautifully.',
    tags: ['category:necklaces', 'material:silver', 'occasion:everyday', 'occasion:work', 'theme:minimal', 'gift:under-1000', 'special:new'],
    availableForSale: true,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    featuredImage: IMG(PHOTOS.necklace1, 'Layered silver chain necklace'),
    images: { nodes: [IMG(PHOTOS.necklace1, 'Layered silver chain necklace'), IMG(PHOTOS.necklace2, 'Layered silver chain necklace detail')] },
    priceRange:        { minVariantPrice: money('849') },
    compareAtPriceRange: { minVariantPrice: money('1099') },
    variants: { nodes: [makeVariant('849', '1099')] },
    moodLabel: 'Calm',
    story: 'Some things are better in layers — love, stories, and silver chains.',
    occasionNote: 'Your everyday companion.',
    careInstructions: 'Store untangled in the pouch. Polish with a silver cloth.',
  },
  {
    id: 'prod-011',
    handle: 'crystal-drop-earrings',
    title: 'Crystal Drop Earrings',
    description: 'Long crystal drops in a gold setting. They catch the light the way you catch attention — effortlessly.',
    tags: ['category:earrings', 'occasion:festive', 'occasion:date', 'theme:minimal', 'gift:under-1000', 'special:trending'],
    availableForSale: true,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    featuredImage: IMG(PHOTOS.earring2, 'Crystal drop earrings gold'),
    images: { nodes: [IMG(PHOTOS.earring2, 'Crystal drop earrings gold')] },
    priceRange:        { minVariantPrice: money('749') },
    compareAtPriceRange: { minVariantPrice: money('0') },
    variants: { nodes: [makeVariant('749')] },
    moodLabel: 'Luminous',
    story: null,
    occasionNote: 'For date night, parties, or whenever you feel like shining.',
    careInstructions: 'Handle with care. Avoid dropping on hard surfaces.',
  },
  {
    id: 'prod-012',
    handle: 'pearl-bracelet-simple',
    title: 'Simple Pearl Bracelet',
    description: 'A single strand of soft freshwater pearls on an adjustable cord. Quiet luxury for every wrist.',
    tags: ['category:bracelets', 'occasion:everyday', 'occasion:work', 'gift:under-500', 'special:bestseller'],
    availableForSale: true,
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    featuredImage: IMG(PHOTOS.bracelet1, 'Pearl bracelet simple strand'),
    images: { nodes: [IMG(PHOTOS.bracelet1, 'Pearl bracelet simple strand')] },
    priceRange:        { minVariantPrice: money('449') },
    compareAtPriceRange: { minVariantPrice: money('599') },
    variants: { nodes: [makeVariant('449', '599')] },
    moodLabel: 'Gentle',
    story: 'Pearls form in silence. This bracelet was made in the same spirit.',
    occasionNote: 'Give it to someone you love quietly.',
    careInstructions: 'Keep away from chemicals. Store in the pouch.',
  },
];

// ─── COLLECTIONS ──────────────────────────────────────────────────────────

export const MOCK_COLLECTIONS: MockCollection[] = [
  {
    id: 'coll-001',
    handle: 'all',
    title: 'All Jewelry',
    description: 'Every piece in the Bleu Amoure universe.',
    image: IMG(PHOTOS.collHero1, 'Bleu Amoure All Jewelry collection hero'),
    heroSubtitle: 'Every gem. Every story.',
    collectionStory: 'A complete view of Bleu Amoure — from bridal grandeur to everyday calm. Browse freely, and let the right piece find you.',
    products: { nodes: MOCK_PRODUCTS },
  },
  {
    id: 'coll-002',
    handle: 'kundan',
    title: 'Kundan',
    description: 'Traditional Kundan jewelry with hand-set stones and royal heritage.',
    image: IMG(PHOTOS.collHero1, 'Kundan collection hero'),
    heroSubtitle: 'Royalty in every stone.',
    collectionStory: 'Kundan is the oldest form of jewelry-making in India, born in the courts of Rajasthan. Each stone is hand-set in a gold foil base, making every piece a small act of devotion to craft.',
    products: { nodes: MOCK_PRODUCTS.filter(p => p.tags.includes('material:kundan')) },
  },
  {
    id: 'coll-003',
    handle: 'polki',
    title: 'Polki',
    description: 'Uncut stone jewelry with raw, luminous beauty.',
    image: IMG(PHOTOS.polki1, 'Polki collection hero'),
    heroSubtitle: 'Uncut brilliance, forever.',
    collectionStory: 'Polki uses uncut, unpolished stones — imperfect by design, extraordinary in spirit. If Kundan is the queen, Polki is the poet.',
    products: { nodes: MOCK_PRODUCTS.filter(p => p.tags.includes('material:polki')) },
  },
  {
    id: 'coll-004',
    handle: 'temple',
    title: 'Temple',
    description: 'Sacred motifs and divine craftsmanship from South Indian temple traditions.',
    image: IMG(PHOTOS.temple1, 'Temple jewelry collection hero'),
    heroSubtitle: 'Divinity you can wear.',
    collectionStory: 'Temple jewelry finds its roots in offerings made to deities in South Indian temples. The motifs — Lakshmi, peacocks, lotus — carry centuries of devotion and artistry.',
    products: { nodes: MOCK_PRODUCTS.filter(p => p.tags.includes('material:temple-gold')) },
  },
  {
    id: 'coll-005',
    handle: 'silver',
    title: 'Silver',
    description: 'Oxidised and polished silver pieces with contemporary sensibility.',
    image: IMG(PHOTOS.silver1, 'Silver jewelry collection hero'),
    heroSubtitle: 'Cool, calm, contemporary.',
    collectionStory: 'Silver has been the metal of the moon across every culture on earth. Our silver collection honours that legacy with a modern, minimal hand.',
    products: { nodes: MOCK_PRODUCTS.filter(p => p.tags.includes('material:silver')) },
  },
  {
    id: 'coll-006',
    handle: 'modern',
    title: 'Modern',
    description: 'Clean lines and contemporary design for everyday wear.',
    image: IMG(PHOTOS.modern1, 'Modern jewelry collection hero'),
    heroSubtitle: 'Quiet pieces for every day.',
    collectionStory: 'Modern at Bleu Amoure means jewelry that disappears into your life — not because it is invisible, but because it feels like it was always there.',
    products: { nodes: MOCK_PRODUCTS.filter(p => p.tags.some(t => t.includes('everyday') || t.includes('work'))) },
  },
  {
    id: 'coll-007',
    handle: 'ethnic-bridal',
    title: 'Ethnic Bridal',
    description: 'Complete bridal sets and statement pieces for the most important chapter.',
    image: IMG(PHOTOS.bridal1, 'Ethnic Bridal collection hero'),
    heroSubtitle: 'For the most beautiful chapter.',
    collectionStory: 'A wedding is not just a day — it is the day every other day points toward. Our bridal collection was designed to be worthy of that weight.',
    products: { nodes: MOCK_PRODUCTS.filter(p => p.tags.includes('theme:bridal') || p.tags.includes('occasion:wedding')) },
  },
  {
    id: 'coll-008',
    handle: 'rajasthani',
    title: 'Rajasthani',
    description: 'Desert heritage, royal craft, and the grandeur of Rajputana.',
    image: IMG(PHOTOS.rajasthani1, 'Rajasthani jewelry collection hero'),
    heroSubtitle: 'The grandeur of the desert.',
    collectionStory: 'Rajasthan is not just a place — it is a philosophy of ornamentation. Every piece in this collection carries that philosophy: bold, proud, and impossible to ignore.',
    products: { nodes: MOCK_PRODUCTS.filter(p => p.tags.some(t => t.startsWith('region:jodhpuri') || t.startsWith('region:jaipuri') || t.startsWith('region:udaipuri'))) },
  },
  {
    id: 'coll-009',
    handle: 'navratna',
    title: 'Navratna',
    description: 'Nine sacred stones, nine planets, one timeless tradition.',
    image: IMG(PHOTOS.navratna1, 'Navratna jewelry collection hero'),
    heroSubtitle: 'Nine gems, one story.',
    collectionStory: 'Navratna — the nine gems — has been worn as a talisman across South Asian cultures for thousands of years. We carry that tradition forward with modern craft.',
    products: { nodes: MOCK_PRODUCTS.filter(p => p.handle.includes('navratna') || p.tags.includes('material:kundan')) },
  },
];

// ─── Accessor functions (same interface you will call real API with) ──────

/** Get all products with optional tag filter */
export function getMockProducts(options?: {
  tag?: string;
  category?: string;
  limit?: number;
  sortBy?: 'createdAt' | 'price' | 'title';
  reverse?: boolean;
}): MockProduct[] {
  let products = [...MOCK_PRODUCTS];

  if (options?.tag) {
    products = products.filter(p => p.tags.includes(options.tag!));
  }
  if (options?.category) {
    products = products.filter(p => p.tags.includes(`category:${options.category}`));
  }

  if (options?.sortBy === 'createdAt') {
    products.sort((a, b) =>
      options.reverse
        ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }

  if (options?.limit) {
    products = products.slice(0, options.limit);
  }

  return products;
}

/** Get a single product by handle */
export function getMockProduct(handle: string): MockProduct | null {
  return MOCK_PRODUCTS.find(p => p.handle === handle) ?? null;
}

/** Get all collections */
export function getMockCollections(): MockCollection[] {
  return MOCK_COLLECTIONS;
}

/** Get a single collection by handle */
export function getMockCollection(handle: string): MockCollection | null {
  return MOCK_COLLECTIONS.find(c => c.handle === handle) ?? null;
}

/** Get bestsellers */
export function getMockBestsellers(limit = 8): MockProduct[] {
  return getMockProducts({ tag: 'special:bestseller', limit });
}

/** Get new arrivals (by tag or recency) */
export function getMockNewArrivals(limit = 8): MockProduct[] {
  const byTag = getMockProducts({ tag: 'special:new' });
  if (byTag.length >= limit) return byTag.slice(0, limit);
  // Fall back to most recent
  return getMockProducts({ sortBy: 'createdAt', limit });
}

/** Search products by title or description */
export function searchMockProducts(query: string): MockProduct[] {
  const q = query.toLowerCase();
  return MOCK_PRODUCTS.filter(
    p =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some(t => t.includes(q)),
  );
}

/** Get related products (same category, excluding current) */
export function getRelatedMockProducts(
  product: MockProduct,
  limit = 6,
): MockProduct[] {
  const categories = product.tags.filter(t => t.startsWith('category:'));
  return MOCK_PRODUCTS.filter(
    p =>
      p.id !== product.id &&
      p.tags.some(t => categories.includes(t)),
  ).slice(0, limit);
}

// ─── Testimonials ─────────────────────────────────────────────────────────

export const MOCK_TESTIMONIALS = [
  {
    id: 't1',
    name: 'Priya Sharma',
    location: 'Delhi',
    rating: 5,
    review: 'The Kundan choker arrived and I just sat with the box for five minutes. The packaging, the piece, everything felt intentional. I wore it to my cousin\'s wedding and got compliments all evening.',
    productHandle: 'kundan-royal-choker',
    productTitle: 'Kundan Royal Choker',
    verified: true,
  },
  {
    id: 't2',
    name: 'Ananya Menon',
    location: 'Bangalore',
    rating: 5,
    review: 'Ordered the pearl bracelet as a gift for my best friend. She cried when she opened it. The packaging is as beautiful as the jewelry itself. Will be ordering for myself next.',
    productHandle: 'pearl-bracelet-simple',
    productTitle: 'Simple Pearl Bracelet',
    verified: true,
  },
  {
    id: 't3',
    name: 'Meera Joshi',
    location: 'Mumbai',
    rating: 5,
    review: 'The blue stone studs have become my everyday earring. I forget I\'m wearing them but people always ask about them. That\'s the best kind of jewelry.',
    productHandle: 'modern-blue-stone-studs',
    productTitle: 'Blue Stone Geometric Studs',
    verified: true,
  },
  {
    id: 't4',
    name: 'Ritu Agarwal',
    location: 'Jaipur',
    rating: 5,
    review: 'As someone from Jaipur, I am very particular about Kundan quality. Bleu Amoure surprised me — the craftsmanship is genuine and the story behind each piece makes it feel special.',
    productHandle: 'kundan-jhumki-drops',
    productTitle: 'Kundan Jhumki Drops',
    verified: true,
  },
  {
    id: 't5',
    name: 'Deepika Rao',
    location: 'Hyderabad',
    rating: 5,
    review: 'Bought the bridal set for my wedding and the Rani Haar was everything I dreamed it would be. My photographer said the jewelry was "doing half the work". Bleu Amoure forever.',
    productHandle: 'bridal-full-set-rani',
    productTitle: 'Rani Haar Bridal Full Set',
    verified: true,
  },
  {
    id: 't6',
    name: 'Kavya Nair',
    location: 'Chennai',
    rating: 5,
    review: 'The Temple maangtika is absolutely divine. I wore it for my brother\'s wedding and people kept asking where it was from. The antique gold finish is perfect.',
    productHandle: 'temple-goddess-maangtika',
    productTitle: 'Temple Goddess Maangtika',
    verified: true,
  },
];

// ─── Announcement bar messages ─────────────────────────────────────────────

export const MOCK_ANNOUNCEMENTS = [
  'Free shipping on orders above ₹999 🚚',
  'New Arrivals — Explore the Blue Love Collection ✨',
  'Gift packaging available on every order 💙',
  'Handpicked jewelry, crafted with quiet luxury',
];
