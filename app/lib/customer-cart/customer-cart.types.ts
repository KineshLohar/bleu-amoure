export interface CustomerCartReference {
    customerId: string;
    cartId: string | null;
  }
  
  export interface SaveCustomerCartReferenceInput {
    customerId: string;
    cartId: string;
  }
  
  export const CUSTOMER_CART_METAFIELD = {
    namespace: 'custom',
    key: 'active_cart_id',
  } as const;