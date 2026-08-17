import { customerAccountQuery } from "@/lib/shopify/customer-account-client";
import { CustomerOrder, CustomerOrdersPage } from "./orders.types";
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
