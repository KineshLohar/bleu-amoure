import type { RouteContext } from '~/lib/types/route-context';

import { createEmailTemplate } from './create-email-template.server';

import { updateEmailTemplate } from './update-email-template.repository.server';


import type { ActionResult } from '../types/action-result';

import type { TemplateFormState } from './types/template.types';
import { getEmailTemplateBySlug } from './repository/email-template.repository.server';

interface SaveTemplateInput {
  context: RouteContext;

  templateId?: string;

  form: TemplateFormState;

  adminUserId?: string;
}

export async function saveTemplate({
  context,
  templateId,
  form,
  adminUserId,
}: SaveTemplateInput): Promise<
  ActionResult<{
    templateId: string;
  }>
> {
  const name = form.name.trim();

  const subject = form.subject.trim();

  const html = form.html.trim();

  if (!name) {
    return {
      success: false,
      error: 'Template name is required',
    };
  }

  if (!subject) {
    return {
      success: false,
      error: 'Email subject is required',
    };
  }

  if (!html) {
    return {
      success: false,
      error: 'Template HTML is required',
    };
  }

  const slug = name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-');

  if (templateId) {
    const existingTemplate =
      await getEmailTemplateBySlug(
        context,
        slug,
      );

    if (
      existingTemplate &&
      existingTemplate.id !==
        templateId
    ) {
      return {
        success: false,
        error:
          'A template with this name already exists',
      };
    }

    try {
      await updateEmailTemplate(
        context,
        templateId,
        {
          name,

          slug,

          category:
            form.category,

          subject,

          previewText:
            form.previewText,

          html,
        },
      );

      return {
        success: true,

        message:
          'Template updated successfully',

        data: {
          templateId,
        },
      };
    } catch {
      return {
        success: false,
        error:
          'Failed to update template',
      };
    }
  }

  const existingTemplate =
    await getEmailTemplateBySlug(
      context,
      slug,
    );

  if (existingTemplate) {
    return {
      success: false,
      error:
        'A template with this name already exists',
    };
  }

  try {
    const template =
      await createEmailTemplate(
        context,
        {
          name,

          slug,

          category:
            form.category,

          subject,

          previewText:
            form.previewText,

          html,

          createdBy:
            adminUserId,
        },
      );

    return {
      success: true,

      message:
        'Template created successfully',

      data: {
        templateId:
          template.id,
      },
    };
  } catch {
    return {
      success: false,
      error:
        'Failed to create template',
    };
  }
}