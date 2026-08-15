/**
 * CUSTOMER TYPES — Bleu Amoure
 *
 * Customer domain contracts.
 */

export interface CustomerAddress {
    id: string;
    firstName?: string | null;
    lastName?: string | null;
    address1: string;
    address2?: string | null;
    city: string;
    province?: string | null;
    country: string;
    zip: string;
    phone?: string | null;
    formatted?: string[];
  }
  
  export interface CustomerProfile {
    id: string;
    email: string;
    firstName?: string | null;
    lastName?: string | null;
    phone?: string | null;
    acceptsMarketing?: boolean;
    createdAt?: string;
  }
  
  export interface CustomerProfileUpdateInput {
    firstName?: string;
    lastName?: string;
    phone?: string;
    acceptsMarketing?: boolean;
  }
  
  export interface CustomerOrderMoney {
    amount: string;
    currencyCode: string;
  }
  
  export interface CustomerOrderLineItemVariant {
    title?: string | null;
    sku?: string | null;
    image?: {
      url: string;
      altText?: string | null;
      width?: number | null;
      height?: number | null;
    } | null;
    price?: CustomerOrderMoney | null;
    product?: {
      handle: string;
      title: string;
    } | null;
  }
  
  export interface CustomerOrderLineItem {
    title: string;
    quantity: number;
    variant?: CustomerOrderLineItemVariant | null;
  }
  
  export interface CustomerOrder {
    id: string;
    name: string;
    orderNumber: number;
    processedAt: string;
    financialStatus?: string | null;
    fulfillmentStatus?: string | null;
    statusUrl: string;
    currentTotalPrice?: CustomerOrderMoney | null;
    currentSubtotalPrice?: CustomerOrderMoney | null;
    currentTotalTax?: CustomerOrderMoney | null;
    shippingAddress?: {
      address1?: string | null;
      city?: string | null;
      country?: string | null;
    } | null;
    lineItems: {
      nodes: CustomerOrderLineItem[];
    };
  }
  
  export interface CustomerOrdersPageInfo {
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    startCursor?: string | null;
    endCursor?: string | null;
  }
  
  export interface CustomerOrdersResult {
    pageInfo: CustomerOrdersPageInfo;
    nodes: CustomerOrder[];
  }
  
  export interface CustomerDashboard {
    profile: CustomerProfile;
    defaultAddress?: CustomerAddress | null;
    recentOrders: CustomerOrder[];
  }
  
  export interface AddressCreateInput {
    firstName?: string;
    lastName?: string;
    address1: string;
    address2?: string;
    city: string;
    province?: string;
    country: string;
    zip: string;
    phone?: string;
  }
  
  export interface AddressUpdateInput extends AddressCreateInput {
    id: string;
  }