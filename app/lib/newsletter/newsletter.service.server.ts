import type { RouteContext } from '../types/route-context';
import {
  activateSubscriber,
  createSubscriber,
  findSubscriberByEmail,
} from './newsletter.repository.server';

import type {
  CreateSubscriberInput,
  SubscribeResult,
} from './newsletter.types';

export async function subscribeToNewsletter(
  context: RouteContext,
  input: CreateSubscriberInput,
): Promise<SubscribeResult> {
  const existing =
    await findSubscriberByEmail(
      context,
      input.email,
    );

  if (
    existing &&
    existing.status ===
      'ACTIVE'
  ) {
    return {
      success: true,

      created: false,

      alreadySubscribed: true,

      message:
        'You are already subscribed.',
    };
  }

  if (
    existing &&
    existing.status ===
      'UNSUBSCRIBED'
  ) {
    await activateSubscriber(
      context,
      input.email,
    );

    return {
      success: true,

      created: false,

      alreadySubscribed: false,

      message:
        'Subscription restored.',
    };
  }

  await createSubscriber(
    context,
    input.email,
    input.source,
  );

  return {
    success: true,

    created: true,

    alreadySubscribed: false,

    message:
      'Successfully subscribed.',
  };
}