import type {
    SendEmailInput,
  } from './email.types';
  
  import {
    sendResendEmail,
  } from './resend.server';
  
  export async function sendEmail(
    input: SendEmailInput,
  ) {
    const provider =
      process.env
        .EMAIL_PROVIDER;
  
    switch (
      provider
    ) {
      case 'resend':
      default:
        return sendResendEmail(
          input,
        );
    }
  }