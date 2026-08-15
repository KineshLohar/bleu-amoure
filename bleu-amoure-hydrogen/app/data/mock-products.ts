/**
 * MOCK PRODUCTS — Bleu Amoure
 * 24 products · All categories · All collections
 * Exact Shopify Product API shape
 * Swap with real Shopify query when connected
 */

export interface MoneyV2 {
  amount: string;
  currencyCode: string;
}

export interface ProductImage {
  id: string;
  url: string;
  altText: string | null;
  width: number;
  height: number;
}

export interface ProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: MoneyV2;
  compareAtPrice: MoneyV2 | null;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  vendor: string;
  productType: string; // maps to category
  tags: string[];      // includes collection handle + special tags
  priceRange: {minVariantPrice: MoneyV2};
  compareAtPriceRange: {minVariantPrice: MoneyV2} | null;
  images: {nodes: ProductImage[]};
  variants: {nodes: ProductVariant[]};
  availableForSale: boolean;
}

// ─── helpers ────────────────────────────────────────────────────────────────

const img = (url: string, alt = ''): ProductImage => ({
  id: url.slice(-6),
  url,
  altText: alt || null,
  width: 800,
  height: 1000,
});

const price = (amt: string): MoneyV2 => ({amount: amt, currencyCode: 'INR'});

const variant = (amt: string, compare?: string): ProductVariant => ({
  id: `var-${Math.random().toString(36).slice(2)}`,
  title: 'Default',
  availableForSale: true,
  price: price(amt),
  compareAtPrice: compare ? price(compare) : null,
});

// ─── Products ────────────────────────────────────────────────────────────────

export const ALL_PRODUCTS: Product[] = [
  // ── Kundan ──────────────────────────────────────────────────────────────
  {
    id: 'p-001',
    handle: 'royal-kundan-choker',
    title: 'Royal Kundan Choker',
    vendor: 'Bleu Amoure',
    productType: 'necklaces',
    tags: ['kundan', 'bridal', 'new'],
    priceRange: {minVariantPrice: price('45000')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&h=1000&fit=crop&q=90', 'Royal Kundan Choker'), img('https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800&h=1000&fit=crop&q=90')]},
    variants: {nodes: [variant('45000')]},
    availableForSale: true,
  },
  {
    id: 'p-002',
    handle: 'kundan-jhumka-gold',
    title: 'Kundan Jhumka in Gold',
    vendor: 'Bleu Amoure',
    productType: 'earrings',
    tags: ['kundan', 'bridal'],
    priceRange: {minVariantPrice: price('18500')},
    compareAtPriceRange: {minVariantPrice: price('22000')},
    images: {nodes: [img('https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=1000&fit=crop&q=90', 'Kundan Jhumka')]},
    variants: {nodes: [variant('18500', '22000')]},
    availableForSale: true,
  },
  {
    id: 'p-003',
    handle: 'kundan-maang-tikka',
    title: 'Kundan Maang Tikka',
    vendor: 'Bleu Amoure',
    productType: 'maangtika',
    tags: ['kundan', 'bridal', 'bestseller'],
    priceRange: {minVariantPrice: price('12000')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1573408301185-9521e7d27e13?w=800&h=1000&fit=crop&q=90', 'Kundan Maang Tikka')]},
    variants: {nodes: [variant('12000')]},
    availableForSale: true,
  },
  {
    id: 'p-004',
    handle: 'kundan-bangle-set',
    title: 'Kundan Bangle Set of 6',
    vendor: 'Bleu Amoure',
    productType: 'bangles',
    tags: ['kundan', 'bridal', 'bestseller'],
    priceRange: {minVariantPrice: price('32000')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1602173574767-37c590cd1ae3?w=800&h=1000&fit=crop&q=90', 'Kundan Bangle Set')]},
    variants: {nodes: [variant('32000')]},
    availableForSale: true,
  },

  // ── Polki ────────────────────────────────────────────────────────────────
  {
    id: 'p-005',
    handle: 'polki-kada-bangle',
    title: 'Polki Kada Bangle',
    vendor: 'Bleu Amoure',
    productType: 'bangles',
    tags: ['polki', 'bestseller'],
    priceRange: {minVariantPrice: price('28000')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1602173574767-37c590cd1ae3?w=800&h=1000&fit=crop&q=90', 'Polki Kada')]},
    variants: {nodes: [variant('28000')]},
    availableForSale: true,
  },
  {
    id: 'p-006',
    handle: 'polki-drop-earrings',
    title: 'Polki Long Drop Earrings',
    vendor: 'Bleu Amoure',
    productType: 'earrings',
    tags: ['polki', 'statement'],
    priceRange: {minVariantPrice: price('21000')},
    compareAtPriceRange: {minVariantPrice: price('25000')},
    images: {nodes: [img('https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=1000&fit=crop&q=90', 'Polki Drop Earrings')]},
    variants: {nodes: [variant('21000', '25000')]},
    availableForSale: true,
  },
  {
    id: 'p-007',
    handle: 'polki-haath-phool',
    title: 'Polki Haath Phool',
    vendor: 'Bleu Amoure',
    productType: 'bracelets',
    tags: ['polki', 'bridal'],
    priceRange: {minVariantPrice: price('35000')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&h=1000&fit=crop&q=90', 'Polki Haath Phool')]},
    variants: {nodes: [variant('35000')]},
    availableForSale: true,
  },

  // ── Temple ───────────────────────────────────────────────────────────────
  {
    id: 'p-008',
    handle: 'temple-jhumka-earrings',
    title: 'Temple Jhumka Earrings',
    vendor: 'Bleu Amoure',
    productType: 'earrings',
    tags: ['temple', 'bestseller'],
    priceRange: {minVariantPrice: price('12500')},
    compareAtPriceRange: {minVariantPrice: price('15000')},
    images: {nodes: [img('https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=1000&fit=crop&q=90', 'Temple Jhumka'), img('https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800&h=1000&fit=crop&q=90')]},
    variants: {nodes: [variant('12500', '15000')]},
    availableForSale: true,
  },
  {
    id: 'p-009',
    handle: 'temple-lakshmi-pendant',
    title: 'Lakshmi Temple Pendant',
    vendor: 'Bleu Amoure',
    productType: 'necklaces',
    tags: ['temple', 'new'],
    priceRange: {minVariantPrice: price('16500')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=1000&fit=crop&q=90', 'Lakshmi Pendant')]},
    variants: {nodes: [variant('16500')]},
    availableForSale: true,
  },
  {
    id: 'p-010',
    handle: 'temple-coin-necklace',
    title: 'Temple Coin Necklace',
    vendor: 'Bleu Amoure',
    productType: 'necklaces',
    tags: ['temple', 'everyday'],
    priceRange: {minVariantPrice: price('9800')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&h=1000&fit=crop&q=90', 'Temple Coin Necklace')]},
    variants: {nodes: [variant('9800')]},
    availableForSale: true,
  },

  // ── Silver ───────────────────────────────────────────────────────────────
  {
    id: 'p-011',
    handle: 'silver-filigree-ring',
    title: 'Silver Filigree Ring',
    vendor: 'Bleu Amoure',
    productType: 'rings',
    tags: ['silver', 'everyday', 'bestseller'],
    priceRange: {minVariantPrice: price('4500')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=1000&fit=crop&q=90', 'Silver Ring'), img('https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800&h=1000&fit=crop&q=90')]},
    variants: {nodes: [variant('4500')]},
    availableForSale: true,
  },
  {
    id: 'p-012',
    handle: 'silver-anklet-pair',
    title: 'Silver Payal Anklet Pair',
    vendor: 'Bleu Amoure',
    productType: 'anklets',
    tags: ['silver', 'everyday'],
    priceRange: {minVariantPrice: price('3200')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=1000&fit=crop&q=90', 'Silver Anklet')]},
    variants: {nodes: [variant('3200')]},
    availableForSale: true,
  },
  {
    id: 'p-013',
    handle: 'silver-oxidised-cuff',
    title: 'Oxidised Silver Cuff',
    vendor: 'Bleu Amoure',
    productType: 'bracelets',
    tags: ['silver', 'statement'],
    priceRange: {minVariantPrice: price('5800')},
    compareAtPriceRange: {minVariantPrice: price('7000')},
    images: {nodes: [img('https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&h=1000&fit=crop&q=90', 'Silver Cuff')]},
    variants: {nodes: [variant('5800', '7000')]},
    availableForSale: true,
  },

  // ── Modern ───────────────────────────────────────────────────────────────
  {
    id: 'p-014',
    handle: 'modern-drop-earrings',
    title: 'Modern Drop Earrings',
    vendor: 'Bleu Amoure',
    productType: 'earrings',
    tags: ['modern', 'everyday', 'new'],
    priceRange: {minVariantPrice: price('8500')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=1000&fit=crop&q=90', 'Modern Drop')]},
    variants: {nodes: [variant('8500')]},
    availableForSale: true,
  },
  {
    id: 'p-015',
    handle: 'geometric-gold-ring',
    title: 'Geometric Gold Ring',
    vendor: 'Bleu Amoure',
    productType: 'rings',
    tags: ['modern', 'everyday'],
    priceRange: {minVariantPrice: price('6500')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=1000&fit=crop&q=90', 'Geometric Ring')]},
    variants: {nodes: [variant('6500')]},
    availableForSale: true,
  },
  {
    id: 'p-016',
    handle: 'modern-layered-necklace',
    title: 'Layered Chain Necklace',
    vendor: 'Bleu Amoure',
    productType: 'necklaces',
    tags: ['modern', 'everyday'],
    priceRange: {minVariantPrice: price('7200')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&h=1000&fit=crop&q=90', 'Layered Necklace')]},
    variants: {nodes: [variant('7200')]},
    availableForSale: true,
  },

  // ── Bridal / Navratna ────────────────────────────────────────────────────
  {
    id: 'p-017',
    handle: 'bridal-maangtika-set',
    title: 'Bridal Maangtika Set',
    vendor: 'Bleu Amoure',
    productType: 'maangtika',
    tags: ['bridal', 'bestseller'],
    priceRange: {minVariantPrice: price('18000')},
    compareAtPriceRange: {minVariantPrice: price('22000')},
    images: {nodes: [img('https://images.unsplash.com/photo-1573408301185-9521e7d27e13?w=800&h=1000&fit=crop&q=90', 'Bridal Maangtika')]},
    variants: {nodes: [variant('18000', '22000')]},
    availableForSale: true,
  },
  {
    id: 'p-018',
    handle: 'navratna-pendant-necklace',
    title: 'Navratna Pendant Necklace',
    vendor: 'Bleu Amoure',
    productType: 'necklaces',
    tags: ['navratna', 'statement'],
    priceRange: {minVariantPrice: price('35000')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=1000&fit=crop&q=90', 'Navratna Pendant')]},
    variants: {nodes: [variant('35000')]},
    availableForSale: true,
  },
  {
    id: 'p-019',
    handle: 'rajasthani-bangle-set',
    title: 'Rajasthani Bangle Set',
    vendor: 'Bleu Amoure',
    productType: 'bangles',
    tags: ['rajasthani', 'colorful', 'new'],
    priceRange: {minVariantPrice: price('15000')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1602173574767-37c590cd1ae3?w=800&h=1000&fit=crop&q=90', 'Rajasthani Bangles')]},
    variants: {nodes: [variant('15000')]},
    availableForSale: true,
  },
  {
    id: 'p-020',
    handle: 'bridal-complete-set',
    title: 'Bridal Complete Jewelry Set',
    vendor: 'Bleu Amoure',
    productType: 'sets',
    tags: ['bridal', 'kundan', 'bestseller'],
    priceRange: {minVariantPrice: price('95000')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800&h=1000&fit=crop&q=90', 'Bridal Set')]},
    variants: {nodes: [variant('95000')]},
    availableForSale: true,
  },
  {
    id: 'p-021',
    handle: 'pearl-drop-earrings',
    title: 'Pearl Drop Earrings',
    vendor: 'Bleu Amoure',
    productType: 'earrings',
    tags: ['modern', 'everyday', 'new'],
    priceRange: {minVariantPrice: price('7800')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=1000&fit=crop&q=90', 'Pearl Earrings')]},
    variants: {nodes: [variant('7800')]},
    availableForSale: true,
  },
  {
    id: 'p-022',
    handle: 'emerald-cocktail-ring',
    title: 'Emerald Cocktail Ring',
    vendor: 'Bleu Amoure',
    productType: 'rings',
    tags: ['polki', 'statement', 'new'],
    priceRange: {minVariantPrice: price('28500')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=1000&fit=crop&q=90', 'Emerald Ring')]},
    variants: {nodes: [variant('28500')]},
    availableForSale: true,
  },
  {
    id: 'p-023',
    handle: 'antique-gold-haaram',
    title: 'Antique Gold Haaram',
    vendor: 'Bleu Amoure',
    productType: 'necklaces',
    tags: ['temple', 'statement', 'bestseller'],
    priceRange: {minVariantPrice: price('55000')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&h=1000&fit=crop&q=90', 'Gold Haaram')]},
    variants: {nodes: [variant('55000')]},
    availableForSale: true,
  },
  {
    id: 'p-024',
    handle: 'silver-toe-rings-set',
    title: 'Silver Toe Ring Set',
    vendor: 'Bleu Amoure',
    productType: 'anklets',
    tags: ['silver', 'everyday'],
    priceRange: {minVariantPrice: price('1800')},
    compareAtPriceRange: null,
    images: {nodes: [img('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=1000&fit=crop&q=90', 'Toe Rings')]},
    variants: {nodes: [variant('1800')]},
    availableForSale: true,
  },
];

// ── Filter helpers ────────────────────────────────────────────────────────────

export const CATEGORIES = [
  {id: 'earrings',   label: 'Earrings'},
  {id: 'necklaces',  label: 'Necklaces'},
  {id: 'bracelets',  label: 'Bracelets'},
  {id: 'rings',      label: 'Rings'},
  {id: 'bangles',    label: 'Bangles'},
  {id: 'sets',       label: 'Sets'},
  {id: 'maangtika',  label: 'Maangtika'},
  {id: 'anklets',    label: 'Anklets'},
];

export const COLLECTIONS = [
  {id: 'kundan',      label: 'Kundan'},
  {id: 'polki',       label: 'Polki'},
  {id: 'temple',      label: 'Temple'},
  {id: 'silver',      label: 'Silver'},
  {id: 'modern',      label: 'Modern'},
  {id: 'navratna',    label: 'Navratna'},
  {id: 'rajasthani',  label: 'Rajasthani'},
  {id: 'bridal',      label: 'Bridal'},
];

export const PRICE_RANGES = [
  {id: 'under-10k',   label: 'Under ₹10,000',     min: 0,      max: 10000},
  {id: '10k-25k',     label: '₹10,000 – ₹25,000', min: 10000,  max: 25000},
  {id: '25k-50k',     label: '₹25,000 – ₹50,000', min: 25000,  max: 50000},
  {id: 'above-50k',   label: 'Above ₹50,000',     min: 50000,  max: Infinity},
];

export const SORT_OPTIONS = [
  {id: 'featured',    label: 'Featured'},
  {id: 'price-asc',   label: 'Price: Low to High'},
  {id: 'price-desc',  label: 'Price: High to Low'},
  {id: 'newest',      label: 'Newest First'},
  {id: 'name-asc',    label: 'Name: A–Z'},
];

// ── Filter logic ──────────────────────────────────────────────────────────────

export interface FilterState {
  category: string | null;
  collections: string[];
  priceRange: string | null;
  special: string | null;   // 'new' | 'bestseller' | 'sale'
  sort: string;
}

export function filterAndSort(products: Product[], filters: FilterState): Product[] {
  let result = [...products];

  // Category
  if (filters.category) {
    result = result.filter((p) => p.productType === filters.category);
  }

  // Collections
  if (filters.collections.length > 0) {
    result = result.filter((p) =>
      filters.collections.some((c) => p.tags.includes(c)),
    );
  }

  // Price range
  if (filters.priceRange) {
    const range = PRICE_RANGES.find((r) => r.id === filters.priceRange);
    if (range) {
      result = result.filter((p) => {
        const amt = parseFloat(p.priceRange.minVariantPrice.amount);
        return amt >= range.min && amt <= range.max;
      });
    }
  }

  // Special
  if (filters.special === 'new') {
    result = result.filter((p) => p.tags.includes('new'));
  } else if (filters.special === 'bestseller') {
    result = result.filter((p) => p.tags.includes('bestseller'));
  } else if (filters.special === 'sale') {
    result = result.filter((p) => p.compareAtPriceRange !== null);
  }

  // Sort
  switch (filters.sort) {
    case 'price-asc':
      result.sort((a, b) =>
        parseFloat(a.priceRange.minVariantPrice.amount) -
        parseFloat(b.priceRange.minVariantPrice.amount),
      );
      break;
    case 'price-desc':
      result.sort((a, b) =>
        parseFloat(b.priceRange.minVariantPrice.amount) -
        parseFloat(a.priceRange.minVariantPrice.amount),
      );
      break;
    case 'newest':
      result = result.filter((p) => p.tags.includes('new')).concat(
        result.filter((p) => !p.tags.includes('new')),
      );
      break;
    case 'name-asc':
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    default:
      // featured — no sort, natural order
      break;
  }

  return result;
}

// For easy re-export
export const MOCK_BESTSELLERS = ALL_PRODUCTS.filter((p) =>
  p.tags.includes('bestseller'),
);