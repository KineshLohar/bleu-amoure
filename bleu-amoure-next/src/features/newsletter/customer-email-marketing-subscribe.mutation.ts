export const CUSTOMER_EMAIL_MARKETING_SUBSCRIBE_MUTATION = `#graphql
  mutation CustomerEmailMarketingSubscribe($email: String!) {
    customerEmailMarketingSubscribe(email: $email) {
      customer {
        id
      }

      customerUserErrors {
        field
        message
        code
      }
    }
  }
`;