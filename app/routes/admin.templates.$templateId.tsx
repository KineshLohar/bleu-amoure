import {getEmailTemplateById} from '~/lib/template/repository/email-template.repository.server';
import type {Route} from './+types/admin.templates.$templateId';

import {data, redirect} from 'react-router';
import {saveTemplate} from '~/lib/template/save-template.server';
import {TemplateEditor} from '~/components/admin/TemplateEditor';
import type {TemplateFormState} from '~/lib/template/types/template.types';
import { duplicateEmailTemplate } from '~/lib/template/duplicate-email-template.server';
import { deleteEmailTemplate } from '~/lib/template/delete-email-template.server';

export async function loader({params, context}: Route.LoaderArgs) {
  const template = await getEmailTemplateById(context, params.templateId);

  if (!template) {
    throw data({message: 'Not Found'}, {status: 404});
  }

  return {
    template,
  };
}

export async function action({
  request,
  context,
  params,
}: Route.ActionArgs) {
  const formData =
    await request.formData();

  const intent =
    formData.get(
      'intent',
    );

  if (
    intent ===
    'send-test-email'
  ) {
    const {
      sendTestTemplateEmail,
    } = await import(
      '~/lib/template/send-test-template-email.server'
    );

    return await sendTestTemplateEmail({
      recipient: String(
        formData.get(
          'recipient',
        ),
      ),

      subject: String(
        formData.get(
          'subject',
        ),
      ),

      html: String(
        formData.get(
          'html',
        ),
      ),

      data: JSON.parse(
        String(
          formData.get(
            'previewData',
          ),
        ),
      ) as Record<
        string,
        unknown
      >,
    });
  }

  if (
    intent ===
    'duplicate-template'
  ) {
    const result =  await duplicateEmailTemplate(
      context,
      params.templateId,
    );

    return {
      ...result,
      intent:
        'duplicate-template',
    };
  }
  
  if (
    intent ===
    'delete-template'
  ) {
    const result = await deleteEmailTemplate(
      context,
      params.templateId,
    );
    return {
      ...result,
      intent:
        'delete-template',
    };
  }


  const rawTemplate =
    formData.get(
      'template',
    );

  if (
    !rawTemplate
  ) {
    return {
      success: false,
      error:
        'Template payload missing',
    };
  }

  let payload:
    | TemplateFormState
    | undefined;

  try {
    payload =
      JSON.parse(
        String(
          rawTemplate,
        ),
      ) as TemplateFormState;
  } catch {
    return {
      success: false,
      error:
        'Invalid template payload',
    };
  }

  
  const result =
    await saveTemplate({
      context,

      templateId:
        params.templateId,

      form: payload,
    });

  if (
    !result.success
  ) {
    return result;
  }

  return {
    success: true,
    message:
      'Template updated successfully',
    data:
      result.data,
  };
}

export default function EditTemplatePage({loaderData}: Route.ComponentProps) {
  const {template} = loaderData;

  return (
    <div className="w-full overflow-auto">
      <TemplateEditor
        templateId={template.id}
        initialValues={{
          name: template.name,

          category: template.category,

          subject: template.subject,

          previewText: template.previewText ?? '',

          html: template.html,
        }}
      />
    </div>
  );
}
