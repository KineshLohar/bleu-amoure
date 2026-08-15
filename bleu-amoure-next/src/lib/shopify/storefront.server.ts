import "server-only";

import { storefrontClient } from "@/lib/shopify/storefront-client.server";
import { getMarket } from "@/features/markets/market-cookie.server";
import { DEFAULT_MARKET } from "@/features/markets/supported-markets";

type ShopifyGraphQLError = {
  message: string;
  path?: string[];
};

type ShopifyResponse<TData> = {
  data?: TData;
  errors?: ShopifyGraphQLError[];
};

export async function storefrontQuery<TData>(
  query: string,
  variables?: Record<string, unknown>,
  options?: {
    revalidate?: number;
  },
): Promise<TData> {
  // 1. Fetch current market context implicitly from the session cookies
  const currentMarket = await getMarket();

  // 2. Mix explicit localization variables into the base object
  const localizedVariables = {
    ...variables,
    country: currentMarket.countryCode || DEFAULT_MARKET.countryCode, // Maps to $country in your @inContext queries
    language: currentMarket.languageCode || DEFAULT_MARKET.languageCode, // Maps to $language in your @inContext queries
  };

  const response = await fetch(storefrontClient.getStorefrontApiUrl(), {
    method: "POST",
    headers: storefrontClient.getPrivateTokenHeaders(),
    body: JSON.stringify({
      query,
      variables: localizedVariables,
    }),
    next: {
      revalidate: options?.revalidate ?? 300,
    },
  });

  if (!response.ok) {
    throw new Error(
      `Shopify Storefront API request failed: ${response.status}`,
    );
  }

  const result = (await response.json()) as ShopifyResponse<TData>;

  if (result.errors?.length) {
    throw new Error(result.errors.map((error) => error.message).join(", "));
  }

  if (!result.data) {
    throw new Error("Shopify Storefront API returned no data");
  }

  return result.data;
}
