import {
    createMarketingSubscriber,
    getCustomerByEmail,
    updateMarketingConsent,
  } from './marketing.admin.server';
  
  import type {
    RouteContext,
  } from '~/lib/types/route-context';
  
  export async function findMarketingSubscriber(
    context: RouteContext,
    email: string,
  ) {
    const result =
      await getCustomerByEmail(
        context,
        email,
      );
  
    return (
      result.customers.nodes[0] ??
      null
    );
  }
  
  export async function createSubscriber(
    context: RouteContext,
    email: string,
  ) {
    return createMarketingSubscriber(
      context,
      email,
    );
  }
  
  export async function subscribeExistingCustomer(
    context: RouteContext,
    customerId: string,
  ) {
    return updateMarketingConsent(
      context,
      customerId,
    );
  }