// import 'server-only';

import { createStorefrontApiClient } from "@shopify/storefront-api-client";
import { env } from "@/lib/env";


export const storefrontClient = createStorefrontApiClient({
  storeDomain: env.SHOPIFY_STORE_DOMAIN,
  privateAccessToken: env.SHOPIFY_PRIVATE_STOREFRONT_API_TOKEN,
  apiVersion: '2026-07',
  retries: 2
});
