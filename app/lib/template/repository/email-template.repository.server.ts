import { eq } from 'drizzle-orm';

import {
  getDb,
} from '~/lib/db';

import {
  emailTemplates,
} from '~/lib/db/schema';

import type {
  RouteContext,
} from '~/lib/types/route-context';

export async function getEmailTemplates(
  context: RouteContext,
) {
  const db =
    getDb(context);

  return db
    .select()
    .from(
      emailTemplates,
    );
}

export async function getEmailTemplateById(
  context: RouteContext,
  id: string,
) {
  const db =
    getDb(context);

  const result =
    await db
      .select()
      .from(
        emailTemplates,
      )
      .where(
        eq(
          emailTemplates.id,
          id,
        ),
      )
      .limit(1);

  return (
    result[0] ??
    null
  );
}

export async function getEmailTemplateBySlug(
  context: RouteContext,
  slug: string,
) {
  const db =
    getDb(context);

  const result =
    await db
      .select()
      .from(
        emailTemplates,
      )
      .where(
        eq(
          emailTemplates.slug,
          slug,
        ),
      )
      .limit(1);

  return (
    result[0] ??
    null
  );
}