import 'server-only';

function required(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export const env = {
  SHOPIFY_STORE_DOMAIN: required('SHOPIFY_STORE_DOMAIN'),
  SHOPIFY_PRIVATE_STOREFRONT_API_TOKEN: required(
    'SHOPIFY_PRIVATE_STOREFRONT_API_TOKEN',
  ),
} as const;