/**
 * MOCK NAV DATA — Exact Shopify API shape
 *
 * Matches what HEADER_QUERY and FOOTER_QUERY return from Shopify.
 * When you connect Shopify, replace the fallback in root.tsx:
 *   loadCriticalData() → remove the try/catch, use storefront.query()
 *   loadDeferredData()  → remove the catch fallback
 *
 * The MenuItem type mirrors Shopify's MenuItem GraphQL type exactly.
 */

// ── Shopify MenuItem shape (from MENU_FRAGMENT) ───────────────────────────
export interface MenuItem {
    id: string;
    resourceId: string | null;
    tags: string[];
    title: string;
    type: string;    // 'HTTP' | 'CATALOG' | 'COLLECTION' | 'PRODUCT' | 'PAGE' | 'BLOG'
    url: string;
    items: MenuItem[];
  }
  
  export interface ShopifyMenu {
    id: string;
    items: MenuItem[];
  }
  
  // Mirrors HEADER_QUERY → { shop, menu }
  export interface HeaderData {
    shop: {
      id: string;
      name: string;
      description: string;
      primaryDomain: { url: string };
      brand: {
        logo: { image: { url: string } } | null;
      };
    };
    menu: ShopifyMenu | null;
  }
  
  // Mirrors FOOTER_QUERY → { menu }
  export interface FooterData {
    menu: ShopifyMenu | null;
  }
  
  // ── Mock Header Data ──────────────────────────────────────────────────────
  
  export const MOCK_HEADER: HeaderData = {
    shop: {
      id: 'gid://shopify/Shop/1',
      name: 'Bleu Amoure',
      description: 'Where Every Gem Tells a Blue Love Story.',
      primaryDomain: { url: 'https://bleuamoure.com' },
      brand: { logo: null },
    },
    menu: {
      id: 'gid://shopify/Menu/main-menu',
      items: [
        {
          id: 'nav-collections',
          resourceId: null,
          tags: [],
          title: 'Collections',
          type: 'HTTP',
          url: '/collections',
          items: [
            { id: 'c-all',          resourceId: null, tags: [], title: 'All Jewelry',    type: 'HTTP', url: '/collections/all',          items: [] },
            { id: 'c-kundan',       resourceId: null, tags: [], title: 'Kundan',          type: 'HTTP', url: '/collections/kundan',        items: [] },
            { id: 'c-polki',        resourceId: null, tags: [], title: 'Polki',           type: 'HTTP', url: '/collections/polki',         items: [] },
            { id: 'c-temple',       resourceId: null, tags: [], title: 'Temple',          type: 'HTTP', url: '/collections/temple',        items: [] },
            { id: 'c-navratna',     resourceId: null, tags: [], title: 'Navratna',        type: 'HTTP', url: '/collections/navratna',      items: [] },
            { id: 'c-silver',       resourceId: null, tags: [], title: 'Silver',          type: 'HTTP', url: '/collections/silver',        items: [] },
            { id: 'c-modern',       resourceId: null, tags: [], title: 'Modern',          type: 'HTTP', url: '/collections/modern',        items: [] },
            { id: 'c-bridal',       resourceId: null, tags: [], title: 'Ethnic Bridal',   type: 'HTTP', url: '/collections/ethnic-bridal', items: [] },
            { id: 'c-rajasthani',   resourceId: null, tags: [], title: 'Rajasthani',      type: 'HTTP', url: '/collections/rajasthani',   items: [] },
          ],
        },
        {
          id: 'nav-new',
          resourceId: null,
          tags: [],
          title: 'New Arrivals',
          type: 'HTTP',
          url: '/collections/all?special=new-arrival',
          items: [],
        },
        {
          id: 'nav-gifting',
          resourceId: null,
          tags: [],
          title: 'Gifting',
          type: 'HTTP',
          url: '/gifting',
          items: [],
        },
        {
          id: 'nav-journal',
          resourceId: null,
          tags: [],
          title: 'Journal',
          type: 'HTTP',
          url: '/journal',
          items: [],
        },
        {
          id: 'nav-about',
          resourceId: null,
          tags: [],
          title: 'About',
          type: 'HTTP',
          url: '/about',
          items: [],
        },
      ],
    },
  };
  
  // ── Mock Footer Data ──────────────────────────────────────────────────────
  
  export const MOCK_FOOTER: FooterData = {
    menu: {
      id: 'gid://shopify/Menu/footer',
      items: [
        {
          id: 'f-collections',
          resourceId: null,
          tags: [],
          title: 'Collections',
          type: 'HTTP',
          url: '/collections',
          items: [
            { id: 'fc-kundan',   resourceId: null, tags: [], title: 'Kundan',        type: 'HTTP', url: '/collections/kundan',        items: [] },
            { id: 'fc-polki',    resourceId: null, tags: [], title: 'Polki',         type: 'HTTP', url: '/collections/polki',         items: [] },
            { id: 'fc-temple',   resourceId: null, tags: [], title: 'Temple',        type: 'HTTP', url: '/collections/temple',        items: [] },
            { id: 'fc-silver',   resourceId: null, tags: [], title: 'Silver',        type: 'HTTP', url: '/collections/silver',        items: [] },
            { id: 'fc-modern',   resourceId: null, tags: [], title: 'Modern',        type: 'HTTP', url: '/collections/modern',        items: [] },
            { id: 'fc-bridal',   resourceId: null, tags: [], title: 'Ethnic Bridal', type: 'HTTP', url: '/collections/ethnic-bridal', items: [] },
            { id: 'fc-raj',      resourceId: null, tags: [], title: 'Rajasthani',    type: 'HTTP', url: '/collections/rajasthani',   items: [] },
          ],
        },
        {
          id: 'f-help',
          resourceId: null,
          tags: [],
          title: 'Help',
          type: 'HTTP',
          url: '/faq',
          items: [
            { id: 'fh-faq',       resourceId: null, tags: [], title: 'FAQ',             type: 'HTTP', url: '/faq',               items: [] },
            { id: 'fh-contact',   resourceId: null, tags: [], title: 'Contact Us',      type: 'HTTP', url: '/contact',           items: [] },
            { id: 'fh-shipping',  resourceId: null, tags: [], title: 'Shipping Policy', type: 'HTTP', url: '/policies/shipping', items: [] },
            { id: 'fh-returns',   resourceId: null, tags: [], title: 'Returns',         type: 'HTTP', url: '/policies/returns',  items: [] },
            { id: 'fh-privacy',   resourceId: null, tags: [], title: 'Privacy Policy',  type: 'HTTP', url: '/policies/privacy',  items: [] },
          ],
        },
        {
          id: 'f-company',
          resourceId: null,
          tags: [],
          title: 'Company',
          type: 'HTTP',
          url: '/about',
          items: [
            { id: 'fco-about',    resourceId: null, tags: [], title: 'About Us',    type: 'HTTP', url: '/about',   items: [] },
            { id: 'fco-gifting',  resourceId: null, tags: [], title: 'Gifting',     type: 'HTTP', url: '/gifting', items: [] },
            { id: 'fco-journal',  resourceId: null, tags: [], title: 'Journal',     type: 'HTTP', url: '/journal', items: [] },
          ],
        },
      ],
    },
  };
  
  // ── Category shortcuts for mega menu ─────────────────────────────────────
  
  export const MENU_CATEGORIES = [
    { label: 'Earrings',   href: '/collections/all?category=earrings'   },
    { label: 'Necklaces',  href: '/collections/all?category=necklaces'  },
    { label: 'Bracelets',  href: '/collections/all?category=bracelets'  },
    { label: 'Rings',      href: '/collections/all?category=rings'      },
    { label: 'Sets',       href: '/collections/all?category=sets'       },
    { label: 'Bangles',    href: '/collections/all?category=bangles'    },
    { label: 'Anklets',    href: '/collections/all?category=anklets'    },
    { label: 'Maangtika',  href: '/collections/all?category=maangtika'  },
  ];
  
  // Mood labels per collection handle (used in mega menu cards)
  export const COLLECTION_MOODS: Record<string, string> = {
    all:           'Radiant',
    kundan:        'Regal',
    polki:         'Luminous',
    temple:        'Pure',
    navratna:      'Heritage',
    silver:        'Minimal',
    modern:        'Gentle',
    'ethnic-bridal': 'Bridal',
    rajasthani:    'Heritage',
  };
  
  // Announcement messages (rotated in bar)
  export const ANNOUNCEMENT_MESSAGES = [
    { text: 'Free shipping on orders above ₹999',       href: null },
    { text: 'New Arrivals — Explore the Blue Love Collection', href: '/collections/all?special=new' },
    { text: 'Gift packaging available on every order 💙', href: '/gifting' },
    { text: 'Handpicked jewelry, crafted with quiet luxury', href: null },
  ];