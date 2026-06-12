import {useEffect, useMemo, useState} from 'react';

import {extractVariables} from '~/lib/template/renderer/extract-variables';

import {TemplateCodeEditor} from './TemplateCodeEditor';

import {TemplatePreview} from './TemplatePreview';

import {TemplateEditorToolbar} from './TemplateEditorToolbar';

import {TemplateSettingsTab} from './TemplateSettingsTab';

import {TemplateVariablesTab} from './TemplateVariablesTab';

import type {TemplateEditorTab} from './template-editor-tabs';
import type {
  TemplateFormState,
  TemplatePreviewDevice,
} from '~/lib/template/types/template.types';
import {useFetcher, useSubmit} from 'react-router';
import {TemplateDataTab} from './TemplateDataTab';
import {TemplatePreviewToolbar} from './TemplatePreviewToolbar';
import {validatePreviewData} from '~/lib/template/validators/template.validator';
import {SendTestEmailModal} from './SendTestEmailModal';
import toast from 'react-hot-toast';

interface Props {
  initialValues?: Partial<TemplateFormState>;
  templateId?: string;
}

export function TemplateEditor({initialValues, templateId}: Props) {
  const submit = useSubmit();
  const testFetcher = useFetcher();
  const saveFetcher = useFetcher();
  const actionFetcher = useFetcher();

  const [form, setForm] = useState<TemplateFormState>({
    name: initialValues?.name ?? '',
    category: initialValues?.category ?? 'NEWSLETTER',
    subject: initialValues?.subject ?? '',
    previewText: initialValues?.previewText ?? '',
    html: initialValues?.html ?? '',
  });

  const [previewData, setPreviewData] = useState(
    JSON.stringify(
      {
        firstName: 'Kinesh',
        email: 'demo@example.com',
        headline: 'Summer Collection',
        subheadline: 'Luxury jewellery crafted with intention.',
        year: new Date().getFullYear(),
      },
      null,
      2,
    ),
  );
  const [testModalOpen, setTestModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TemplateEditorTab>('DESIGN');
  const [previewDevice, setPreviewDevice] =
    useState<TemplatePreviewDevice>('DESKTOP');
  const variables = useMemo(() => extractVariables(form.html), [form.html]);

  const handleSave = () => {
    const formData = new FormData();

    formData.append('template', JSON.stringify(form));

    if (templateId) {
      saveFetcher.submit(formData, {
        method: 'post',
      });

      return;
    }

    submit(formData, {
      method: 'post',
    });
  };

  const handleDuplicate = () => {
    const formData = new FormData();

    formData.append('intent', 'duplicate-template');

    actionFetcher.submit(formData, {
      method: 'post',
      action: `/admin/templates/${templateId}`,
    });
  };

  const handleDelete = () => {
    if (!window.confirm('Delete this template?')) {
      return;
    }

    const formData = new FormData();

    formData.append('intent', 'delete-template');

    actionFetcher.submit(formData, {
      method: 'post',
      action: `/admin/templates/${templateId}`,
    });
  };

  const parsedPreviewData = useMemo<Record<string, unknown>>(() => {
    try {
      const parsed = JSON.parse(previewData);

      if (parsed && typeof parsed === 'object') {
        return parsed as Record<string, unknown>;
      }
      return {};
    } catch {
      return {};
    }
  }, [previewData]);

  const jsonError = useMemo(
    () => validatePreviewData(previewData),
    [previewData],
  );

  const handleSendTest = (recipient: string) => {
    const formData = new FormData();

    formData.append('intent', 'send-test-email');

    formData.append('recipient', recipient);

    formData.append('subject', form.subject);

    formData.append('html', form.html);

    formData.append('previewData', previewData);

    testFetcher.submit(formData, {
      method: 'post',
    });
  };

  useEffect(() => {
    const result = testFetcher.data;
    if (!result) {
      return;
    }

    if (result.success) {
      toast.success(result.message ?? 'Success');
      setTestModalOpen(false);
    }

    if (!result.success) {
      toast.error(result.error);
    }
  }, [testFetcher.data]);

  useEffect(() => {
    if (!templateId) {
      return;
    }

    const result = saveFetcher.data;

    if (!result) {
      return;
    }

    if (result.success) {
      toast.success(result.message ?? 'Template updated');
    } else {
      toast.error(result.error);
    }
  }, [saveFetcher.data, templateId]);

  useEffect(() => {
    const result = actionFetcher.data;

    if (!result) {
      return;
    }

    if (result.success) {
      toast.success(result.message ?? 'Success');
      if (result.intent === 'duplicate-template') {
        const templateId = result.data?.templateId;
        if (templateId) {
          window.location.href = `/admin/templates/${templateId}`;
        }
      }
      if (result.intent === 'delete-template') {
        window.location.href = '/admin/templates';
      }
      return;
    }
    toast.error(result.error);
  }, [actionFetcher.data]);

  return (
    <div className="min-h-screen flex flex-col">
      <TemplateEditorToolbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onSave={handleSave}
        onSendTest={() => setTestModalOpen(true)}
      />

      <div className="flex-1 min-h-0 min-w-0">
        {activeTab === 'DESIGN' && (
          <div className="h-full min-h-0 overflow-hidden">
            <TemplateCodeEditor
              value={form.html}
              onChange={(value) =>
                setForm((previous) => ({
                  ...previous,
                  html: value,
                }))
              }
            />
          </div>
        )}
        {activeTab === 'DATA' && (
          <TemplateDataTab
            error={jsonError}
            value={previewData}
            onChange={setPreviewData}
          />
        )}

        {activeTab === 'PREVIEW' && (
          <div className="h-full min-w-0 flex flex-col overflow-hidden">
            <TemplatePreviewToolbar
              device={previewDevice}
              onChange={setPreviewDevice}
            />

            <div className="flex-1 min-h-0">
              <TemplatePreview
                html={form.html}
                data={parsedPreviewData}
                device={previewDevice}
              />
            </div>
          </div>
        )}

        {activeTab === 'VARIABLES' && (
          <TemplateVariablesTab variables={variables} />
        )}

        {activeTab === 'SETTINGS' && (
          <TemplateSettingsTab
            form={form}
            onChange={setForm}
            onDuplicate={templateId ? handleDuplicate : undefined}
            onDelete={templateId ? handleDelete : undefined}
            processing={actionFetcher.state !== 'idle'}
          />
        )}
      </div>
      <SendTestEmailModal
        open={testModalOpen}
        sending={testFetcher.state === 'submitting'}
        onClose={() => setTestModalOpen(false)}
        onSend={handleSendTest}
      />
    </div>
  );
}
