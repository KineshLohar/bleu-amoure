import { getDb } from '~/lib/db';

import { emailTemplates } from '~/lib/db/schema';

import type { RouteContext } from '~/lib/types/route-context';

import { getEmailTemplateById } from './repository/email-template.repository.server';

import type { ActionResult } from '../types/action-result';

export async function duplicateEmailTemplate(
  context: RouteContext,
  templateId: string,
): Promise<
  ActionResult<{
    templateId: string;
  }>
> {
  const db = getDb(context);

  const template =
    await getEmailTemplateById(
      context,
      templateId,
    );

  if (!template) {
    return {
      success: false,
      error: 'Template not found',
    };
  }

  try {
    const duplicated = {
      ...template,

      id: crypto.randomUUID(),

      name: `${template.name} Copy`,

      slug: `${template.slug}-${Date.now()}`,

      createdAt: new Date(),

      updatedAt: new Date(),
    };

    await db
      .insert(emailTemplates)
      .values(duplicated);

    return {
      success: true,
      message:
        'Template duplicated successfully',
      data: {
        templateId:
          duplicated.id,
      },
    };
  } catch {
    return {
      success: false,
      error:
        'Failed to duplicate template',
    };
  }
}