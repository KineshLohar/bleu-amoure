/**
 * MOCK COLLECTIONS — Bleu Amoure
 * Collection metadata: images, moods, descriptions, hero copy
 * Matches Shopify Collection API shape
 * Swap with real storefront.query(COLLECTION_QUERY) when connected
 */

export interface CollectionMeta {
    id: string;
    handle: string;
    title: string;
    description: string;
    // Hero
    hero: {
      eyebrow: string;
      headline: string[];          // split lines — second line renders in gold
      sub: string;
      image: {desktop: string; mobile: string};
      textAlign: 'left' | 'center' | 'right';
    };
    // Editorial
    mood: string;                  // one word — shown as badge
    philosophy: string;            // 1-sentence brand voice statement
    // Related
    related: string[];             // other collection handles
  }
  
  export const COLLECTION_META: Record<string, CollectionMeta> = {
  
    kundan: {
      id: 'gid://shopify/Collection/kundan',
      handle: 'kundan',
      title: 'Kundan',
      description: 'Hand-set stones in 22-carat gold finish. Regal by nature, quiet in presence.',
      hero: {
        eyebrow: 'The Kundan Collection',
        headline: ['Made for Those Who', 'Already Know Royalty.'],
        sub: 'Hand-set stones in 22-carat gold. Worn by generations.',
        image: {
          desktop: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=2400&h=1000&fit=crop&crop=center&q=95',
          mobile:  'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=900&h=1200&fit=crop&crop=center&q=95',
        },
        textAlign: 'left',
      },
      mood: 'Regal',
      philosophy: 'Every stone is placed by an artisan who has spent a lifetime in conversation with gold.',
      related: ['polki', 'temple', 'bridal'],
    },
  
    polki: {
      id: 'gid://shopify/Collection/polki',
      handle: 'polki',
      title: 'Polki',
      description: 'Uncut diamonds in their purest form. Luminous, ancient, irreplaceable.',
      hero: {
        eyebrow: 'The Polki Collection',
        headline: ['Uncut. Unfiltered.', 'Luminous.'],
        sub: 'Diamonds in their most honest form — no faceting, no pretence.',
        image: {
          desktop: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=2400&h=1000&fit=crop&crop=center&q=95',
          mobile:  'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&h=1200&fit=crop&crop=center&q=95',
        },
        textAlign: 'center',
      },
      mood: 'Luminous',
      philosophy: 'There is a kind of beauty that only emerges when you leave a stone exactly as it was found.',
      related: ['kundan', 'navratna'],
    },
  
    temple: {
      id: 'gid://shopify/Collection/temple',
      handle: 'temple',
      title: 'Temple',
      description: 'Rooted in devotion. Worn across lifetimes. Sacred artistry in every piece.',
      hero: {
        eyebrow: 'Temple Jewelry',
        headline: ['Rooted in Devotion,', 'Worn in Life.'],
        sub: 'Sacred art made wearable. Timeless, grounded, pure.',
        image: {
          desktop: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=2400&h=1000&fit=crop&crop=center&q=95',
          mobile:  'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=900&h=1200&fit=crop&crop=center&q=95',
        },
        textAlign: 'left',
      },
      mood: 'Pure',
      philosophy: 'Temple jewelry carries the memory of devotion. We carry that intention into every piece we make.',
      related: ['kundan', 'silver'],
    },
  
    silver: {
      id: 'gid://shopify/Collection/silver',
      handle: 'silver',
      title: 'Silver',
      description: 'Restraint as a form of power. Pure silver, minimal presence, maximum intention.',
      hero: {
        eyebrow: 'Silver Collection',
        headline: ['Restraint Is', 'Its Own Power.'],
        sub: 'Pure silver. Worn every day. Never forgotten.',
        image: {
          desktop: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=2400&h=1000&fit=crop&crop=center&q=95',
          mobile:  'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900&h=1200&fit=crop&crop=center&q=95',
        },
        textAlign: 'right',
      },
      mood: 'Minimal',
      philosophy: 'The most enduring pieces are the ones you forget you are wearing — until someone asks.',
      related: ['modern', 'temple'],
    },
  
    modern: {
      id: 'gid://shopify/Collection/modern',
      handle: 'modern',
      title: 'Modern',
      description: 'For the woman who wears jewelry like she means it. Quiet luxury, daily presence.',
      hero: {
        eyebrow: 'Modern Collection',
        headline: ['For the Woman', 'Who Wears It Daily.'],
        sub: 'Jewelry that moves with you. Clean lines, honest materials.',
        image: {
          desktop: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=2400&h=1000&fit=crop&crop=center&q=95',
          mobile:  'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900&h=1200&fit=crop&crop=center&q=95',
        },
        textAlign: 'center',
      },
      mood: 'Gentle',
      philosophy: 'Modern luxury is not about being seen. It is about knowing — quietly — that what you wear is exceptional.',
      related: ['silver', 'temple'],
    },
  
    navratna: {
      id: 'gid://shopify/Collection/navratna',
      handle: 'navratna',
      title: 'Navratna',
      description: 'Nine sacred gems. Ancient wisdom rendered in gold. Worn for protection, presence, and beauty.',
      hero: {
        eyebrow: 'Navratna Collection',
        headline: ['Nine Stones.', 'One Story.'],
        sub: 'Ancient wisdom. Each gem chosen with intention.',
        image: {
          desktop: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=2400&h=1000&fit=crop&crop=center&q=95',
          mobile:  'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=900&h=1200&fit=crop&crop=center&q=95',
        },
        textAlign: 'left',
      },
      mood: 'Heritage',
      philosophy: 'The Navratna is not decoration. It is intention made visible, worn close to the body.',
      related: ['kundan', 'polki'],
    },
  
    rajasthani: {
      id: 'gid://shopify/Collection/rajasthani',
      handle: 'rajasthani',
      title: 'Rajasthani',
      description: 'The colour and boldness of Rajasthan. Meenakari, lac, and enamel work. Unapologetically alive.',
      hero: {
        eyebrow: 'Rajasthani Collection',
        headline: ['Unapologetically', 'Alive.'],
        sub: 'Meenakari and enamel. Colour without apology.',
        image: {
          desktop: 'https://images.unsplash.com/photo-1602173574767-37c590cd1ae3?w=2400&h=1000&fit=crop&crop=center&q=95',
          mobile:  'https://images.unsplash.com/photo-1602173574767-37c590cd1ae3?w=900&h=1200&fit=crop&crop=center&q=95',
        },
        textAlign: 'center',
      },
      mood: 'Vivid',
      philosophy: 'Rajasthani jewelry was never meant to whisper. It was made to be remembered.',
      related: ['kundan', 'temple'],
    },
  
    'ethnic-bridal': {
      id: 'gid://shopify/Collection/ethnic-bridal',
      handle: 'ethnic-bridal',
      title: 'Ethnic Bridal',
      description: 'Complete sets for the most significant chapter. Chosen once. Worn forever. Passed on.',
      hero: {
        eyebrow: 'Bridal Collection',
        headline: ['For the Chapter', 'That Lasts Forever.'],
        sub: 'Complete sets. Chosen once. Worn across lifetimes.',
        image: {
          desktop: 'https://images.unsplash.com/photo-1573408301185-9521e7d27e13?w=2400&h=1000&fit=crop&crop=center&q=95',
          mobile:  'https://images.unsplash.com/photo-1573408301185-9521e7d27e13?w=900&h=1200&fit=crop&crop=center&q=95',
        },
        textAlign: 'left',
      },
      mood: 'Timeless',
      philosophy: 'A bridal set is the only jewelry a woman buys knowing it will outlast her. We take that seriously.',
      related: ['kundan', 'polki', 'navratna'],
    },
  };
  
  // Fallback for unknown handles
  export const FALLBACK_COLLECTION: CollectionMeta = {
    id: 'gid://shopify/Collection/unknown',
    handle: 'unknown',
    title: 'The Collection',
    description: 'A curated edit of exceptional pieces.',
    hero: {
      eyebrow: 'Bleu Amoure',
      headline: ['The Collection.'],
      sub: 'Handpicked. Considered. Yours.',
      image: {
        desktop: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=2400&h=1000&fit=crop&q=95',
        mobile:  'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=900&h=1200&fit=crop&q=95',
      },
      textAlign: 'center',
    },
    mood: 'Curated',
    philosophy: 'Every piece in this collection was chosen for one reason — it is exceptional.',
    related: ['kundan', 'temple', 'silver'],
  };