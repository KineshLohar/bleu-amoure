/**
 * CUSTOMER QUERIES — Bleu Amoure
 *
 * Shopify Storefront API GraphQL queries for authenticated customer data.
 * All require a valid customerAccessToken.
 *
 * Queries:
 *   CUSTOMER_PROFILE  → basic profile info
 *   CUSTOMER_ORDERS   → order history with line items
 *   CUSTOMER_ADDRESSES→ saved addresses
 *   CUSTOMER_FULL     → everything in one query (dashboard)
 */

// ── Full customer (dashboard) ─────────────────────────────────────────────────

export const CUSTOMER_FULL_QUERY = `#graphql
  query customerFull($customerAccessToken: String!) {
    customer(customerAccessToken: $customerAccessToken) {
      id
      firstName
      lastName
      email
      phone
      acceptsMarketing
      createdAt
      defaultAddress {
        id
        address1
        address2
        city
        province
        country
        zip
        firstName
        lastName
        phone
      }
      orders(first: 3, sortKey: PROCESSED_AT, reverse: true) {
        nodes {
          id
          name
          orderNumber
          processedAt
          financialStatus
          fulfillmentStatus
          statusUrl
          currentTotalPrice {
            amount
            currencyCode
          }
          lineItems(first: 3) {
            nodes {
              title
              quantity
              variant {
                image {
                  url
                  altText
                  width
                  height
                }
                price {
                  amount
                  currencyCode
                }
              }
            }
          }
        }
      }
    }
  }
`;

// ── Profile only ──────────────────────────────────────────────────────────────

export const CUSTOMER_PROFILE_QUERY = `#graphql
  query customerProfile($customerAccessToken: String!) {
    customer(customerAccessToken: $customerAccessToken) {
      id
      firstName
      lastName
      email
      phone
      acceptsMarketing
      createdAt
    }
  }
`;

// ── Orders ────────────────────────────────────────────────────────────────────

export const CUSTOMER_ORDERS_QUERY = `#graphql
  query customerOrders(
    $customerAccessToken: String!
    $first: Int!
    $after: String
  ) {
    customer(customerAccessToken: $customerAccessToken) {
      orders(first: $first, after: $after, sortKey: PROCESSED_AT, reverse: true) {
        pageInfo {
          hasNextPage
          hasPreviousPage
          startCursor
          endCursor
        }
        nodes {
          id
          name
          orderNumber
          processedAt
          financialStatus
          fulfillmentStatus
          statusUrl
          currentTotalPrice {
            amount
            currencyCode
          }
          currentSubtotalPrice {
            amount
            currencyCode
          }
          currentTotalTax {
            amount
            currencyCode
          }
          shippingAddress {
            address1
            city
            country
          }
          lineItems(first: 5) {
            nodes {
              title
              quantity
              variant {
                title
                sku
                image {
                  url
                  altText
                  width
                  height
                }
                price {
                  amount
                  currencyCode
                }
                product {
                  handle
                  title
                }
              }
            }
          }
        }
      }
    }
  }
`;

// ── Addresses ─────────────────────────────────────────────────────────────────

export const CUSTOMER_ADDRESSES_QUERY = `#graphql
  query customerAddresses($customerAccessToken: String!) {
    customer(customerAccessToken: $customerAccessToken) {
      id
      defaultAddress {
        id
      }
      addresses(first: 10) {
        nodes {
          id
          firstName
          lastName
          address1
          address2
          city
          province
          country
          zip
          phone
          formatted
        }
      }
    }
  }
`;

export const CUSTOMER_ORDER_DETAIL_QUERY = `#graphql
  query customerOrderDetail(
    $customerAccessToken: String!
    $query: String!
  ) {
    customer(customerAccessToken: $customerAccessToken) {
      orders(
        first: 1
        query: $query
        sortKey: PROCESSED_AT
        reverse: true
      ) {
        nodes {
          id
          name
          orderNumber
          confirmationNumber
          processedAt

          financialStatus
          fulfillmentStatus
          statusUrl

          currentTotalPrice {
            amount
            currencyCode
          }

          currentSubtotalPrice {
            amount
            currencyCode
          }

          currentTotalTax {
            amount
            currencyCode
          }

          discountApplications(first: 10) {
            nodes {
              value {
                __typename

                ... on MoneyV2 {
                  amount
                  currencyCode
                }

                ... on PricingPercentageValue {
                  percentage
                }
              }
            }
          }

          shippingAddress {
            firstName
            lastName
            address1
            address2
            city
            province
            country
            zip
            phone
          }

          lineItems(first: 20) {
            nodes {
              title
              quantity

              variant {
                title
                sku

                image {
                  url
                  altText
                  width
                  height
                }

                price {
                  amount
                  currencyCode
                }

                product {
                  handle
                  title
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const CUSTOMER_ORDER_DETAIL_QUERY1 = `#graphql
  query customerOrderDetail(
    $customerAccessToken: String!
    $query: String!
  ) {
    customer(customerAccessToken: $customerAccessToken) {
      orders(
        first: 1
        query: $query
      ) {
        nodes {
          id
          name
          orderNumber
          processedAt
          financialStatus
          fulfillmentStatus
          statusUrl

          currentTotalPrice {
            amount
            currencyCode
          }

          currentSubtotalPrice {
            amount
            currencyCode
          }

          currentTotalTax {
            amount
            currencyCode
          }

          shippingAddress {
            firstName
            lastName
            address1
            address2
            city
            province
            country
            zip
            phone
          }

          lineItems(first: 20) {
            nodes {
              title
              quantity

              variant {
                title
                sku

                image {
                  url
                  altText
                  width
                  height
                }

                price {
                  amount
                  currencyCode
                }

                product {
                  handle
                  title
                }
              }
            }
          }
        }
      }
    }
  }
`;