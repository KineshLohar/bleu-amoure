import "server-only";

import { storefrontQuery } from "@/lib/shopify/storefront.server";

import type { SupportedCountryCode } from "@/features/markets/market.types";
import { mapProductCard } from "./product-card.mapper";
import { ProductCardModel } from "./product-card.types";
import { BESTSELLING_PRODUCTS_QUERY } from "./product-card.query";

type BestsellingProductsResponse = {
  products: {
    nodes: Array<Parameters<typeof mapProductCard>[0]>;
  };
};

export async function getBestsellingProducts(
  countryCode: SupportedCountryCode,
  first = 8,
): Promise<ProductCardModel[]> {
  const data = await storefrontQuery<BestsellingProductsResponse>(
    BESTSELLING_PRODUCTS_QUERY,
    {
      first,
      country: countryCode,
      language: "EN",
    },
    {
      revalidate: 300,
    },
  );

  return data.products.nodes.map(mapProductCard);
}
