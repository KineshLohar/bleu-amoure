/**
 * CUSTOMER MUTATIONS — Bleu Amoure
 *
 * Shopify Storefront API GraphQL mutations for authentication.
 * Used by server-side actions only — never called client-side.
 *
 * Mutations:
 *   CUSTOMER_LOGIN        → customerAccessTokenCreate
 *   CUSTOMER_REGISTER     → customerCreate
 *   CUSTOMER_RECOVER      → customerRecover
 *   CUSTOMER_LOGOUT       → customerAccessTokenDelete
 *   CUSTOMER_UPDATE       → customerUpdate
 *   ADDRESS_CREATE        → customerAddressCreate
 *   ADDRESS_UPDATE        → customerAddressUpdate
 *   ADDRESS_DELETE        → customerAddressDelete
 *   ADDRESS_SET_DEFAULT   → customerDefaultAddressUpdate
 */

// ── Login ─────────────────────────────────────────────────────────────────────

export const CUSTOMER_LOGIN_MUTATION = `#graphql
  mutation customerAccessTokenCreate($input: CustomerAccessTokenCreateInput!) {
    customerAccessTokenCreate(input: $input) {
      customerAccessToken {
        accessToken
        expiresAt
      }
      customerUserErrors {
        code
        field
        message
      }
    }
  }
`;

// ── Register ──────────────────────────────────────────────────────────────────

export const CUSTOMER_REGISTER_MUTATION = `#graphql
  mutation customerCreate($input: CustomerCreateInput!) {
    customerCreate(input: $input) {
      customer {
        id
        email
        firstName
        lastName
        acceptsMarketing
      }
      customerUserErrors {
        code
        field
        message
      }
    }
  }
`;

// ── Password recovery ─────────────────────────────────────────────────────────

export const CUSTOMER_RECOVER_MUTATION = `#graphql
  mutation customerRecover($email: String!) {
    customerRecover(email: $email) {
      customerUserErrors {
        code
        field
        message
      }
    }
  }
`;

// ── Logout (invalidate token) ─────────────────────────────────────────────────

export const CUSTOMER_LOGOUT_MUTATION = `#graphql
  mutation customerAccessTokenDelete($customerAccessToken: String!) {
    customerAccessTokenDelete(customerAccessToken: $customerAccessToken) {
      deletedAccessToken
      deletedCustomerAccessTokenId
      userErrors {
        field
        message
      }
    }
  }
`;

// ── Update profile ────────────────────────────────────────────────────────────

export const CUSTOMER_UPDATE_MUTATION = `#graphql
  mutation customerUpdate(
    $customerAccessToken: String!
    $customer: CustomerUpdateInput!
  ) {
    customerUpdate(
      customerAccessToken: $customerAccessToken
      customer: $customer
    ) {
      customer {
        id
        email
        firstName
        lastName
        phone
        acceptsMarketing
      }
      customerAccessToken {
        accessToken
        expiresAt
      }
      customerUserErrors {
        code
        field
        message
      }
    }
  }
`;

// ── Addresses ─────────────────────────────────────────────────────────────────

export const ADDRESS_CREATE_MUTATION = `#graphql
  mutation customerAddressCreate(
    $customerAccessToken: String!
    $address: MailingAddressInput!
  ) {
    customerAddressCreate(
      customerAccessToken: $customerAccessToken
      address: $address
    ) {
      customerAddress {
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
      customerUserErrors {
        code
        field
        message
      }
    }
  }
`;

export const ADDRESS_UPDATE_MUTATION = `#graphql
  mutation customerAddressUpdate(
    $customerAccessToken: String!
    $id: ID!
    $address: MailingAddressInput!
  ) {
    customerAddressUpdate(
      customerAccessToken: $customerAccessToken
      id: $id
      address: $address
    ) {
      customerAddress {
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
      customerUserErrors {
        code
        field
        message
      }
    }
  }
`;

export const ADDRESS_DELETE_MUTATION = `#graphql
  mutation customerAddressDelete($customerAccessToken: String!, $id: ID!) {
    customerAddressDelete(customerAccessToken: $customerAccessToken, id: $id) {
      deletedCustomerAddressId
      customerUserErrors {
        code
        field
        message
      }
    }
  }
`;

export const ADDRESS_SET_DEFAULT_MUTATION = `#graphql
  mutation customerDefaultAddressUpdate(
    $customerAccessToken: String!
    $addressId: ID!
  ) {
    customerDefaultAddressUpdate(
      customerAccessToken: $customerAccessToken
      addressId: $addressId
    ) {
      customer {
        id
        defaultAddress {
          id
        }
      }
      customerUserErrors {
        code
        field
        message
      }
    }
  }
`;