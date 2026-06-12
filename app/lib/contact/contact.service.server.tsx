import {
  sendEmail,
} from '~/lib/email/email.service.server';

import { captureException } from '../infrastructure/monitoring.server';
import type { ContactFormInput } from './contact.validation';

export async function submitContactForm(
  input: ContactFormInput,
) {
  try {

    await sendEmail({
      to:
        process.env
          .CONTACT_RECEIVER!,

      subject:
        `Contact Form${input.subject
          ? ` — ${input.subject}`
          : ''
        }`,

      replyTo:
        input.email,

      react: (
        // <ContactAdminEmail
        //   name={input.name}
        //   email={input.email}
        //   subject={input.subject}
        //   message={input.message}
        // />
        <>hii</>
      ),
    });

    await sendEmail({
      to:
        input.email,

      subject:
        'We received your message',

      react: (
        // <ContactCustomerEmail
        //   name={input.name}
        // />
        <>h11sdfs</>
      )
    });

    return {
      success: true,
    };

  } catch (
  error
  ) {

    captureException(
      error,
      {
        metadata: {
          operation:
            'contact_form',
        },
      },
    );

    throw error;
  }
}