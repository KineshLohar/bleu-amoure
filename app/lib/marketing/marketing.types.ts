export interface MarketingSubscriber {
    id: string;
    email: string;
  }
  
  export interface SubscribeToMarketingResult {
    success: boolean;
    message: string;
  }