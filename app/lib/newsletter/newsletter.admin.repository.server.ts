import {
  and,
  desc,
  eq,
  ilike,
} from 'drizzle-orm';

import {
  getDb,
} from '~/lib/db';

import {
  newsletterSubscribers,
} from '~/lib/db/schema';

import type {
  RouteContext,
} from '~/lib/types/route-context';

export interface GetSubscribersOptions {
  page: number;

  limit: number;

  search?: string;

  status?:
    | 'ACTIVE'
    | 'UNSUBSCRIBED'
    | 'BOUNCED';
}

export async function getSubscribers(
  context: RouteContext,
  {
    page,
    limit,
    search,
    status,
  }: GetSubscribersOptions,
) {
  const db =
    getDb(context);

  const offset =
    (page - 1) * limit;

  const filters = [];

  if (
    search?.trim()
  ) {
    filters.push(
      ilike(
        newsletterSubscribers.email,
        `%${search}%`,
      ),
    );
  }

  if (
    status
  ) {
    filters.push(
      eq(
        newsletterSubscribers.status,
        status,
      ),
    );
  }

  const whereClause =
    filters.length
      ? and(...filters)
      : undefined;

  const subscribers =
    await db
      .select()
      .from(
        newsletterSubscribers,
      )
      .where(
        whereClause,
      )
      .orderBy(
        desc(
          newsletterSubscribers.createdAt,
        ),
      )
      .limit(limit)
      .offset(offset);

  const total =
    await db.$count(
      newsletterSubscribers,
      whereClause,
    );

  return {
    subscribers,

    total,

    page,

    totalPages:
      Math.ceil(
        total / limit,
      ),
  };
}

export async function unsubscribeSubscriberById(
  context: RouteContext,
  subscriberId: string,
) {
  const db =
    getDb(context);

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
          newsletterSubscribers.id,
          subscriberId,
        ),
      )
      .returning();

  return (
    result[0] ??
    null
  );
}

export async function deleteSubscriberById(
  context: RouteContext,
  subscriberId: string,
) {
  const db =
    getDb(context);

  const result =
    await db
      .delete(
        newsletterSubscribers,
      )
      .where(
        eq(
          newsletterSubscribers.id,
          subscriberId,
        ),
      )
      .returning();

  return (
    result[0] ??
    null
  );
}