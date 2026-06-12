import type { ActionResult } from '../types/action-result';
import {
    renderTemplate,
  } from './renderer/render-template';
  
  import {
    sendEmail,
  } from '~/lib/email/email.service.server';
  
  interface SendTestTemplateEmailInput {
    recipient: string;
  
    subject: string;
  
    html: string;
  
    data: Record<
      string,
      unknown
    >;
  }
  
  export async function sendTestTemplateEmail({
    recipient,
    subject,
    html,
    data,
  }: SendTestTemplateEmailInput): Promise<ActionResult> {
    if (!recipient) {
      return {
        success: false,
        error:
          'Recipient email is required',
      };
    }
  
    try {
      const renderedHtml =
        renderTemplate(
          html,
          data,
        );
  
      await sendEmail({
        to: recipient,
        subject,
        html:
          renderedHtml,
      });
  
      return {
        success: true,
        message:
          'Test email sent successfully',
      };
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to send email',
      };
    }
  }