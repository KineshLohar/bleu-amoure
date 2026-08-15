export interface CheckoutIssue {
    code:
      | 'OUT_OF_STOCK'
      | 'UNAVAILABLE'
      | 'INSUFFICIENT_STOCK';
  
    lineId: string;
  
    variantId: string;
  
    message: string;
  
    bundleId?: string;
  
    bundleType?:
      | 'custom_gift'
      | 'curated_gift';
  
    role?:
      | 'item'
      | 'packaging';
  }
  
  export interface CheckoutValidationResult {
    valid: boolean;
  
    issues: CheckoutIssue[];
  }