import {useMemo} from 'react';

import {renderTemplate} from '~/lib/template/renderer/render-template';
import {
  TEMPLATE_PREVIEW_WIDTHS,
  type TemplatePreviewDevice,
} from '~/lib/template/types/template.types';

interface Props {
  html: string;

  data: Record<string, unknown>;
  device: TemplatePreviewDevice;
}

export function TemplatePreview({html, data, device}: Props) {
  const renderedHtml = useMemo(() => renderTemplate(html, data), [html, data]);

  return (
    <div className="h-full w-full overflow-auto bg-neutral-100">
      <div className="flex justify-center p-3">
        <div
          className="transition-all duration-300"
          style={{
            width: TEMPLATE_PREVIEW_WIDTHS[device],
          }}
        >
          <div className="overflow-hidden rounded-xl border bg-white shadow-xl">
            <iframe
              title="Email Preview"
              srcDoc={renderedHtml}
              className="block w-full"
              style={{
                border: 'none',
                height: '1000px',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
