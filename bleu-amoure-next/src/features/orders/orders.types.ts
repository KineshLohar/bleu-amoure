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
  
  export type CustomerOrdersPage = {
    orders: CustomerOrder[];
    pageInfo: {
      hasNextPage: boolean;
      hasPreviousPage: boolean;
      startCursor: string | null;
      endCursor: string | null;
    };
  };