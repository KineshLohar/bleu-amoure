
import {
  eq,
} from 'drizzle-orm';

import {
  getDb,
} from '~/lib/db';

import {
  newsletterSubscribers,
} from '~/lib/db';

import type { NewsletterPreferences } from './newsletter.types';
import type { RouteContext } from '../types/route-context';

const DEFAULT_PREFERENCES: NewsletterPreferences = {
  collections: true,
  stories: true,
  gifting: true,
  marketingConsent: true,
  consentDate:
    new Date().toISOString(),
};

export async function findSubscriberByEmail(
  context: RouteContext,
  email: string,
) {
  const db = getDb(context)
  const result =
    await db
      .select()
      .from(
        newsletterSubscribers,
      )
      .where(
        eq(
          newsletterSubscribers.email,
          email,
        ),
      )
      .limit(1);

  return (
    result[0] ??
    null
  );
}

export async function createSubscriber(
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
  const db = getDb(context)
  const result =
    await db
      .insert(
        newsletterSubscribers,
      )
      .values({
        id:
          crypto.randomUUID(),

        email,

        source,

        preferences:
        DEFAULT_PREFERENCES,
      })
      .returning();

  return result[0];
}

export async function activateSubscriber(
  context: RouteContext,
  email: string,
) {
  const db = getDb(context)
  const result =
    await db
      .update(
        newsletterSubscribers,
      )
      .set({
        status:
          'ACTIVE',

        updatedAt:
          new Date(),
      })
      .where(
        eq(
          newsletterSubscribers.email,
          email,
        ),
      )
      .returning();

  return result[0];
}

export async function unsubscribeSubscriber(
  context: RouteContext,
  email: string,
) {
  const db = getDb(context)
  const result =
    await db
      .update(
        newsletterSubscribers,
      )
      .set({
        status:
          'UNSUBSCRIBED',

        updatedAt:
          new Date(),
      })
      .where(
        eq(
          newsletterSubscribers.email,
          email,
        ),
      )
      .returning();

  return result[0];
}