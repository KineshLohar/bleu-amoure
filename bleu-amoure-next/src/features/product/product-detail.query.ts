export const PRODUCT_DETAIL_QUERY = `#graphql
  query ProductDetail(
    $handle: String!
    $country: CountryCode!
    $language: LanguageCode!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      id
      handle
      title
      description
      descriptionHtml
      vendor
      productType
      availableForSale

      seo {
        title
        description
      }

      images(first: 20) {
        nodes {
          id
          url
          altText
          width
          height
        }
      }

      options {
        name
        values
      }

      variants(first: 100) {
        nodes {
          id
          title
          availableForSale
          quantityAvailable

          price {
            amount
            currencyCode
          }

          compareAtPrice {
            amount
            currencyCode
          }

          image {
            id
            url
            altText
            width
            height
          }

          selectedOptions {
            name
            value
          }
        }
      }

      collections(first: 5) {
        nodes {
          id
          title
          handle
        }
      }

      metafields(
        identifiers: [
          {namespace: "bleu", key: "origin"}
          {namespace: "bleu", key: "craft_time"}
          {namespace: "bleu", key: "materials"}
          {namespace: "bleu", key: "occasion"}
          {namespace: "bleu", key: "dimensions"}
          {namespace: "bleu", key: "weight"}
          {namespace: "bleu", key: "care_instructions"}
          {namespace: "bleu", key: "story"}
        ]
      ) {
        key
        value
      }
    }
  }
`;