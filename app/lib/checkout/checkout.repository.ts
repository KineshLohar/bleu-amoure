import type {
    RouteContext,
  } from '~/lib/types/route-context';
  
  import {
    executeShopifyQuery,
  } from '~/lib/infrastructure/shopify-client.server';
  
  import {
    CHECKOUT_VALIDATION_QUERY,
  } from './checkout.query';
import type { CheckoutValidationQuery } from 'storefrontapi.generated';
  
  export async function fetchCheckoutVariants(
    context: RouteContext,
    ids: string[],
  ) {
    return executeShopifyQuery<CheckoutValidationQuery>(
      context,
      CHECKOUT_VALIDATION_QUERY,
      {
        country:
          context.storefront
            .i18n.country,
  
        language:
          context.storefront
            .i18n.language,
  
        ids,
      },
      {
        operation:
          'checkout_validation',
      },
    );
  }