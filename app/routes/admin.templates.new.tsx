import {saveTemplate} from '~/lib/template/save-template.server';
import type {Route} from './+types/admin.templates.new';

import {redirect, useActionData} from 'react-router';
import {TemplateEditor} from '~/components/admin/TemplateEditor';
import type {TemplateFormState} from '~/lib/template/types/template.types';
import { useEffect } from 'react';
import toast from 'react-hot-toast';

export async function action({request, context}: Route.ActionArgs) {
  const formData = await request.formData();

  const intent = formData.get('intent');

  if (intent === 'send-test-email') {
    const {sendTestTemplateEmail} =
      await import('~/lib/template/send-test-template-email.server');

    const result = await sendTestTemplateEmail({
      recipient: String(formData.get('recipient')),

      subject: String(formData.get('subject')),

      html: String(formData.get('html')),

      data: JSON.parse(String(formData.get('previewData'))) as Record<
        string,
        unknown
      >,
    });

    return result;
  }

  const rawTemplate = formData.get('template');

  if (!rawTemplate) {
    return {
      success: false,
      error: 'Template payload missing',
    };
  }

  let payload;

  try {
    payload = JSON.parse(String(rawTemplate)) as TemplateFormState;
  } catch {
    return {
      success: false,
      error: 'Invalid template payload',
    };
  }
  const result = await saveTemplate({
    context,
    form: payload,
  });

  if (!result.success) {
    return result;
  }

  if (!result.data) {
    return {
      success: false,
      error: 'Template ID missing',
    };
  }

  const {templateId} = result.data;

  return redirect(`/admin/templates/${templateId}`);
}

export default function CreateTemplatePage() {
  const actionData =
  useActionData();

useEffect(() => {
  if (
    actionData &&
    typeof actionData ===
      'object' &&
    'success' in
      actionData &&
    actionData.success ===
      false
  ) {
    toast.error(
      actionData.error,
    );
  }
}, [actionData]);
  return <TemplateEditor />;
}
