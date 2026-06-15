export const GET_CUSTOMER_BY_EMAIL_QUERY = `#graphql
query GetCustomerByEmail(
  $query: String!
) {
  customers(
    first: 1
    query: $query
  ) {
    nodes {
      id
      email

      emailMarketingConsent {
        marketingState
        marketingOptInLevel
        consentUpdatedAt
      }
    }
  }
}
`;