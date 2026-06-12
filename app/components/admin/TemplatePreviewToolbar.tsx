import { TEMPLATE_PREVIEW_DEVICES, type TemplatePreviewDevice } from "~/lib/template/types/template.types";

  interface Props {
    device: TemplatePreviewDevice;
  
    onChange: (
      device: TemplatePreviewDevice,
    ) => void;
  }
  
  export function TemplatePreviewToolbar({
    device,
    onChange,
  }: Props) {
    return (
      <div className="border-b bg-background px-6 py-3">
  
        <div className="flex flex-wrap gap-2">
  
          {TEMPLATE_PREVIEW_DEVICES.map(
            (
              previewDevice,
            ) => (
              <button
                key={
                  previewDevice
                }
                type="button"
                onClick={() =>
                  onChange(
                    previewDevice,
                  )
                }
                className={[
                  'rounded-lg border px-4 py-2 text-sm',
  
                  device ===
                  previewDevice
                    ? 'border-black'
                    : '',
                ].join(' ')}
              >
                {
                  previewDevice
                }
              </button>
            ),
          )}
  
        </div>
  
      </div>
    );
  }