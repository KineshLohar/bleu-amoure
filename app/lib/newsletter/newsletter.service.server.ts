import {
  createSubscriber,
  findSubscriberByEmail,
  activateSubscriber,
} from './newsletter.repository.server';


import type {
  RouteContext,
} from '~/lib/types/route-context';

export async function subscribeToNewsletter(
  context: RouteContext,
  email: string,
  source:
    | 'FOOTER'
    | 'BLUE_CIRCLE'
    | 'BLOG'
    | 'POPUP'
    | 'ACCOUNT'
    | 'CHECKOUT'
    | 'MANUAL',
) {
  const existing =
    await findSubscriberByEmail(
      context,
      email,
    );

  if (existing) {
    if (
      existing.status ===
      'UNSUBSCRIBED'
    ) {
      await activateSubscriber(
        context,
        email,
      );
    }

    return existing;
  }

  const subscriber =
    await createSubscriber(
      context,
      email,
      source,
    );

  // const settings =
  //   await getEmailSettings(
  //     context,
  //   );

  // if (
  //   settings?.welcomeEmailEnabled
  // ) {
  //   await sendWelcomeEmail(
  //     email,
  //   );
  // }

  return subscriber;
}