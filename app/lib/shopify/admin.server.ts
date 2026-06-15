// app/lib/shopify/admin.server.ts

import type { RouteContext } from "../types/route-context";

interface AdminGraphQLResponse<T> {
  data?: T;
  errors?: unknown[];
}

export async function adminGraphQL<T>(
  context: RouteContext,
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  const response = await fetch(
    `${context.env.PUBLIC_STORE_DOMAIN}/admin/api/2025-07/graphql.json`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token':
          context.env.SHOPIFY_ADMIN_API_ACCESS_TOKEN!,
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    },
  );

  const json =
    await response.json() as AdminGraphQLResponse<T>;

    // console.log(
    //   'ADMIN GRAPHQL RESPONSE',
    //   JSON.stringify(json, null, 2),
    // );

  if (
    json.errors?.length
  ) {
    throw new Error(
      JSON.stringify(
        json.errors,
      ),
    );
  }

  if (
    !json.data
  ) {
    throw new Error(
      'Admin API returned no data',
    );
  }

  return json.data;
}