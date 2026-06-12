export const TEMPLATE_EDITOR_TABS = [
    'DESIGN',
    'PREVIEW',
    'VARIABLES',
    'DATA',
    'SETTINGS',
  ] as const;
  
  export type TemplateEditorTab =
    (typeof TEMPLATE_EDITOR_TABS)[number];