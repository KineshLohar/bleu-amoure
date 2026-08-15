/**
 * GIFT DATA — Bleu Amoure
 *
 * Complete data layer for the gifting system.
 * All mock, mirrors exact Shopify product API shapes.
 *
 * When connecting Shopify:
 *   Curated boxes  → products tagged 'gift-box'
 *   Builder items  → products tagged 'giftable'
 *   Box styles     → products tagged 'gift-packaging'
 *   Query via:       storefront.query(GIFTS_QUERY)
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export interface GiftProduct {
    id: string;
    handle: string;
    title: string;
    productType: string;
    tags: string[];
    price: string;          // INR
    image: string;
    hoverImage?: string;
    availableForSale: boolean;
  }
  
  export interface BoxStyle {
    id: string;
    name: string;
    description: string;
    material: string;
    price: string;          // "0" = free (included)
    image: string;
    featured?: boolean;
  }
  
  export interface CuratedBox {
    id: string;
    handle: string;
    name: string;
    tagline: string;
    description: string;
    occasion: string;
    mood: string;
    price: string;
    image: string;
    openImage: string;
    includes: string[];
    productIds: string[];
    availableForSale: boolean;
  }
  
  export interface Occasion {
    id: string;
    label: string;
    description: string;
  }
  
  // ─── Occasions ────────────────────────────────────────────────────────────────
  
  export const OCCASIONS: Occasion[] = [
    {
      id: 'wedding',
      label: 'Wedding',
      description: 'For the beginning of everything.',
    },
    {
      id: 'anniversary',
      label: 'Anniversary',
      description: 'For the love that has grown quieter and deeper.',
    },
    {
      id: 'birthday',
      label: 'Birthday',
      description: 'The one that deserves more than a card.',
    },
    {
      id: 'festival',
      label: 'Festival',
      description: 'For the season that calls for gold.',
    },
    {
      id: 'personal',
      label: 'Just Because',
      description: 'The best reason of all.',
    },
  ];
  
  // ─── Box Styles ───────────────────────────────────────────────────────────────
  
  export const BOX_STYLES: BoxStyle[] = [
    {
      id: 'box-classic',
      name: 'Classic',
      description: 'Navy matte box with gold-embossed lid',
      material: 'Matte cardstock · Gold foil embossing · Velvet base',
      price: '0',
      image:
        'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=600&h=600&fit=crop&q=90',
    },
    {
      id: 'box-premium',
      name: 'Premium',
      description: 'Rigid box with velvet interior and satin ribbon',
      material: 'Rigid board · Navy velvet interior · Satin pull ribbon',
      price: '299',
      image:
        'https://images.unsplash.com/photo-1512909006721-3d6018887383?w=600&h=600&fit=crop&q=90',
      featured: true,
    },
    {
      id: 'box-royal',
      name: 'Royal Velvet',
      description: 'Velvet exterior with wax seal and gold clasp',
      material: 'Navy velvet exterior · Velvet interior · Wax seal · Gold clasp',
      price: '599',
      image:
        'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=600&h=600&fit=crop&q=90',
    },
  ];
  
  // ─── Builder Products ─────────────────────────────────────────────────────────
  
  export const BUILDER_PRODUCTS: GiftProduct[] = [
    // ── Earrings
    {
      id: 'bp-001',
      handle: 'kundan-jhumka-gold',
      title: 'Kundan Jhumka in Gold',
      productType: 'earrings',
      tags: ['kundan', 'giftable', 'bridal'],
      price: '18500',
      image:
        'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=750&fit=crop&q=90',
      availableForSale: true,
    },
    {
      id: 'bp-002',
      handle: 'temple-jhumka-earrings',
      title: 'Temple Jhumka Earrings',
      productType: 'earrings',
      tags: ['temple', 'giftable'],
      price: '12500',
      image:
        'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=750&fit=crop&q=90',
      availableForSale: true,
    },
    {
      id: 'bp-003',
      handle: 'modern-drop-earrings',
      title: 'Modern Drop Earrings',
      productType: 'earrings',
      tags: ['modern', 'giftable', 'everyday'],
      price: '8500',
      image:
        'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=750&fit=crop&q=90',
      availableForSale: true,
    },
    // ── Necklaces
    {
      id: 'bp-004',
      handle: 'royal-kundan-choker',
      title: 'Royal Kundan Choker',
      productType: 'necklaces',
      tags: ['kundan', 'giftable', 'bridal', 'statement'],
      price: '45000',
      image:
        'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&h=750&fit=crop&q=90',
      availableForSale: true,
    },
    {
      id: 'bp-005',
      handle: 'temple-lakshmi-pendant',
      title: 'Lakshmi Temple Pendant',
      productType: 'necklaces',
      tags: ['temple', 'giftable'],
      price: '16500',
      image:
        'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&h=750&fit=crop&q=90',
      availableForSale: true,
    },
    {
      id: 'bp-006',
      handle: 'navratna-pendant-necklace',
      title: 'Navratna Pendant',
      productType: 'necklaces',
      tags: ['navratna', 'giftable', 'heritage'],
      price: '35000',
      image:
        'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&h=750&fit=crop&q=90',
      availableForSale: true,
    },
    {
      id: 'bp-007',
      handle: 'modern-layered-necklace',
      title: 'Layered Chain Necklace',
      productType: 'necklaces',
      tags: ['modern', 'giftable', 'everyday'],
      price: '7200',
      image:
        'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&h=750&fit=crop&q=90',
      availableForSale: true,
    },
    // ── Rings
    {
      id: 'bp-008',
      handle: 'silver-filigree-ring',
      title: 'Silver Filigree Ring',
      productType: 'rings',
      tags: ['silver', 'giftable', 'everyday'],
      price: '4500',
      image:
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=750&fit=crop&q=90',
      availableForSale: true,
    },
    {
      id: 'bp-009',
      handle: 'geometric-gold-ring',
      title: 'Geometric Gold Ring',
      productType: 'rings',
      tags: ['modern', 'giftable'],
      price: '6500',
      image:
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=750&fit=crop&q=90',
      availableForSale: true,
    },
    // ── Bangles
    {
      id: 'bp-010',
      handle: 'polki-kada-bangle',
      title: 'Polki Kada Bangle',
      productType: 'bangles',
      tags: ['polki', 'giftable', 'statement'],
      price: '28000',
      image:
        'https://images.unsplash.com/photo-1602173574767-37c590cd1ae3?w=600&h=750&fit=crop&q=90',
      availableForSale: true,
    },
    {
      id: 'bp-011',
      handle: 'kundan-bangle-set',
      title: 'Kundan Bangle Set',
      productType: 'bangles',
      tags: ['kundan', 'giftable', 'bridal'],
      price: '32000',
      image:
        'https://images.unsplash.com/photo-1602173574767-37c590cd1ae3?w=600&h=750&fit=crop&q=90',
      availableForSale: true,
    },
    // ── Maangtika
    {
      id: 'bp-012',
      handle: 'bridal-maangtika-set',
      title: 'Bridal Maangtika',
      productType: 'maangtika',
      tags: ['bridal', 'giftable', 'kundan'],
      price: '18000',
      image:
        'https://images.unsplash.com/photo-1573408301185-9521e7d27e13?w=600&h=750&fit=crop&q=90',
      availableForSale: true,
    },
    {
      id: 'bp-013',
      handle: 'kundan-maang-tikka',
      title: 'Kundan Maang Tikka',
      productType: 'maangtika',
      tags: ['kundan', 'giftable'],
      price: '12000',
      image:
        'https://images.unsplash.com/photo-1573408301185-9521e7d27e13?w=600&h=750&fit=crop&q=90',
      availableForSale: true,
    },
  ];
  
  // ─── Curated Gift Boxes ───────────────────────────────────────────────────────
  
  export const CURATED_BOXES: CuratedBox[] = [
    {
      id: 'cb-001',
      handle: 'wedding-gift-box',
      name: 'Wedding Gift Box',
      tagline: 'For the beginning of everything.',
      description:
        'A complete bridal set chosen for the woman who is stepping into the most significant chapter of her life. Kundan craftsmanship, royal presentation.',
      occasion: 'Wedding',
      mood: 'Regal',
      price: '82000',
      image:
        'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=900&h=1100&fit=crop&q=95',
      openImage:
        'https://images.unsplash.com/photo-1573408301185-9521e7d27e13?w=900&h=1100&fit=crop&q=95',
      includes: [
        'Royal Kundan Choker',
        'Kundan Jhumka Earrings',
        'Bridal Maangtika',
        'Royal Velvet Gift Box',
        'Velvet pouch per piece',
        'Handwritten blessing card',
      ],
      productIds: ['bp-004', 'bp-001', 'bp-012'],
      availableForSale: true,
    },
    {
      id: 'cb-002',
      handle: 'anniversary-gift-box',
      name: 'Anniversary Gift Box',
      tagline: 'For the love that has grown quieter and deeper.',
      description:
        'Three pieces chosen to be worn every day — a pendant, earrings, and ring that say nothing loudly and everything quietly.',
      occasion: 'Anniversary',
      mood: 'Intimate',
      price: '38000',
      image:
        'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=900&h=1100&fit=crop&q=95',
      openImage:
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&h=1100&fit=crop&q=95',
      includes: [
        'Lakshmi Temple Pendant',
        'Modern Drop Earrings',
        'Silver Filigree Ring',
        'Premium Gift Box',
        'Handwritten message card',
      ],
      productIds: ['bp-005', 'bp-003', 'bp-008'],
      availableForSale: true,
    },
    {
      id: 'cb-003',
      handle: 'bridal-jewellery-set',
      name: 'Bridal Complete Set',
      tagline: 'A complete story, told in gold.',
      description:
        'The full bridal edit — maangtika, choker, and bangles — for the woman who will wear them once and remember them always.',
      occasion: 'Bridal',
      mood: 'Complete',
      price: '110000',
      image:
        'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=900&h=1100&fit=crop&q=95',
      openImage:
        'https://images.unsplash.com/photo-1602173574767-37c590cd1ae3?w=900&h=1100&fit=crop&q=95',
      includes: [
        'Bridal Maangtika',
        'Royal Kundan Choker',
        'Kundan Bangle Set of 6',
        'Royal Velvet Gift Box',
        'Individual velvet pouch per piece',
        'Wax-sealed blessing card',
      ],
      productIds: ['bp-012', 'bp-004', 'bp-011'],
      availableForSale: true,
    },
    {
      id: 'cb-004',
      handle: 'festive-celebration-box',
      name: 'Festive Celebration Box',
      tagline: 'For the season that calls for gold.',
      description:
        'Pieces that come alive under festival lights — the Navratna pendant, temple jhumkas, and polki bangle together.',
      occasion: 'Festival',
      mood: 'Vivid',
      price: '57000',
      image:
        'https://images.unsplash.com/photo-1602173574767-37c590cd1ae3?w=900&h=1100&fit=crop&q=95',
      openImage:
        'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900&h=1100&fit=crop&q=95',
      includes: [
        'Navratna Pendant',
        'Temple Jhumka Earrings',
        'Polki Kada Bangle',
        'Premium Gift Box',
        'Message card',
      ],
      productIds: ['bp-006', 'bp-002', 'bp-010'],
      availableForSale: true,
    },
    {
      id: 'cb-005',
      handle: 'everyday-elegance-box',
      name: 'Everyday Elegance Box',
      tagline: 'For the woman who wears beauty like it belongs.',
      description:
        'Three understated pieces for daily life — a ring, drop earrings, and a layered necklace. Nothing that announces itself.',
      occasion: 'Birthday',
      mood: 'Gentle',
      price: '21000',
      image:
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900&h=1100&fit=crop&q=95',
      openImage:
        'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900&h=1100&fit=crop&q=95',
      includes: [
        'Geometric Gold Ring',
        'Modern Drop Earrings',
        'Layered Chain Necklace',
        'Classic Gift Box',
        'Message card',
      ],
      productIds: ['bp-009', 'bp-003', 'bp-007'],
      availableForSale: true,
    },
    {
      id: 'cb-006',
      handle: 'royal-heritage-box',
      name: 'Royal Heritage Box',
      tagline: 'For the moment that defines an era.',
      description:
        'The most complete expression of Bleu Amoure. Kundan choker, polki bangles, temple jhumkas — in our Royal Velvet box with a velvet pouch per piece.',
      occasion: 'Special Occasion',
      mood: 'Majestic',
      price: '140000',
      image:
        'https://images.unsplash.com/photo-1573408301185-9521e7d27e13?w=900&h=1100&fit=crop&q=95',
      openImage:
        'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=900&h=1100&fit=crop&q=95',
      includes: [
        'Royal Kundan Choker',
        'Kundan Jhumka Earrings',
        'Polki Kada Bangle',
        'Bridal Maangtika',
        'Royal Velvet Gift Box',
        'Velvet pouch per piece',
        'Wax-sealed handwritten card',
      ],
      productIds: ['bp-004', 'bp-001', 'bp-010', 'bp-012'],
      availableForSale: true,
    },
  ];
  
  // ─── Helpers ──────────────────────────────────────────────────────────────────
  
  /** Format INR price */
  export function formatPrice(amount: string | number): string {
    const n = typeof amount === 'string' ? parseFloat(amount) : amount;
    if (isNaN(n)) return '—';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(n);
  }
  
  /** Get product by ID */
  export function getProductById(id: string): GiftProduct | undefined {
    return BUILDER_PRODUCTS.find((p) => p.id === id);
  }
  
  /** Get products for a curated box */
  export function getBoxProducts(box: CuratedBox): GiftProduct[] {
    return box.productIds
      .map((id) => getProductById(id))
      .filter(Boolean) as GiftProduct[];
  }
  
  /** Get box style by ID */
  export function getBoxStyle(id: string): BoxStyle | undefined {
    return BOX_STYLES.find((b) => b.id === id);
  }
  
  /** Builder product categories */
  export const BUILDER_CATEGORIES = [
    {id: 'all',       label: 'All Pieces'},
    {id: 'earrings',  label: 'Earrings'},
    {id: 'necklaces', label: 'Necklaces'},
    {id: 'bangles',   label: 'Bangles'},
    {id: 'rings',     label: 'Rings'},
    {id: 'maangtika', label: 'Maangtika'},
  ];
  
  /** Maximum items in custom builder */
  export const BUILDER_MAX_ITEMS = 5;