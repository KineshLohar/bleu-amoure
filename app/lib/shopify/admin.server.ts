// app/lib/shopify/admin.server.ts

export async function adminGraphQL<T>(
    query: string,
    variables?: Record<string, unknown>,
  ): Promise<T> {
    const response = await fetch(
      `https://${process.env.PUBLIC_STORE_DOMAIN}/admin/api/2025-07/graphql.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token':
            process.env.SHOPIFY_ADMIN_API_ACCESS_TOKEN!,
        },
        body: JSON.stringify({
          query,
          variables,
        }),
      },
    );
  
    const json = await response.json();
  
    if (json.errors) {
      throw new Error(
        JSON.stringify(json.errors),
      );
    }
  
    return json.data;
  }