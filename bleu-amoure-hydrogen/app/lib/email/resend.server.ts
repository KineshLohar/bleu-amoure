import {Resend} from 'resend';

import type {
  SendEmailInput,
} from './email.types';

export async function sendResendEmail(
  input: SendEmailInput,
) {

  const apiKey =
    process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error(
      'RESEND_API_KEY is not configured',
    );
  }

  const resend =
    new Resend(
      apiKey,
    );

  return resend.emails.send({
    from:
      process.env.EMAIL_FROM!,

    to:
      input.to,

    subject:
      input.subject,

    html:
      input.html,

    replyTo:
      input.replyTo,
  });
}