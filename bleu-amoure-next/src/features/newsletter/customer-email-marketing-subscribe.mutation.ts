export const CUSTOMER_EMAIL_MARKETING_SUBSCRIBE_MUTATION = `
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