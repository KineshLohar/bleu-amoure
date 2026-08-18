import { customerAccountQuery } from "@/lib/shopify/customer-account-client";
import { CustomerOrder, CustomerOrderDetails, CustomerOrdersPage } from "./orders.types";
import { getSessionOrThrow } from "../customer/customer-account.service";

const CUSTOMER_ORDERS_QUERY = `
  query CustomerOrders(
    $first: Int!
    $after: String
  ) {
    customer {
      orders(
        first: $first
        after: $after
        reverse: true
      ) {
        nodes {
          id
          name
          createdAt
          currencyCode
          fulfillmentStatus
          financialStatus
          cancelledAt
          cancelReason

          totalPrice {
            amount
            currencyCode
          }

          lineItems(first: 50) {
            nodes {
              quantity
            }
          }

          fulfillments(first: 10) {
            nodes {
              status
              latestShipmentStatus

              trackingInformation {
                company
                number
                url
              }
            }
          }
        }

        pageInfo {
          hasNextPage
          hasPreviousPage
          startCursor
          endCursor
        }
      }
    }
  }
`;

const CUSTOMER_ORDER_QUERY = `
  query CustomerOrder($id: ID!) {
    order(id: $id) {
      id
      name
      confirmationNumber
      createdAt
      processedAt
      updatedAt
      currencyCode
      financialStatus
      fulfillmentStatus
      cancelledAt
      cancelReason
      customerLocale
      email
      phone
      statusPageUrl

      subtotal {
        amount
        currencyCode
      }

      totalShipping {
        amount
        currencyCode
      }

      totalTax {
        amount
        currencyCode
      }

      totalDuties {
        amount
        currencyCode
      }

      totalPrice {
        amount
        currencyCode
      }

      totalRefunded {
        amount
        currencyCode
      }

      shippingAddress {
        firstName
        lastName
        company
        address1
        address2
        city
        zoneCode
        territoryCode
        zip
        phoneNumber
        formatted
      }

      billingAddress {
        firstName
        lastName
        company
        address1
        address2
        city
        zoneCode
        territoryCode
        zip
        phoneNumber
        formatted
      }

      lineItems(first: 50) {
        nodes {
          id
          name
          title
          presentmentTitle
          variantTitle
          quantity
          sku

          image {
            url
            altText
          }

          price {
            amount
            currencyCode
          }

          totalPrice {
            amount
            currencyCode
          }

          currentTotalPrice {
            amount
            currencyCode
          }

          totalDiscount {
            amount
            currencyCode
          }

          refundableQuantity
        }
      }

      fulfillments(first: 10) {
        nodes {
          id
          createdAt
          estimatedDeliveryAt
          status
          latestShipmentStatus

          trackingInformation {
            company
            number
            url
          }
        }
      }

      refunds {
        id
        createdAt
        returnName

        totalRefunded {
          amount
          currencyCode
        }
      }
    }
  }
`;

type CustomerOrdersResponse = {
  customer: {
    orders: {
      nodes: CustomerOrder[];
      pageInfo: {
        hasNextPage: boolean;
        hasPreviousPage: boolean;
        startCursor: string | null;
        endCursor: string | null;
      };
    };
  };
};

type CustomerOrderResponse = {
  order: CustomerOrderDetails | null;
};

export async function getCustomerOrders({
    after,
    before,
  }: {
    after?: string | null;
    before?: string | null;
  } = {}): Promise<CustomerOrdersPage> {
    const session = await getSessionOrThrow();
  
    const data = await customerAccountQuery<CustomerOrdersResponse>(
      session.accessToken,
      CUSTOMER_ORDERS_QUERY,
      {
        first: before ? null : 10,
        after: before ? null : after || null,
        last: before ? 10 : null,
        before: before || null,
      },
    );
  
    return {
      orders: data.customer.orders.nodes,
      pageInfo: data.customer.orders.pageInfo,
    };
  }

  export async function getCustomerOrder(
    orderId: string,
  ): Promise<CustomerOrderDetails | null> {
    const session = await getSessionOrThrow();
  
    const data = await customerAccountQuery<CustomerOrderResponse>(
      session.accessToken,
      CUSTOMER_ORDER_QUERY,
      {
        id: orderId,
      },
    );
  
    return data.order;
  }