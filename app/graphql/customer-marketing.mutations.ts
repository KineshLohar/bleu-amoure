export const CREATE_MARKETING_SUBSCRIBER_MUTATION = `#graphql
mutation CustomerCreate(
  $input: CustomerInput!
) {
  customerCreate(
    input: $input
  ) {
    customer {
      id
      email
    }

    userErrors {
      field
      message
    }
  }
}
`;

export const UPDATE_MARKETING_CONSENT_MUTATION = `#graphql
mutation CustomerEmailMarketingConsentUpdate(
  $customerId: ID!
  $emailMarketingConsent: CustomerEmailMarketingConsentInput!
) {
  customerEmailMarketingConsentUpdate(
    customerId: $customerId
    emailMarketingConsent: $emailMarketingConsent
  ) {
    customer {
      id
      email
    }

    userErrors {
      field
      message
    }
  }
}
`;