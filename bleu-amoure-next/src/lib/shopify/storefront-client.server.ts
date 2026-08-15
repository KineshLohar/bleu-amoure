// import 'server-only';


import { env } from "@/lib/env";

export const storefrontClient = {
  // Pure string interpolation replaces getStorefrontApiUrl()
  getStorefrontApiUrl: () => {
    return `${env.SHOPIFY_STORE_DOMAIN}/api/2026-04/graphql.json`;
  },

  // Pure JavaScript object replaces getPrivateTokenHeaders()
  getPrivateTokenHeaders: () => {
    return {
      "Content-Type": "application/json",
      "Shopify-Storefront-Private-Token":
        env.SHOPIFY_PRIVATE_STOREFRONT_API_TOKEN,
    };
  },
};


// export const storefrontClient = createStorefrontClient({
//   storeDomain: env.SHOPIFY_STORE_DOMAIN,
//   privateStorefrontToken: env.SHOPIFY_PRIVATE_STOREFRONT_API_TOKEN,
//   storefrontApiVersion: '2026-04',
// });

// @/lib/shopify/storefront-client.server.ts

