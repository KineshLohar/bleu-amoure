import { getDb } from '~/lib/db';

import {
  emailTemplates,
} from '~/lib/db/schema';

import type {
  RouteContext,
} from '~/lib/types/route-context';
import type { CreateEmailTemplateInput } from './types/template.types';
import { extractVariables } from './renderer/extract-variables';


export async function createEmailTemplate(
  context: RouteContext,
  input: CreateEmailTemplateInput,
) {
  const db =
    getDb(context);

  const variables =
    extractVariables(
      input.html,
    );

  const template = {
    id:
      crypto.randomUUID(),
    name:
      input.name,

    slug:
      input.slug,

    category:
      input.category,

    description:
      input.description ??
      null,

    subject:
      input.subject,

    previewText:
      input.previewText ??
      null,

    html:
      input.html,

    variables,

    isDefault:
      input.isDefault ??
      false,

    createdBy:
      input.createdBy ??
      null,
  };

  try {
    await db
      .insert(
        emailTemplates,
      )
      .values(
        template,
      );
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : '';
  
    if (
      message.includes(
        'email_templates_slug_unique',
      )
    ) {
      throw new Error(
        'A template with this name already exists',
      );
    }
  
    throw error;
  }

  return template;
}