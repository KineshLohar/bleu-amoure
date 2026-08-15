import "server-only";

import { getMarket } from "@/features/markets/market-cookie.server";
import { storefrontQuery } from "@/lib/shopify/storefront.server";

import { mapBestsellingProduct } from "./product-card.mapper";
import { BESTSELLING_PRODUCTS_QUERY } from "./product-card.query";
import type { ProductCardModel } from "./product-card.types";
import { BestsellingProductsQuery } from "@/types/storefront.generated";

export async function getBestsellingProducts(
  first = 8,
): Promise<ProductCardModel[]> {
  const market = await getMarket();

  const data: BestsellingProductsQuery = await storefrontQuery(
    BESTSELLING_PRODUCTS_QUERY,
    {
      first,
      country: market.countryCode,
      language: market.languageCode,
    },
  );

  return data.products.nodes.map(mapBestsellingProduct);
}
