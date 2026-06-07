export interface NewsletterPreferences {
    collections: boolean;
    stories: boolean;
    gifting: boolean;
  }
  
  export interface CreateSubscriberInput {
    email: string;
  
    source:
      | 'FOOTER'
      | 'BLUE_CIRCLE'
      | 'BLOG'
      | 'POPUP'
      | 'ACCOUNT'
      | 'CHECKOUT'
      | 'MANUAL';
  }

  export interface SubscribeResult {
    success: boolean;
  
    created: boolean;
  
    alreadySubscribed: boolean;
  
    message: string;
  }