import 'server-only';

import {getMarket} from '@/features/markets/market-cookie.server';
import {storefrontQuery} from '@/lib/shopify/storefront.server';

import {mapProductCard} from './product-card.mapper';
import {BESTSELLING_PRODUCTS_QUERY} from './product-card.query';
import type {ProductCardModel} from './product-card.types';

type BestsellingProductsResponse = {
  products: {
    nodes: Array<Parameters<typeof mapProductCard>[0]>;
  };
};

export async function getBestsellingProducts(
  first = 8,
): Promise<ProductCardModel[]> {
  const market = await getMarket();

  const data = await storefrontQuery<BestsellingProductsResponse>(
    BESTSELLING_PRODUCTS_QUERY,
    {
      first,
      country: market.countryCode,
      language: market.languageCode,
    },
    {
      revalidate: 300,
    },
  );

  return data.products.nodes.map(mapProductCard);
}