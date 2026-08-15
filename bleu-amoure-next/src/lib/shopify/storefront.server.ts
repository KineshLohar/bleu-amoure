import "server-only";

import { storefrontClient } from "./storefront-client.server";
import { DEFAULT_MARKET } from "@/features/markets/supported-markets";
import { getMarket } from "@/features/markets/market-cookie.server";
type StorefrontVariables = Record<string, unknown>;

export class StorefrontApiError extends Error {
  constructor(
    message: string,
    public readonly details?: {
      networkStatusCode?: number;
      graphQLErrors?: unknown;
    },
  ) {
    super(message);
    this.name = "StorefrontApiError";
  }
}

export async function storefrontQuery<TData>(
  query: string,
  variables: StorefrontVariables = {},
): Promise<TData> {
  const currentMarket = await getMarket();

  const country = currentMarket.countryCode ?? DEFAULT_MARKET.countryCode;

  const language = currentMarket.languageCode ?? DEFAULT_MARKET.languageCode;

  const response = await storefrontClient.request<TData>(query, {
    variables: {
      ...variables,
      country,
      language,
    },
  });

  if (response.errors) {
    throw new StorefrontApiError(
      response.errors.message ?? "Shopify Storefront API request failed.",
      {
        networkStatusCode: response.errors.networkStatusCode,

        graphQLErrors: response.errors.graphQLErrors,
      },
    );
  }

  if (!response.data) {
    throw new StorefrontApiError("Shopify Storefront API returned no data.");
  }

  return response.data;
}


export async function storefrontMutation<TData>(
  mutation: string,
  variables: StorefrontVariables = {},
): Promise<TData> {
  const response = await storefrontClient.request<TData>(
    mutation,
    {
      variables,
    },
  );

  if (response.errors) {
    throw new StorefrontApiError(
      response.errors.message ??
        'Shopify Storefront API mutation failed.',
      {
        networkStatusCode: response.errors.networkStatusCode,
        graphQLErrors: response.errors.graphQLErrors,
      },
    );
  }

  if (!response.data) {
    throw new StorefrontApiError(
      'Shopify Storefront API mutation returned no data.',
    );
  }

  return response.data;
}