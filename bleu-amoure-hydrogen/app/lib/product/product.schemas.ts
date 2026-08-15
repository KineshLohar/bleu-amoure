import {z} from 'zod';

const PRODUCT_TYPES = [
  'kundan',
  'polki',
  'temple',
  'navratna',
  'silver',
  'modern',
  'meenakari',
  'pearl',
] as const;

const PRODUCT_CATEGORIES = [
  'earrings',
  'necklace',
  'choker',
  'pendant',
  'ring',
  'bracelet',
  'set',
  'maang-tikka',
  'matha-patti',
  'nose-ring',
  'anklet',
] as const;

const PRODUCT_REGIONS = [
  'rajasthani',
  'jodhpuri',
  'jaipuri',
  'udaipuri',
  'kashmiri',
  'maharashtrian',
  'mughal',
  'south-indian',
] as const;

const PRODUCT_THEMES = [
  'royal',
  'heritage',
  'bridal',
  'modern',
  'ethnic',
  'festive',
  'minimal',
  'statement',
] as const;

const PRODUCT_MATERIALS = [
  'imitation',
  'silver',
  'gold-plated',
  'oxidised',
  'rose-gold',
  'rhodium',
] as const;

const PRODUCT_SPECIALS = [
  'bestseller',
  'new-arrival',
  'sale',
  'exclusive',
  'limited-edition',
  'giftable',
] as const;

const SORT_OPTIONS = [
  'featured',
  'price-asc',
  'price-desc',
  'newest',
  'name-asc',
  'name-desc',
] as const;

function parseCsv(
  value: string | null,
) {
  if (!value) {
    return [];
  }

  return value
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);
}

export const collectionListingSchema =
  z
    .object({
      type: z
        .array(z.enum(PRODUCT_TYPES))
        .default([]),

      category: z
        .array(z.enum(PRODUCT_CATEGORIES))
        .default([]),

      region: z
        .array(z.enum(PRODUCT_REGIONS))
        .default([]),

      theme: z
        .array(z.enum(PRODUCT_THEMES))
        .default([]),

      material: z
        .array(z.enum(PRODUCT_MATERIALS))
        .default([]),

      special: z
        .array(z.enum(PRODUCT_SPECIALS))
        .default([]),

      minPrice: z
        .number()
        .int()
        .min(0)
        .nullable()
        .default(null),

      maxPrice: z
        .number()
        .int()
        .min(0)
        .nullable()
        .default(null),

      available: z
        .boolean()
        .nullable()
        .default(null),

      sort: z
        .enum(SORT_OPTIONS)
        .default('featured'),

      after: z
        .string()
        .nullable()
        .default(null),

      before: z
        .string()
        .nullable()
        .default(null),
    })
    .refine(
      (data) => {
        if (
          data.minPrice !== null &&
          data.maxPrice !== null
        ) {
          return (
            data.minPrice <=
            data.maxPrice
          );
        }

        return true;
      },
      {
        message:
          'minPrice cannot exceed maxPrice',
      },
    );

export function parseCollectionListingFilters(
  searchParams: URLSearchParams,
) {
  return collectionListingSchema.parse({
    type: parseCsv(
      searchParams.get('type'),
    ),

    category: parseCsv(
      searchParams.get('category'),
    ),

    region: parseCsv(
      searchParams.get('region'),
    ),

    theme: parseCsv(
      searchParams.get('theme'),
    ),

    material: parseCsv(
      searchParams.get('material'),
    ),

    special: parseCsv(
      searchParams.get('special'),
    ),

    minPrice:
      searchParams.get('minPrice')
        ? Number(
            searchParams.get(
              'minPrice',
            ),
          )
        : null,

    maxPrice:
      searchParams.get('maxPrice')
        ? Number(
            searchParams.get(
              'maxPrice',
            ),
          )
        : null,

    available:
      searchParams.get(
        'available',
      ) === 'true'
        ? true
        : null,

    sort:
      searchParams.get('sort') ??
      'featured',

    after:
      searchParams.get('after'),

    before:
      searchParams.get('before'),
  });
}