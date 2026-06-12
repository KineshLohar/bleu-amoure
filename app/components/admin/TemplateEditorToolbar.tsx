import type {
  TemplateEditorTab,
} from './template-editor-tabs';

interface Props {
  activeTab: TemplateEditorTab;

  onTabChange: (
    tab: TemplateEditorTab,
  ) => void;

  onSave: () => void;
  onSendTest:() => void;
}

const tabs: TemplateEditorTab[] =
  [
    'DESIGN',
    'PREVIEW',
    'VARIABLES',
    'DATA',
    'SETTINGS',
  ];

export function TemplateEditorToolbar({
  activeTab,
  onTabChange,
  onSave,
  onSendTest
}: Props) {
  return (
    <div className="border-b bg-background">

      <div className="flex items-center justify-between px-6 py-4">

        <div>
          <h1 className="text-xl font-semibold">
            Email Template
          </h1>

          <p className="text-sm text-muted-foreground">
            Design, preview and manage templates.
          </p>
        </div>

        <div className="flex items-center gap-2">

          <button
            type="button"
            onClick={
              onSave
            }
            className="rounded-lg border px-4 py-2"
          >
            Save Draft
          </button>

          <button
            type="button"
            onClick={onSendTest}
            className="rounded-lg border px-4 py-2"
          >
            Send Test
          </button>

        </div>

      </div>

      <div className="flex items-center px-6">

        {tabs.map(
          (tab) => (
            <button
              key={tab}
              type="button"
              onClick={() =>
                onTabChange(
                  tab,
                )
              }
              className={[
                'border-b-2 px-4 py-3 text-sm',
                activeTab ===
                tab
                  ? 'border-black font-medium'
                  : 'border-transparent text-muted-foreground',
              ].join(' ')}
            >
              {tab}
            </button>
          ),
        )}

      </div>

    </div>
  );
}