export type CustomerOrder = {
  id: string;
  name: string;
  createdAt: string;
  currencyCode: string;
  fulfillmentStatus:
    | "FULFILLED"
    | "IN_PROGRESS"
    | "ON_HOLD"
    | "OPEN"
    | "PARTIALLY_FULFILLED"
    | "PENDING_FULFILLMENT"
    | "RESTOCKED"
    | "SCHEDULED"
    | "UNFULFILLED";
  financialStatus: string | null;
  cancelledAt: string | null;
  cancelReason: string | null;
  totalPrice: {
    amount: string;
    currencyCode: string;
  };
  lineItems: {
    nodes: Array<{
      quantity: number;
    }>;
  };
  fulfillments: {
    nodes: Array<{
      status: string | null;
      latestShipmentStatus: string | null;
      trackingInformation: Array<{
        company: string | null;
        number: string | null;
        url: string | null;
      }>;
    }>;
  };
};

export type CustomerOrderDetails = {
  id: string;
  name: string;
  confirmationNumber: string | null;
  createdAt: string;
  processedAt: string | null;
  updatedAt: string;
  currencyCode: string;
  financialStatus: string | null;
  fulfillmentStatus:
    | "FULFILLED"
    | "IN_PROGRESS"
    | "ON_HOLD"
    | "OPEN"
    | "PARTIALLY_FULFILLED"
    | "PENDING_FULFILLMENT"
    | "RESTOCKED"
    | "SCHEDULED"
    | "UNFULFILLED";
  cancelledAt: string | null;
  cancelReason: string | null;
  customerLocale: string | null;
  email: string | null;
  phone: string | null;
  statusPageUrl: string | null;

  subtotal: Money;
  totalShipping: Money;
  totalTax: Money;
  totalDuties: Money;
  totalPrice: Money;
  totalRefunded: Money;

  shippingAddress: CustomerOrderAddress | null;
  billingAddress: CustomerOrderAddress | null;

  lineItems: {
    nodes: CustomerOrderLineItem[];
  };

  fulfillments: {
    nodes: CustomerOrderFulfillment[];
  };

  refunds: CustomerOrderRefund[];
};

export type Money = {
  amount: string;
  currencyCode: string;
};

export type CustomerOrderAddress = {
  firstName: string | null;
  lastName: string | null;
  company: string | null;
  address1: string | null;
  address2: string | null;
  city: string | null;
  zoneCode: string | null;
  territoryCode: string | null;
  zip: string | null;
  phoneNumber: string | null;
  formatted: string[];
};

export type CustomerOrderLineItem = {
  id: string;
  name: string;
  title: string;
  presentmentTitle: string | null;
  variantTitle: string | null;
  quantity: number;
  sku: string | null;

  image: {
    url: string;
    altText: string | null;
  } | null;

  price: Money;
  totalPrice: Money;
  currentTotalPrice: Money;
  totalDiscount: Money;
  refundableQuantity: number;
};

export type CustomerOrderFulfillment = {
  id: string;
  createdAt: string;
  estimatedDeliveryAt: string | null;
  status: string | null;
  latestShipmentStatus: string | null;
  trackingInformation: Array<{
    company: string | null;
    number: string | null;
    url: string | null;
  }>;
};

export type CustomerOrderRefund = {
  id: string;
  createdAt: string;
  returnName: string | null;
  totalRefunded: Money;
};

export type CustomerOrdersPage = {
  orders: CustomerOrder[];
  pageInfo: {
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    startCursor: string | null;
    endCursor: string | null;
  };
};