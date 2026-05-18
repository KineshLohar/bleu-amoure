import type {
    ProductCollectionSortKeys,
    ProductFilter,
  } from '@shopify/hydrogen/storefront-api-types';
  
  import type {
    CollectionListingFilters,
  } from './product.types';
  
  const CATEGORY_MAP: Record<
    string,
    string
  > = {
    earrings: 'Earrings',
    necklace: 'Necklace',
    choker: 'Choker',
    pendant: 'Pendant',
    ring: 'Ring',
    bracelet: 'Bracelet',
    set: 'Set',
    'maang-tikka': 'Maang Tikka',
    'matha-patti': 'Matha Patti',
    'nose-ring': 'Nose Ring',
    anklet: 'Anklet',
  };
  
  type ShopifySortConfig = {
    sortKey: ProductCollectionSortKeys;
    reverse: boolean;
  };
  
  function buildMetafieldFilter(
    key: string,
    value: string,
  ): ProductFilter {
    return {
      productMetafield: {
        namespace: 'custom',
        key,
        value,
      },
    };
  }
  
  export function buildCollectionFilters(
    filters: CollectionListingFilters,
  ): ProductFilter[] {
    const productFilters: ProductFilter[] =
      [];
  
    for (const category of filters.category) {
      const mapped =
        CATEGORY_MAP[category];
  
      if (!mapped) {
        continue;
      }
  
      productFilters.push({
        productType: mapped,
      });
    }
  
    for (const type of filters.type) {
      productFilters.push(
        buildMetafieldFilter(
          'style_family',
          type,
        ),
      );
    }
  
    for (const region of filters.region) {
      productFilters.push(
        buildMetafieldFilter(
          'region',
          region,
        ),
      );
    }
  
    for (const theme of filters.theme) {
      productFilters.push(
        buildMetafieldFilter(
          'theme',
          theme,
        ),
      );
    }
  
    for (const material of filters.material) {
      productFilters.push(
        buildMetafieldFilter(
          'material',
          material,
        ),
      );
    }
  
    for (const special of filters.special) {
      productFilters.push({
        tag: special,
      });
    }
  
    if (
      filters.minPrice !== null ||
      filters.maxPrice !== null
    ) {
      productFilters.push({
        price: {
          min:
            filters.minPrice ??
            undefined,
  
          max:
            filters.maxPrice ??
            undefined,
        },
      });
    }
  
    if (
      filters.available !== null
    ) {
      productFilters.push({
        available:
          filters.available,
      });
    }
  
    return productFilters;
  }
  
  export function buildCollectionSort(
    sort: CollectionListingFilters['sort'],
  ): ShopifySortConfig {
    switch (sort) {
      case 'price-asc':
        return {
          sortKey: 'PRICE',
          reverse: false,
        };
  
      case 'price-desc':
        return {
          sortKey: 'PRICE',
          reverse: true,
        };
  
      case 'newest':
        return {
          sortKey: 'CREATED',
          reverse: true,
        };
  
      case 'name-asc':
        return {
          sortKey: 'TITLE',
          reverse: false,
        };
  
      case 'name-desc':
        return {
          sortKey: 'TITLE',
          reverse: true,
        };
  
      case 'featured':
      default:
        return {
          sortKey:
            'BEST_SELLING',
          reverse: false,
        };
    }
  }
  
  export function buildPagination(
    filters: CollectionListingFilters,
  ) {
    const PAGE_SIZE = 24;
  
    if (filters.before) {
      return {
        last: PAGE_SIZE,
        before:
          filters.before,
        first: undefined,
        after: undefined,
      };
    }
  
    return {
      first: PAGE_SIZE,
      after:
        filters.after ??
        undefined,
      last: undefined,
      before: undefined,
    };
  }

  function quote(
    value: string,
  ) {
    return `"${value}"`;
  }
  
  function buildOrGroup(
    field: string,
    values: string[],
  ) {
    if (!values.length) {
      return null;
    }
  
    if (values.length === 1) {
      return `${field}:${quote(
        values[0],
      )}`;
    }
  
    return `(${values
      .map(
        (value) =>
          `${field}:${quote(
            value,
          )}`,
      )
      .join(' OR ')})`;
  }
  
  export function buildShopifySearchQuery(
    filters: CollectionListingFilters,
  ) {
    const clauses: string[] =
      [];
  
    const typeClause =
      buildOrGroup(
        'product_type',
        filters.type,
      );
  
    if (typeClause) {
      clauses.push(
        typeClause,
      );
    }
  
    const categoryClause =
      buildOrGroup(
        'tag',
        filters.category,
      );
  
    if (categoryClause) {
      clauses.push(
        categoryClause,
      );
    }
  
    const regionClause =
      buildOrGroup(
        'tag',
        filters.region,
      );
  
    if (regionClause) {
      clauses.push(
        regionClause,
      );
    }
  
    const themeClause =
      buildOrGroup(
        'tag',
        filters.theme,
      );
  
    if (themeClause) {
      clauses.push(
        themeClause,
      );
    }
  
    const materialClause =
      buildOrGroup(
        'tag',
        filters.material,
      );
  
    if (
      materialClause
    ) {
      clauses.push(
        materialClause,
      );
    }
  
    const specialClause =
      buildOrGroup(
        'tag',
        filters.special,
      );
  
    if (specialClause) {
      clauses.push(
        specialClause,
      );
    }
  
    if (
      filters.available ===
      true
    ) {
      clauses.push(
        'available_for_sale:true',
      );
    }
  
    if (
      filters.available ===
      false
    ) {
      clauses.push(
        'available_for_sale:false',
      );
    }
  
    if (
      filters.minPrice !==
      null
    ) {
      clauses.push(
        `variants.price:>=${filters.minPrice}`,
      );
    }
  
    if (
      filters.maxPrice !==
      null
    ) {
      clauses.push(
        `variants.price:<=${filters.maxPrice}`,
      );
    }
  
    return clauses.join(
      ' AND ',
    );
  }