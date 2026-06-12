
export interface SendEmailInput {
  to: string | string[];

  subject: string;

  html?: string;

  react?: React.ReactNode;

  replyTo?: string;
}