export const CUSTOMER_EMAIL_MARKETING_SUBSCRIBE_MUTATION = `#graphql
  mutation CustomerEmailMarketingSubscribe {
    customerEmailMarketingSubscribe {
      emailAddress {
        emailAddress
        marketingState
      }

      userErrors {
        field
        message
        code
      }
    }
  }
`;

export const CUSTOMER_EMAIL_MARKETING_UNSUBSCRIBE_MUTATION = `#graphql
  mutation CustomerEmailMarketingUnsubscribe {
    customerEmailMarketingUnsubscribe {
      emailAddress {
        emailAddress
        marketingState
      }

      userErrors {
        field
        message
        code
      }
    }
  }
`;