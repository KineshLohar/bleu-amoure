/**
 * MOCK PRODUCT DETAIL — Bleu Amoure
 * Extended product data for /products/$handle page
 * Includes: description, materials, care, sizing, multiple images, variants
 * Matches Shopify ProductQuery shape exactly
 */

import type {Product} from './mock-products';

export interface ProductDetail extends Product {
  description: string;
  descriptionHtml: string;
  // Extended variant with size/metal options
  variants: {
    nodes: Array<{
      id: string;
      title: string;
      availableForSale: boolean;
      quantityAvailable: number;
      price: {amount: string; currencyCode: string};
      compareAtPrice: {amount: string; currencyCode: string} | null;
      selectedOptions: Array<{name: string; value: string}>;
    }>;
  };
  options: Array<{
    id: string;
    name: string;
    values: string[];
  }>;
  metafields: {
    material:    string | null;
    care:        string | null;
    weight:      string | null;
    origin:      string | null;
    craftTime:   string | null;
  };
  collections: {
    nodes: Array<{id: string; handle: string; title: string}>;
  };
  seo: {title: string; description: string};
}

// ── Full product detail map ───────────────────────────────────────────────────

export const PRODUCT_DETAIL: Record<string, ProductDetail> = {

  'royal-kundan-choker': {
    id: 'gid://shopify/Product/1',
    handle: 'royal-kundan-choker',
    title: 'Royal Kundan Choker',
    vendor: 'Bleu Amoure',
    productType: 'necklaces',
    tags: ['kundan', 'bridal', 'new'],
    availableForSale: true,
    description: 'A choker that carries the weight of generations. Crafted in the Kundan tradition — gemstones set directly into gold foil, surrounded by enamel work on the reverse. The Royal Kundan Choker is designed for the woman who understands that the most beautiful things are never hurried.',
    descriptionHtml: '<p>A choker that carries the weight of generations.</p>',
    priceRange: {minVariantPrice: {amount: '45000', currencyCode: 'INR'}},
    compareAtPriceRange: null,
    images: {
      nodes: [
        {id: 'img-1a', url: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1200&h=1400&fit=crop&q=95', altText: 'Royal Kundan Choker — front view', width: 1200, height: 1400},
        {id: 'img-1b', url: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=1200&h=1400&fit=crop&q=95', altText: 'Royal Kundan Choker — detail', width: 1200, height: 1400},
        {id: 'img-1c', url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&h=1400&fit=crop&q=95', altText: 'Royal Kundan Choker — worn', width: 1200, height: 1400},
        {id: 'img-1d', url: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=1200&h=1400&fit=crop&q=95', altText: 'Royal Kundan Choker — styling', width: 1200, height: 1400},
      ],
    },
    options: [
      {id: 'opt-size', name: 'Size', values: ['Standard (14")', 'Extended (16")']},
    ],
    variants: {
      nodes: [
        {id: 'var-1a', title: 'Standard (14")', availableForSale: true, quantityAvailable: 3, price: {amount: '45000', currencyCode: 'INR'}, compareAtPrice: null, selectedOptions: [{name: 'Size', value: 'Standard (14")'}]},
        {id: 'var-1b', title: 'Extended (16")', availableForSale: true, quantityAvailable: 2, price: {amount: '48000', currencyCode: 'INR'}, compareAtPrice: null, selectedOptions: [{name: 'Size', value: 'Extended (16")'}]},
      ],
    },
    metafields: {
      material:  '22K gold-plated brass, Kundan stones, meenakari enamel reverse',
      care:      'Store in the velvet pouch provided. Avoid contact with perfume, water, and chemicals. Wipe gently with a soft dry cloth after wearing.',
      weight:    '68 grams',
      origin:    'Handcrafted in Jaipur, Rajasthan',
      craftTime: '14–18 days',
    },
    collections: {
      nodes: [
        {id: 'col-kundan', handle: 'kundan', title: 'Kundan'},
        {id: 'col-bridal', handle: 'ethnic-bridal', title: 'Ethnic Bridal'},
      ],
    },
    seo: {title: 'Royal Kundan Choker | Bleu Amoure', description: 'Handcrafted Kundan choker in 22K gold. Traditional Jaipur craftsmanship.'},
  },

  'temple-jhumka-earrings': {
    id: 'gid://shopify/Product/8',
    handle: 'temple-jhumka-earrings',
    title: 'Temple Jhumka Earrings',
    vendor: 'Bleu Amoure',
    productType: 'earrings',
    tags: ['temple', 'bestseller'],
    availableForSale: true,
    description: 'Jhumkas rooted in temple artistry. Each piece is formed using the wax-cast method — a tradition older than most of the buildings still standing. The bell shape, the granulation, the thin gold wire wrapped at the hook — nothing here is accidental.',
    descriptionHtml: '<p>Jhumkas rooted in temple artistry.</p>',
    priceRange: {minVariantPrice: {amount: '12500', currencyCode: 'INR'}},
    compareAtPriceRange: {minVariantPrice: {amount: '15000', currencyCode: 'INR'}},
    images: {
      nodes: [
        {id: 'img-8a', url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1200&h=1400&fit=crop&q=95', altText: 'Temple Jhumka — front', width: 1200, height: 1400},
        {id: 'img-8b', url: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=1200&h=1400&fit=crop&q=95', altText: 'Temple Jhumka — detail', width: 1200, height: 1400},
        {id: 'img-8c', url: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1200&h=1400&fit=crop&q=95', altText: 'Temple Jhumka — worn', width: 1200, height: 1400},
      ],
    },
    options: [
      {id: 'opt-metal', name: 'Metal', values: ['Gold Plated', 'Rose Gold Plated']},
    ],
    variants: {
      nodes: [
        {id: 'var-8a', title: 'Gold Plated', availableForSale: true, quantityAvailable: 8, price: {amount: '12500', currencyCode: 'INR'}, compareAtPrice: {amount: '15000', currencyCode: 'INR'}, selectedOptions: [{name: 'Metal', value: 'Gold Plated'}]},
        {id: 'var-8b', title: 'Rose Gold Plated', availableForSale: true, quantityAvailable: 4, price: {amount: '13500', currencyCode: 'INR'}, compareAtPrice: {amount: '16000', currencyCode: 'INR'}, selectedOptions: [{name: 'Metal', value: 'Rose Gold Plated'}]},
      ],
    },
    metafields: {
      material:  '22K gold-plated / rose gold-plated brass, temple-cut stones',
      care:      'Store separately to avoid scratching. Remove before bathing or swimming.',
      weight:    '18 grams per pair',
      origin:    'Handcrafted in Chennai, Tamil Nadu',
      craftTime: '7–10 days',
    },
    collections: {
      nodes: [{id: 'col-temple', handle: 'temple', title: 'Temple'}],
    },
    seo: {title: 'Temple Jhumka Earrings | Bleu Amoure', description: 'Traditional temple jhumkas in gold plated brass. Handcrafted in Chennai.'},
  },

  'silver-filigree-ring': {
    id: 'gid://shopify/Product/11',
    handle: 'silver-filigree-ring',
    title: 'Silver Filigree Ring',
    vendor: 'Bleu Amoure',
    productType: 'rings',
    tags: ['silver', 'everyday', 'bestseller'],
    availableForSale: true,
    description: 'Filigree is the art of twisting and soldering fine wire into delicate patterns. This ring is made from 92.5 sterling silver, shaped by a craftsman who has been working in filigree for over thirty years. It is the kind of ring you put on and forget you are wearing — until someone asks.',
    descriptionHtml: '<p>Filigree is the art of twisting and soldering fine wire into delicate patterns.</p>',
    priceRange: {minVariantPrice: {amount: '4500', currencyCode: 'INR'}},
    compareAtPriceRange: null,
    images: {
      nodes: [
        {id: 'img-11a', url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200&h=1400&fit=crop&q=95', altText: 'Silver Filigree Ring — front', width: 1200, height: 1400},
        {id: 'img-11b', url: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=1200&h=1400&fit=crop&q=95', altText: 'Silver Filigree Ring — detail', width: 1200, height: 1400},
        {id: 'img-11c', url: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1200&h=1400&fit=crop&q=95', altText: 'Silver Filigree Ring — worn', width: 1200, height: 1400},
      ],
    },
    options: [
      {id: 'opt-size', name: 'Ring Size', values: ['5', '6', '7', '8', '9', '10']},
    ],
    variants: {
      nodes: [
        {id: 'var-11a', title: 'Size 5', availableForSale: true,  quantityAvailable: 2, price: {amount: '4500', currencyCode: 'INR'}, compareAtPrice: null, selectedOptions: [{name: 'Ring Size', value: '5'}]},
        {id: 'var-11b', title: 'Size 6', availableForSale: true,  quantityAvailable: 5, price: {amount: '4500', currencyCode: 'INR'}, compareAtPrice: null, selectedOptions: [{name: 'Ring Size', value: '6'}]},
        {id: 'var-11c', title: 'Size 7', availableForSale: true,  quantityAvailable: 6, price: {amount: '4500', currencyCode: 'INR'}, compareAtPrice: null, selectedOptions: [{name: 'Ring Size', value: '7'}]},
        {id: 'var-11d', title: 'Size 8', availableForSale: true,  quantityAvailable: 3, price: {amount: '4500', currencyCode: 'INR'}, compareAtPrice: null, selectedOptions: [{name: 'Ring Size', value: '8'}]},
        {id: 'var-11e', title: 'Size 9', availableForSale: false, quantityAvailable: 0, price: {amount: '4500', currencyCode: 'INR'}, compareAtPrice: null, selectedOptions: [{name: 'Ring Size', value: '9'}]},
        {id: 'var-11f', title: 'Size 10', availableForSale: true, quantityAvailable: 1, price: {amount: '4500', currencyCode: 'INR'}, compareAtPrice: null, selectedOptions: [{name: 'Ring Size', value: '10'}]},
      ],
    },
    metafields: {
      material:  '92.5 sterling silver, filigree work',
      care:      'Polish with a silver cloth occasionally. Store in an airtight bag to prevent tarnishing.',
      weight:    '4.2 grams',
      origin:    'Handcrafted in Cuttack, Odisha',
      craftTime: '5–7 days',
    },
    collections: {
      nodes: [{id: 'col-silver', handle: 'silver', title: 'Silver'}],
    },
    seo: {title: 'Silver Filigree Ring | Bleu Amoure', description: '92.5 sterling silver filigree ring. Handcrafted in Cuttack.'},
  },

  'polki-kada-bangle': {
    id: 'gid://shopify/Product/5',
    handle: 'polki-kada-bangle',
    title: 'Polki Kada Bangle',
    vendor: 'Bleu Amoure',
    productType: 'bangles',
    tags: ['polki', 'bestseller'],
    availableForSale: true,
    description: 'Polki is the use of uncut diamonds — raw, unpolished, in their natural form. The Polki Kada is a statement bangle that does not need to announce itself. It sits on the wrist with the quiet authority of something that has always existed.',
    descriptionHtml: '<p>Polki is the use of uncut diamonds in their natural form.</p>',
    priceRange: {minVariantPrice: {amount: '28000', currencyCode: 'INR'}},
    compareAtPriceRange: null,
    images: {
      nodes: [
        {id: 'img-5a', url: 'https://images.unsplash.com/photo-1602173574767-37c590cd1ae3?w=1200&h=1400&fit=crop&q=95', altText: 'Polki Kada Bangle — front', width: 1200, height: 1400},
        {id: 'img-5b', url: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1200&h=1400&fit=crop&q=95', altText: 'Polki Kada Bangle — detail', width: 1200, height: 1400},
        {id: 'img-5c', url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&h=1400&fit=crop&q=95', altText: 'Polki Kada Bangle — worn', width: 1200, height: 1400},
      ],
    },
    options: [
      {id: 'opt-size', name: 'Inner Diameter', values: ['2.4"', '2.6"', '2.8"']},
    ],
    variants: {
      nodes: [
        {id: 'var-5a', title: '2.4"', availableForSale: true,  quantityAvailable: 2, price: {amount: '28000', currencyCode: 'INR'}, compareAtPrice: null, selectedOptions: [{name: 'Inner Diameter', value: '2.4"'}]},
        {id: 'var-5b', title: '2.6"', availableForSale: true,  quantityAvailable: 3, price: {amount: '28000', currencyCode: 'INR'}, compareAtPrice: null, selectedOptions: [{name: 'Inner Diameter', value: '2.6"'}]},
        {id: 'var-5c', title: '2.8"', availableForSale: false, quantityAvailable: 0, price: {amount: '28000', currencyCode: 'INR'}, compareAtPrice: null, selectedOptions: [{name: 'Inner Diameter', value: '2.8"'}]},
      ],
    },
    metafields: {
      material:  '22K gold-plated brass, uncut Polki stones, lac setting',
      care:      'Avoid immersion in water. Store individually to prevent scratching.',
      weight:    '52 grams',
      origin:    'Handcrafted in Jaipur, Rajasthan',
      craftTime: '10–14 days',
    },
    collections: {
      nodes: [{id: 'col-polki', handle: 'polki', title: 'Polki'}],
    },
    seo: {title: 'Polki Kada Bangle | Bleu Amoure', description: 'Uncut Polki bangle in 22K gold. Handcrafted in Jaipur.'},
  },
};

// Fallback for products not in detail map — generates from basic Product data
export function getProductDetail(handle: string): ProductDetail | null {
  return PRODUCT_DETAIL[handle] ?? null;
}