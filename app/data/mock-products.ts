/**
 * MOCK PRODUCTS — Bleu Amoure
 * Matches Shopify Product API shape exactly
 * When connecting Shopify, just replace the import
 */

export interface Product {
  id: string;
  handle: string;
  title: string;
  vendor: string;
  productType: string;
  tags: string[];
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  compareAtPriceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  } | null;
  images: {
    nodes: Array<{
      id: string;
      url: string;
      altText: string | null;
      width: number;
      height: number;
    }>;
  };
  variants: {
    nodes: Array<{
      id: string;
      title: string;
      availableForSale: boolean;
      price: {
        amount: string;
        currencyCode: string;
      };
      compareAtPrice: {
        amount: string;
        currencyCode: string;
      } | null;
    }>;
  };
}

export const MOCK_BESTSELLERS: Product[] = [
  {
    id: 'gid://shopify/Product/1',
    handle: 'royal-kundan-choker',
    title: 'Royal Kundan Choker',
    vendor: 'Bleu Amoure',
    productType: 'Necklace',
    tags: ['bestseller', 'kundan', 'bridal'],
    priceRange: {
      minVariantPrice: {
        amount: '45000',
        currencyCode: 'INR',
      },
    },
    compareAtPriceRange: null,
    images: {
      nodes: [
        {
          id: 'gid://shopify/ProductImage/1',
          url: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&h=1000&fit=crop&q=90',
          altText: 'Royal Kundan Choker',
          width: 800,
          height: 1000,
        },
        {
          id: 'gid://shopify/ProductImage/2',
          url: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800&h=1000&fit=crop&q=90',
          altText: 'Royal Kundan Choker detail',
          width: 800,
          height: 1000,
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'gid://shopify/ProductVariant/1',
          title: 'Default',
          availableForSale: true,
          price: {
            amount: '45000',
            currencyCode: 'INR',
          },
          compareAtPrice: null,
        },
      ],
    },
  },
  {
    id: 'gid://shopify/Product/2',
    handle: 'temple-jhumka-earrings',
    title: 'Temple Jhumka Earrings',
    vendor: 'Bleu Amoure',
    productType: 'Earrings',
    tags: ['bestseller', 'temple', 'traditional'],
    priceRange: {
      minVariantPrice: {
        amount: '12500',
        currencyCode: 'INR',
      },
    },
    compareAtPriceRange: {
      minVariantPrice: {
        amount: '15000',
        currencyCode: 'INR',
      },
    },
    images: {
      nodes: [
        {
          id: 'gid://shopify/ProductImage/3',
          url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=1000&fit=crop&q=90',
          altText: 'Temple Jhumka Earrings',
          width: 800,
          height: 1000,
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'gid://shopify/ProductVariant/2',
          title: 'Default',
          availableForSale: true,
          price: {
            amount: '12500',
            currencyCode: 'INR',
          },
          compareAtPrice: {
            amount: '15000',
            currencyCode: 'INR',
          },
        },
      ],
    },
  },
  {
    id: 'gid://shopify/Product/3',
    handle: 'polki-kada-bangle',
    title: 'Polki Kada Bangle',
    vendor: 'Bleu Amoure',
    productType: 'Bangle',
    tags: ['bestseller', 'polki', 'statement'],
    priceRange: {
      minVariantPrice: {
        amount: '28000',
        currencyCode: 'INR',
      },
    },
    compareAtPriceRange: null,
    images: {
      nodes: [
        {
          id: 'gid://shopify/ProductImage/4',
          url: 'https://images.unsplash.com/photo-1602173574767-37c590cd1ae3?w=800&h=1000&fit=crop&q=90',
          altText: 'Polki Kada Bangle',
          width: 800,
          height: 1000,
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'gid://shopify/ProductVariant/3',
          title: 'Default',
          availableForSale: true,
          price: {
            amount: '28000',
            currencyCode: 'INR',
          },
          compareAtPrice: null,
        },
      ],
    },
  },
  {
    id: 'gid://shopify/Product/4',
    handle: 'navratna-pendant-necklace',
    title: 'Navratna Pendant Necklace',
    vendor: 'Bleu Amoure',
    productType: 'Necklace',
    tags: ['bestseller', 'navratna', 'heritage'],
    priceRange: {
      minVariantPrice: {
        amount: '35000',
        currencyCode: 'INR',
      },
    },
    compareAtPriceRange: null,
    images: {
      nodes: [
        {
          id: 'gid://shopify/ProductImage/5',
          url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=1000&fit=crop&q=90',
          altText: 'Navratna Pendant Necklace',
          width: 800,
          height: 1000,
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'gid://shopify/ProductVariant/4',
          title: 'Default',
          availableForSale: true,
          price: {
            amount: '35000',
            currencyCode: 'INR',
          },
          compareAtPrice: null,
        },
      ],
    },
  },
  {
    id: 'gid://shopify/Product/5',
    handle: 'silver-filigree-ring',
    title: 'Silver Filigree Ring',
    vendor: 'Bleu Amoure',
    productType: 'Ring',
    tags: ['bestseller', 'silver', 'delicate'],
    priceRange: {
      minVariantPrice: {
        amount: '4500',
        currencyCode: 'INR',
      },
    },
    compareAtPriceRange: null,
    images: {
      nodes: [
        {
          id: 'gid://shopify/ProductImage/6',
          url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=1000&fit=crop&q=90',
          altText: 'Silver Filigree Ring',
          width: 800,
          height: 1000,
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'gid://shopify/ProductVariant/5',
          title: 'Default',
          availableForSale: true,
          price: {
            amount: '4500',
            currencyCode: 'INR',
          },
          compareAtPrice: null,
        },
      ],
    },
  },
  {
    id: 'gid://shopify/Product/6',
    handle: 'bridal-maangtika-set',
    title: 'Bridal Maangtika Set',
    vendor: 'Bleu Amoure',
    productType: 'Maangtika',
    tags: ['bestseller', 'bridal', 'statement'],
    priceRange: {
      minVariantPrice: {
        amount: '18000',
        currencyCode: 'INR',
      },
    },
    compareAtPriceRange: {
      minVariantPrice: {
        amount: '22000',
        currencyCode: 'INR',
      },
    },
    images: {
      nodes: [
        {
          id: 'gid://shopify/ProductImage/7',
          url: 'https://images.unsplash.com/photo-1573408301185-9521e7d27e13?w=800&h=1000&fit=crop&q=90',
          altText: 'Bridal Maangtika Set',
          width: 800,
          height: 1000,
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'gid://shopify/ProductVariant/6',
          title: 'Default',
          availableForSale: true,
          price: {
            amount: '18000',
            currencyCode: 'INR',
          },
          compareAtPrice: {
            amount: '22000',
            currencyCode: 'INR',
          },
        },
      ],
    },
  },
  {
    id: 'gid://shopify/Product/7',
    handle: 'modern-drop-earrings',
    title: 'Modern Drop Earrings',
    vendor: 'Bleu Amoure',
    productType: 'Earrings',
    tags: ['bestseller', 'modern', 'everyday'],
    priceRange: {
      minVariantPrice: {
        amount: '8500',
        currencyCode: 'INR',
      },
    },
    compareAtPriceRange: null,
    images: {
      nodes: [
        {
          id: 'gid://shopify/ProductImage/8',
          url: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&h=1000&fit=crop&q=90',
          altText: 'Modern Drop Earrings',
          width: 800,
          height: 1000,
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'gid://shopify/ProductVariant/7',
          title: 'Default',
          availableForSale: true,
          price: {
            amount: '8500',
            currencyCode: 'INR',
          },
          compareAtPrice: null,
        },
      ],
    },
  },
  {
    id: 'gid://shopify/Product/8',
    handle: 'rajasthani-bangle-set',
    title: 'Rajasthani Bangle Set',
    vendor: 'Bleu Amoure',
    productType: 'Bangle',
    tags: ['bestseller', 'rajasthani', 'colorful'],
    priceRange: {
      minVariantPrice: {
        amount: '15000',
        currencyCode: 'INR',
      },
    },
    compareAtPriceRange: null,
    images: {
      nodes: [
        {
          id: 'gid://shopify/ProductImage/9',
          url: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800&h=1000&fit=crop&q=90',
          altText: 'Rajasthani Bangle Set',
          width: 800,
          height: 1000,
        },
      ],
    },
    variants: {
      nodes: [
        {
          id: 'gid://shopify/ProductVariant/8',
          title: 'Set of 6',
          availableForSale: true,
          price: {
            amount: '15000',
            currencyCode: 'INR',
          },
          compareAtPrice: null,
        },
      ],
    },
  },
];