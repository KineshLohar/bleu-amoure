import type {
    ProductCollectionSortKeys,
    ProductFilter,
    ProductSortKeys,
  } from '@shopify/hydrogen/storefront-api-types';
  
  import type {
    CollectionListingFilters,
    CollectionSortOption,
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
  
  interface ShopifySortConfig {
    collectionSortKey:
      ProductCollectionSortKeys;
  
    allProductsSortKey:
      ProductSortKeys;
  
    reverse: boolean;
  }
  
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
  
  export function buildCollectionSort(
    sort: CollectionSortOption,
  ): ShopifySortConfig {
    switch (sort) {
      case 'price-asc':
        return {
          collectionSortKey:
            'PRICE',
  
          allProductsSortKey:
            'PRICE',
  
          reverse: false,
        };
  
      case 'price-desc':
        return {
          collectionSortKey:
            'PRICE',
  
          allProductsSortKey:
            'PRICE',
  
          reverse: true,
        };
  
      case 'newest':
        return {
          collectionSortKey:
            'CREATED',
  
          allProductsSortKey:
            'CREATED_AT',
  
          reverse: true,
        };
  
      case 'name-asc':
        return {
          collectionSortKey:
            'TITLE',
  
          allProductsSortKey:
            'TITLE',
  
          reverse: false,
        };
  
      case 'name-desc':
        return {
          collectionSortKey:
            'TITLE',
  
          allProductsSortKey:
            'TITLE',
  
          reverse: true,
        };
  
      case 'featured':
      default:
        return {
          collectionSortKey:
            'BEST_SELLING',
  
          allProductsSortKey:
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

    clauses.push('-tag:hidden');
  
    return clauses.join(
      ' AND ',
    );
  }

  export function buildCollectionFilters(
    filters: CollectionListingFilters,
  ): ProductFilter[] {
    const productFilters:
      ProductFilter[] = [];
  
    if (
      filters.category.length
    ) {
      filters.category.forEach(
        (category) => {
          productFilters.push({
            productType:
          category.charAt(0).toUpperCase() +
          category.slice(1),
          });
        },
      );
    }
  
    if (
      filters.theme.length
    ) {
      filters.theme.forEach(
        (theme) => {
          productFilters.push({
            tag: theme,
          });
        },
      );
    }
  
    if (
      filters.region.length
    ) {
      filters.region.forEach(
        (region) => {
          productFilters.push({
            tag: region,
          });
        },
      );
    }
  
    if (
      filters.material.length
    ) {
      filters.material.forEach(
        (material) => {
          productFilters.push({
            tag: material,
          });
        },
      );
    }
  
    if (
      filters.special.length
    ) {
      filters.special.forEach(
        (special) => {
          productFilters.push({
            tag: special,
          });
        },
      );
    }
  
    if (
      filters.available ===
      true
    ) {
      productFilters.push({
        available: true,
      });
    }
  
    if (
      filters.minPrice !==
        null ||
      filters.maxPrice !==
        null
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
  
    return productFilters;
  }