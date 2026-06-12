import { eq } from 'drizzle-orm';

import { getDb } from '~/lib/db';

import { emailTemplates } from '~/lib/db/schema';

import type { RouteContext } from '~/lib/types/route-context';

import type { ActionResult } from '../types/action-result';

export async function deleteEmailTemplate(
  context: RouteContext,
  templateId: string,
): Promise<ActionResult> {
  const db = getDb(context);

  try {
    const result =
      await db
        .delete(emailTemplates)
        .where(
          eq(
            emailTemplates.id,
            templateId,
          ),
        )
        .returning({
          id:
            emailTemplates.id,
        });

    if (!result.length) {
      return {
        success: false,
        error:
          'Template not found',
      };
    }

    return {
      success: true,
      message:
        'Template deleted successfully',
    };
  } catch {
    return {
      success: false,
      error:
        'Failed to delete template',
    };
  }
}