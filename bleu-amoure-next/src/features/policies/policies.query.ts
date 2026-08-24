export const POLICY_FRAGMENT = `
  fragment PolicyFields on ShopPolicy {
    body
    handle
    id
    title
    url
  }
`;

export const POLICY_QUERY = `
  ${POLICY_FRAGMENT}

  query Policies(
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(
    country: $country
    language: $language
  ) {
    shop {
      privacyPolicy {
        ...PolicyFields
      }

      shippingPolicy {
        ...PolicyFields
      }

      termsOfService {
        ...PolicyFields
      }

      refundPolicy {
        ...PolicyFields
      }
    }
  }
`;