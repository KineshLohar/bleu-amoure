import 'server-only';

import {createStorefrontClient} from '@shopify/hydrogen-react';

import {env} from '@/lib/env';

export const storefrontClient = createStorefrontClient({
  storeDomain: env.SHOPIFY_STORE_DOMAIN,
  privateStorefrontToken: env.SHOPIFY_PRIVATE_STOREFRONT_API_TOKEN,
  storefrontApiVersion: '2026-04',
});