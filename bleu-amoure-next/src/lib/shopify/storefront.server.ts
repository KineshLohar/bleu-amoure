import 'server-only';

import {storefrontClient} from '@/lib/shopify/storefront-client.server';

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
  const response = await fetch(storefrontClient.getStorefrontApiUrl(), {
    method: 'POST',
    headers: storefrontClient.getPrivateTokenHeaders(),
    body: JSON.stringify({
      query,
      variables,
    }),
    next: {
      revalidate: options?.revalidate ?? 300,
    },
  });

  if (!response.ok) {
    throw new Error(`Shopify Storefront API request failed: ${response.status}`);
  }

  const result = (await response.json()) as ShopifyResponse<TData>;

  if (result.errors?.length) {
    throw new Error(
      result.errors.map((error) => error.message).join(', '),
    );
  }

  if (!result.data) {
    throw new Error('Shopify Storefront API returned no data');
  }

  return result.data;
}