import { eq } from 'drizzle-orm';

import { getDb } from '~/lib/db';

import {
  emailTemplates,
} from '~/lib/db/schema';

import type {
  RouteContext,
} from '~/lib/types/route-context';
import type { UpdateEmailTemplateInput } from './types/template.types';
import { extractVariables } from './renderer/extract-variables';


export async function updateEmailTemplate(
  context: RouteContext,
  templateId: string,
  input: UpdateEmailTemplateInput,
) {
  const db =
    getDb(context);

  const updateData: Record<
    string,
    unknown
  > = {
    ...input,

    updatedAt:
      new Date(),
  };

  if (
    input.html
  ) {
    updateData.variables =
      extractVariables(
        input.html,
      );
  }

  await db
    .update(
      emailTemplates,
    )
    .set(
      updateData,
    )
    .where(
      eq(
        emailTemplates.id,
        templateId,
      ),
    );
}