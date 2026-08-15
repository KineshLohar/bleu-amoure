import {
    createSubscriber,
    findMarketingSubscriber,
    subscribeExistingCustomer,
  } from './marketing.repository.server';
  
  import type {
    RouteContext,
  } from '~/lib/types/route-context';
  
  export async function subscribeToMarketing(
    context: RouteContext,
    email: string,
  ) {
    const existing =
      await findMarketingSubscriber(
        context,
        email,
      );
  
    if (existing) {
      await subscribeExistingCustomer(
        context,
        existing.id,
      );
  
      return {
        success: true,
  
        message:
          'You are already part of the Bleu Amoure circle.',
      };
    }
  
    await createSubscriber(
      context,
      email,
    );
  
    return {
      success: true,
  
      message:
        'Welcome to the Bleu Amoure circle.',
    };
  }