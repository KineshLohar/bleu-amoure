import { z } from 'zod';

export const templateFormSchema =
  z.object({
    name:
      z.string()
        .min(1),

    category:
      z.enum([
        'NEWSLETTER',
        'CAMPAIGN',
      ]),

    subject:
      z.string()
        .min(1),

    previewText:
      z.string(),

    html:
      z.string()
        .min(1),
  });

  export function validatePreviewData(
    value: string,
  ) {
    try {
      JSON.parse(
        value,
      );
  
      return null;
    } catch (
      error
    ) {
      return error instanceof Error
        ? error.message
        : 'Invalid JSON';
    }
  }