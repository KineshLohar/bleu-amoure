import { z } from 'zod';

export const ContactFormSchema =
    z.object({
        name:
            z.string()
                .trim()
                .min(2, 'Name is required')
                .max(100),

        email: z
            .string()
            .trim()
            .email(
                'Valid email required',
            ),

        subject:
            z.string()
                .trim()
                .max(100)
                .default(""),

        message:
            z.string()
                .trim()
                .min(
                    10,
                    'Message is too short',
                )
                .max(5000),
    });

export type ContactFormInput =
    z.infer<
        typeof ContactFormSchema
    >;