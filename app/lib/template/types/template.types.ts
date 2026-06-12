export type EmailTemplateCategory =
  | 'NEWSLETTER'
  | 'CAMPAIGN';

export interface EmailTemplate {
  id: string;

  name: string;

  slug: string;

  category: EmailTemplateCategory;

  description: string | null;

  subject: string;

  previewText: string | null;

  html: string;

  variables: string[];

  isDefault: boolean;

  createdBy: string | null;

  createdAt: Date;

  updatedAt: Date;
}

export interface CreateEmailTemplateInput {
  name: string;

  slug: string;

  category: EmailTemplateCategory;

  description?: string;

  subject: string;

  previewText?: string;

  html: string;

  isDefault?: boolean;

  createdBy?: string;
}

export interface UpdateEmailTemplateInput {
  name?: string;

  slug?: string;

  category?: EmailTemplateCategory;

  description?: string;

  subject?: string;

  previewText?: string;

  html?: string;

  isDefault?: boolean;
}

export interface TemplatePreviewRequest {
  html: string;

  data: Record<
    string,
    unknown
  >;
}

export interface TemplatePreviewResponse {
  html: string;

  variables: string[];
}

export interface TemplateFormState {
  name: string;

  category:
    | 'NEWSLETTER'
    | 'CAMPAIGN';

  subject: string;

  previewText: string;

  html: string;
}

export const TEMPLATE_PREVIEW_DEVICES =
  [
    'DESKTOP',
    'TABLET',
    'MOBILE',
  ] as const;

export type TemplatePreviewDevice =
  (typeof TEMPLATE_PREVIEW_DEVICES)[number];

export const TEMPLATE_PREVIEW_WIDTHS =
  {
    DESKTOP: 1200,

    TABLET: 768,

    MOBILE: 390,
  } as const;