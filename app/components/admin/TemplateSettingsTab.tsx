import { Copy, Trash2 } from 'lucide-react';
import type {TemplateFormState} from '~/lib/template/types/template.types';

interface Props {
  form: TemplateFormState;

  onChange: (form: TemplateFormState) => void;
  onDuplicate?: () => void;

  onDelete?: () => void;

  processing?: boolean;
}

export function TemplateSettingsTab({form, onChange, onDelete, onDuplicate, processing}: Props) {
  return (
    <div className="mx-auto max-w-4xl p-4 h-full">
      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Template Name
          </label>

          <input
            value={form.name}
            onChange={(event) =>
              onChange({
                ...form,
                name: event.target.value,
              })
            }
            className="w-full rounded-lg border px-4 py-3"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Category</label>

          <select
            value={form.category}
            onChange={(event) =>
              onChange({
                ...form,
                category: event.target.value as 'NEWSLETTER' | 'CAMPAIGN',
              })
            }
            className="w-full rounded-lg border px-4 py-3"
          >
            <option value="NEWSLETTER">Newsletter</option>

            <option value="CAMPAIGN">Campaign</option>
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Subject</label>

          <input
            value={form.subject}
            onChange={(event) =>
              onChange({
                ...form,
                subject: event.target.value,
              })
            }
            className="w-full rounded-lg border px-4 py-3"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Preview Text</label>

          <textarea
            rows={5}
            value={form.previewText}
            onChange={(event) =>
              onChange({
                ...form,
                previewText: event.target.value,
              })
            }
            className="w-full rounded-lg border px-4 py-3"
          />
        </div>
      </div>
      <div className="border-t pt-6">
        <h3 className="mb-4 text-sm font-medium">Template Actions</h3>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onDuplicate}
            disabled={processing}
            className="inline-flex items-center gap-2 rounded-lg border px-4 py-2"
          >
            <Copy className="h-4 w-4" />
            Duplicate
          </button>

          <button
            type="button"
            onClick={onDelete}
            disabled={processing}
            className="inline-flex items-center gap-2 rounded-lg border border-red-500 text-red-500 px-4 py-2"
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
