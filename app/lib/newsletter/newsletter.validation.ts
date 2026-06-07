import {
  z,
} from 'zod';

export const newsletterSchema =
  z.object({
    email:
      z.string().email(),

    source:
      z.enum([
        'FOOTER',
        'BLUE_CIRCLE',
        'BLOG',
        'POPUP',
        'ACCOUNT',
        'CHECKOUT',
        'MANUAL',
      ]),
  });

export type NewsletterInput =
  z.infer<
    typeof newsletterSchema
  >;