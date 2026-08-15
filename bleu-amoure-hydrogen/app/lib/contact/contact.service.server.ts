import {
    sendEmail,
  } from '~/lib/email/email.service.server';
  
  import {
    buildContactAdminEmail,
  } from '~/lib/email/templates/contact-admin.template';
  
  import {
    buildContactCustomerEmail,
  } from '~/lib/email/templates/contact-customer.template';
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
          `Contact Form${
            input.subject
              ? ` — ${input.subject}`
              : ''
          }`,
  
        replyTo:
          input.email,
  
        html:
          buildContactAdminEmail(
            input,
          ),
      });
  
      await sendEmail({
        to:
          input.email,
  
        subject:
          'We received your message',
  
        html:
          buildContactCustomerEmail(
            {
              name:
                input.name,
            },
          ),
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