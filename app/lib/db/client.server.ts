import {
  drizzle,
} from 'drizzle-orm/neon-http';

import {
  neon,
} from '@neondatabase/serverless';

import type {
  RouteContext,
} from '~/lib/types/route-context';

export function getDb(
  context: RouteContext,
) {
  const sql =
    neon(
      context.env
        .DATABASE_URL,
    );

  return drizzle(
    sql,
  );
}