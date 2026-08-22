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
  totalPrice: Money;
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
  formatted: string[];
};

export type CustomerOrderLineItem = {
  id: string;
  name: string;
  title: string;
  presentmentTitle: string | null;
  variantTitle: string | null;
  quantity: number;

  image: {
    url: string;
    altText: string | null;
  } | null;

  price: Money;
  currentTotalPrice: Money;
  totalDiscount: Money;

  customAttributes: Array<{
    key: string;
    value: string | null;
  }>;
};

export type CustomerOrderFulfillment = {
  id: string;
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