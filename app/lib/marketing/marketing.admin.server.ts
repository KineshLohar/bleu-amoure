import { CREATE_MARKETING_SUBSCRIBER_MUTATION, UPDATE_MARKETING_CONSENT_MUTATION } from '~/graphql/customer-marketing.mutations';
import { GET_CUSTOMER_BY_EMAIL_QUERY } from '~/graphql/customer-marketing.queries';
import { adminGraphQL } from '~/lib/shopify/admin.server';

import type { RouteContext } from '~/lib/types/route-context';

export async function getCustomerByEmail(
  context: RouteContext,
  email: string,
) {
  return adminGraphQL<{
    customers: {
      nodes: Array<{
        id: string;
        email: string;
      }>;
    };
  }>(
    context,
    GET_CUSTOMER_BY_EMAIL_QUERY,
    {
      query: `email:${email}`,
    },
  );
}

export async function createMarketingSubscriber(
  context: RouteContext,
  email: string,
) {
  return adminGraphQL(
    context,
    CREATE_MARKETING_SUBSCRIBER_MUTATION,
    {
      input: {
        email,

        emailMarketingConsent: {
          marketingState:
            'SUBSCRIBED',

          marketingOptInLevel:
            'SINGLE_OPT_IN',

          consentUpdatedAt:
            new Date().toISOString(),
        },
      },
    },
  );
}

export async function updateMarketingConsent(
  context: RouteContext,
  customerId: string,
) {
  return adminGraphQL(
    context,
    UPDATE_MARKETING_CONSENT_MUTATION,
    {
      customerId,

      emailMarketingConsent: {
        marketingState:
          'SUBSCRIBED',

        marketingOptInLevel:
          'SINGLE_OPT_IN',

        consentUpdatedAt:
          new Date().toISOString(),
      },
    },
  );
}