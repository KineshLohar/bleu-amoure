export interface SendEmailInput {
    to: string | string[];
  
    subject: string;
  
    html: string;
  
    replyTo?: string;
  }