/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable eslint-comments/no-unlimited-disable */
/* eslint-disable */
import type * as StorefrontAPI from '@shopify/hydrogen/storefront-api-types';

export type ArticleQueryVariables = StorefrontAPI.Exact<{
  articleHandle: StorefrontAPI.Scalars['String']['input'];
  blogHandle: StorefrontAPI.Scalars['String']['input'];
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
}>;

export type ArticleQuery = {
  blog?: StorefrontAPI.Maybe<
    Pick<StorefrontAPI.Blog, 'handle'> & {
      articleByHandle?: StorefrontAPI.Maybe<
        Pick<
          StorefrontAPI.Article,
          'handle' | 'title' | 'contentHtml' | 'publishedAt'
        > & {
          author?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.ArticleAuthor, 'name'>
          >;
          image?: StorefrontAPI.Maybe<
            Pick<
              StorefrontAPI.Image,
              'id' | 'altText' | 'url' | 'width' | 'height'
            >
          >;
          seo?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.Seo, 'description' | 'title'>
          >;
        }
      >;
    }
  >;
};

export type BlogQueryVariables = StorefrontAPI.Exact<{
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
  blogHandle: StorefrontAPI.Scalars['String']['input'];
  first?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['Int']['input']>;
  last?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['Int']['input']>;
  startCursor?: StorefrontAPI.InputMaybe<
    StorefrontAPI.Scalars['String']['input']
  >;
  endCursor?: StorefrontAPI.InputMaybe<
    StorefrontAPI.Scalars['String']['input']
  >;
}>;

export type BlogQuery = {
  blog?: StorefrontAPI.Maybe<
    Pick<StorefrontAPI.Blog, 'title' | 'handle'> & {
      seo?: StorefrontAPI.Maybe<
        Pick<StorefrontAPI.Seo, 'title' | 'description'>
      >;
      articles: {
        nodes: Array<
          Pick<
            StorefrontAPI.Article,
            'contentHtml' | 'handle' | 'id' | 'publishedAt' | 'title'
          > & {
            author?: StorefrontAPI.Maybe<
              Pick<StorefrontAPI.ArticleAuthor, 'name'>
            >;
            image?: StorefrontAPI.Maybe<
              Pick<
                StorefrontAPI.Image,
                'id' | 'altText' | 'url' | 'width' | 'height'
              >
            >;
            blog: Pick<StorefrontAPI.Blog, 'handle'>;
          }
        >;
        pageInfo: Pick<
          StorefrontAPI.PageInfo,
          'hasPreviousPage' | 'hasNextPage' | 'endCursor' | 'startCursor'
        >;
      };
    }
  >;
};

export type ArticleItemFragment = Pick<
  StorefrontAPI.Article,
  'contentHtml' | 'handle' | 'id' | 'publishedAt' | 'title'
> & {
  author?: StorefrontAPI.Maybe<Pick<StorefrontAPI.ArticleAuthor, 'name'>>;
  image?: StorefrontAPI.Maybe<
    Pick<StorefrontAPI.Image, 'id' | 'altText' | 'url' | 'width' | 'height'>
  >;
  blog: Pick<StorefrontAPI.Blog, 'handle'>;
};

export type SearchProductFragment = {__typename: 'Product'} & Pick<
  StorefrontAPI.Product,
  'handle' | 'id' | 'publishedAt' | 'title' | 'trackingParameters' | 'vendor'
> & {
    selectedOrFirstAvailableVariant?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.ProductVariant, 'id'> & {
        image?: StorefrontAPI.Maybe<
          Pick<StorefrontAPI.Image, 'url' | 'altText' | 'width' | 'height'>
        >;
        price: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
        compareAtPrice?: StorefrontAPI.Maybe<
          Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>
        >;
        selectedOptions: Array<
          Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
        >;
        product: Pick<StorefrontAPI.Product, 'handle' | 'title'>;
      }
    >;
  };

export type SearchPageFragment = {__typename: 'Page'} & Pick<
  StorefrontAPI.Page,
  'handle' | 'id' | 'title' | 'trackingParameters'
>;

export type SearchArticleFragment = {__typename: 'Article'} & Pick<
  StorefrontAPI.Article,
  'handle' | 'id' | 'title' | 'trackingParameters'
>;

export type PageInfoFragmentFragment = Pick<
  StorefrontAPI.PageInfo,
  'hasNextPage' | 'hasPreviousPage' | 'startCursor' | 'endCursor'
>;

export type RegularSearchQueryVariables = StorefrontAPI.Exact<{
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  endCursor?: StorefrontAPI.InputMaybe<
    StorefrontAPI.Scalars['String']['input']
  >;
  first?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['Int']['input']>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
  last?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['Int']['input']>;
  term: StorefrontAPI.Scalars['String']['input'];
  startCursor?: StorefrontAPI.InputMaybe<
    StorefrontAPI.Scalars['String']['input']
  >;
}>;

export type RegularSearchQuery = {
  articles: {
    nodes: Array<
      {__typename: 'Article'} & Pick<
        StorefrontAPI.Article,
        'handle' | 'id' | 'title' | 'trackingParameters'
      >
    >;
  };
  pages: {
    nodes: Array<
      {__typename: 'Page'} & Pick<
        StorefrontAPI.Page,
        'handle' | 'id' | 'title' | 'trackingParameters'
      >
    >;
  };
  products: {
    nodes: Array<
      {__typename: 'Product'} & Pick<
        StorefrontAPI.Product,
        | 'handle'
        | 'id'
        | 'publishedAt'
        | 'title'
        | 'trackingParameters'
        | 'vendor'
      > & {
          selectedOrFirstAvailableVariant?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.ProductVariant, 'id'> & {
              image?: StorefrontAPI.Maybe<
                Pick<
                  StorefrontAPI.Image,
                  'url' | 'altText' | 'width' | 'height'
                >
              >;
              price: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
              compareAtPrice?: StorefrontAPI.Maybe<
                Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>
              >;
              selectedOptions: Array<
                Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
              >;
              product: Pick<StorefrontAPI.Product, 'handle' | 'title'>;
            }
          >;
        }
    >;
    pageInfo: Pick<
      StorefrontAPI.PageInfo,
      'hasNextPage' | 'hasPreviousPage' | 'startCursor' | 'endCursor'
    >;
  };
};

export type PredictiveArticleFragment = {__typename: 'Article'} & Pick<
  StorefrontAPI.Article,
  'id' | 'title' | 'handle' | 'trackingParameters'
> & {
    blog: Pick<StorefrontAPI.Blog, 'handle'>;
    image?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.Image, 'url' | 'altText' | 'width' | 'height'>
    >;
  };

export type PredictiveCollectionFragment = {__typename: 'Collection'} & Pick<
  StorefrontAPI.Collection,
  'id' | 'title' | 'handle' | 'trackingParameters'
> & {
    image?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.Image, 'url' | 'altText' | 'width' | 'height'>
    >;
  };

export type PredictivePageFragment = {__typename: 'Page'} & Pick<
  StorefrontAPI.Page,
  'id' | 'title' | 'handle' | 'trackingParameters'
>;

export type PredictiveProductFragment = {__typename: 'Product'} & Pick<
  StorefrontAPI.Product,
  'id' | 'title' | 'handle' | 'trackingParameters'
> & {
    selectedOrFirstAvailableVariant?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.ProductVariant, 'id'> & {
        image?: StorefrontAPI.Maybe<
          Pick<StorefrontAPI.Image, 'url' | 'altText' | 'width' | 'height'>
        >;
        price: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
      }
    >;
  };

export type PredictiveQueryFragment = {
  __typename: 'SearchQuerySuggestion';
} & Pick<
  StorefrontAPI.SearchQuerySuggestion,
  'text' | 'styledText' | 'trackingParameters'
>;

export type PredictiveSearchQueryVariables = StorefrontAPI.Exact<{
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
  limit: StorefrontAPI.Scalars['Int']['input'];
  limitScope: StorefrontAPI.PredictiveSearchLimitScope;
  term: StorefrontAPI.Scalars['String']['input'];
  types?: StorefrontAPI.InputMaybe<
    | Array<StorefrontAPI.PredictiveSearchType>
    | StorefrontAPI.PredictiveSearchType
  >;
}>;

export type PredictiveSearchQuery = {
  predictiveSearch?: StorefrontAPI.Maybe<{
    articles: Array<
      {__typename: 'Article'} & Pick<
        StorefrontAPI.Article,
        'id' | 'title' | 'handle' | 'trackingParameters'
      > & {
          blog: Pick<StorefrontAPI.Blog, 'handle'>;
          image?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.Image, 'url' | 'altText' | 'width' | 'height'>
          >;
        }
    >;
    collections: Array<
      {__typename: 'Collection'} & Pick<
        StorefrontAPI.Collection,
        'id' | 'title' | 'handle' | 'trackingParameters'
      > & {
          image?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.Image, 'url' | 'altText' | 'width' | 'height'>
          >;
        }
    >;
    pages: Array<
      {__typename: 'Page'} & Pick<
        StorefrontAPI.Page,
        'id' | 'title' | 'handle' | 'trackingParameters'
      >
    >;
    products: Array<
      {__typename: 'Product'} & Pick<
        StorefrontAPI.Product,
        'id' | 'title' | 'handle' | 'trackingParameters'
      > & {
          selectedOrFirstAvailableVariant?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.ProductVariant, 'id'> & {
              image?: StorefrontAPI.Maybe<
                Pick<
                  StorefrontAPI.Image,
                  'url' | 'altText' | 'width' | 'height'
                >
              >;
              price: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
            }
          >;
        }
    >;
    queries: Array<
      {__typename: 'SearchQuerySuggestion'} & Pick<
        StorefrontAPI.SearchQuerySuggestion,
        'text' | 'styledText' | 'trackingParameters'
      >
    >;
  }>;
};

export type BlogsQueryVariables = StorefrontAPI.Exact<{
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  endCursor?: StorefrontAPI.InputMaybe<
    StorefrontAPI.Scalars['String']['input']
  >;
  first?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['Int']['input']>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
  last?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['Int']['input']>;
  startCursor?: StorefrontAPI.InputMaybe<
    StorefrontAPI.Scalars['String']['input']
  >;
}>;

export type BlogsQuery = {
  blogs: {
    pageInfo: Pick<
      StorefrontAPI.PageInfo,
      'hasNextPage' | 'hasPreviousPage' | 'startCursor' | 'endCursor'
    >;
    nodes: Array<
      Pick<StorefrontAPI.Blog, 'title' | 'handle'> & {
        seo?: StorefrontAPI.Maybe<
          Pick<StorefrontAPI.Seo, 'title' | 'description'>
        >;
      }
    >;
  };
};

export type MoneyFragment = Pick<
  StorefrontAPI.MoneyV2,
  'currencyCode' | 'amount'
>;

export type CartLineFragment = Pick<
  StorefrontAPI.CartLine,
  'id' | 'quantity'
> & {
  attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
  cost: {
    totalAmount: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
    amountPerQuantity: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
    compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
    >;
  };
  merchandise: Pick<
    StorefrontAPI.ProductVariant,
    'id' | 'availableForSale' | 'title' | 'requiresShipping'
  > & {
    compareAtPrice?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
    >;
    price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
    image?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.Image, 'id' | 'url' | 'altText' | 'width' | 'height'>
    >;
    product: Pick<StorefrontAPI.Product, 'id' | 'title' | 'handle' | 'vendor'>;
    selectedOptions: Array<
      Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
    >;
  };
  parentRelationship?: StorefrontAPI.Maybe<{
    parent: Pick<StorefrontAPI.CartLine, 'id'>;
  }>;
};

export type CartLineComponentFragment = Pick<
  StorefrontAPI.ComponentizableCartLine,
  'id' | 'quantity'
> & {
  attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
  cost: {
    totalAmount: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
    amountPerQuantity: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
    compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
    >;
  };
  merchandise: Pick<
    StorefrontAPI.ProductVariant,
    'id' | 'availableForSale' | 'requiresShipping' | 'title'
  > & {
    compareAtPrice?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
    >;
    price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
    image?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.Image, 'id' | 'url' | 'altText' | 'width' | 'height'>
    >;
    product: Pick<StorefrontAPI.Product, 'handle' | 'title' | 'id' | 'vendor'>;
    selectedOptions: Array<
      Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
    >;
  };
  lineComponents: Array<
    Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
      attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
      cost: {
        totalAmount: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
        amountPerQuantity: Pick<
          StorefrontAPI.MoneyV2,
          'currencyCode' | 'amount'
        >;
        compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
          Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
        >;
      };
      merchandise: Pick<
        StorefrontAPI.ProductVariant,
        'id' | 'availableForSale' | 'title' | 'requiresShipping'
      > & {
        compareAtPrice?: StorefrontAPI.Maybe<
          Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
        >;
        price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
        image?: StorefrontAPI.Maybe<
          Pick<
            StorefrontAPI.Image,
            'id' | 'url' | 'altText' | 'width' | 'height'
          >
        >;
        product: Pick<
          StorefrontAPI.Product,
          'id' | 'title' | 'handle' | 'vendor'
        >;
        selectedOptions: Array<
          Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
        >;
      };
      parentRelationship?: StorefrontAPI.Maybe<{
        parent: Pick<StorefrontAPI.CartLine, 'id'>;
      }>;
    }
  >;
};

export type CartApiQueryFragment = Pick<
  StorefrontAPI.Cart,
  'id' | 'updatedAt' | 'checkoutUrl' | 'totalQuantity' | 'note'
> & {
  buyerIdentity: Pick<
    StorefrontAPI.CartBuyerIdentity,
    'countryCode' | 'email' | 'phone'
  > & {
    customer?: StorefrontAPI.Maybe<
      Pick<
        StorefrontAPI.Customer,
        'id' | 'email' | 'firstName' | 'lastName' | 'displayName'
      >
    >;
  };
  appliedGiftCards: Array<
    Pick<StorefrontAPI.AppliedGiftCard, 'id' | 'lastCharacters'> & {
      amountUsed: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
    }
  >;
  lines: {
    nodes: Array<
      | (Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
          attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
          cost: {
            totalAmount: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
            amountPerQuantity: Pick<
              StorefrontAPI.MoneyV2,
              'currencyCode' | 'amount'
            >;
            compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
              Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
            >;
          };
          merchandise: Pick<
            StorefrontAPI.ProductVariant,
            'id' | 'availableForSale' | 'title' | 'requiresShipping'
          > & {
            compareAtPrice?: StorefrontAPI.Maybe<
              Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
            >;
            price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
            image?: StorefrontAPI.Maybe<
              Pick<
                StorefrontAPI.Image,
                'id' | 'url' | 'altText' | 'width' | 'height'
              >
            >;
            product: Pick<
              StorefrontAPI.Product,
              'id' | 'title' | 'handle' | 'vendor'
            >;
            selectedOptions: Array<
              Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
            >;
          };
          parentRelationship?: StorefrontAPI.Maybe<{
            parent: Pick<StorefrontAPI.CartLine, 'id'>;
          }>;
        })
      | (Pick<StorefrontAPI.ComponentizableCartLine, 'id' | 'quantity'> & {
          attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
          cost: {
            totalAmount: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
            amountPerQuantity: Pick<
              StorefrontAPI.MoneyV2,
              'currencyCode' | 'amount'
            >;
            compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
              Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
            >;
          };
          merchandise: Pick<
            StorefrontAPI.ProductVariant,
            'id' | 'availableForSale' | 'requiresShipping' | 'title'
          > & {
            compareAtPrice?: StorefrontAPI.Maybe<
              Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
            >;
            price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
            image?: StorefrontAPI.Maybe<
              Pick<
                StorefrontAPI.Image,
                'id' | 'url' | 'altText' | 'width' | 'height'
              >
            >;
            product: Pick<
              StorefrontAPI.Product,
              'handle' | 'title' | 'id' | 'vendor'
            >;
            selectedOptions: Array<
              Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
            >;
          };
          lineComponents: Array<
            Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
              attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
              cost: {
                totalAmount: Pick<
                  StorefrontAPI.MoneyV2,
                  'currencyCode' | 'amount'
                >;
                amountPerQuantity: Pick<
                  StorefrontAPI.MoneyV2,
                  'currencyCode' | 'amount'
                >;
                compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                  Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                >;
              };
              merchandise: Pick<
                StorefrontAPI.ProductVariant,
                'id' | 'availableForSale' | 'title' | 'requiresShipping'
              > & {
                compareAtPrice?: StorefrontAPI.Maybe<
                  Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                >;
                price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
                image?: StorefrontAPI.Maybe<
                  Pick<
                    StorefrontAPI.Image,
                    'id' | 'url' | 'altText' | 'width' | 'height'
                  >
                >;
                product: Pick<
                  StorefrontAPI.Product,
                  'id' | 'title' | 'handle' | 'vendor'
                >;
                selectedOptions: Array<
                  Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                >;
              };
              parentRelationship?: StorefrontAPI.Maybe<{
                parent: Pick<StorefrontAPI.CartLine, 'id'>;
              }>;
            }
          >;
        })
    >;
  };
  cost: {
    subtotalAmount: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
    totalAmount: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
    totalDutyAmount?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
    >;
    totalTaxAmount?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
    >;
  };
  attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
  discountCodes: Array<
    Pick<StorefrontAPI.CartDiscountCode, 'code' | 'applicable'>
  >;
};

export type CartCreateMutationVariables = StorefrontAPI.Exact<{
  lines?: StorefrontAPI.InputMaybe<
    Array<StorefrontAPI.CartLineInput> | StorefrontAPI.CartLineInput
  >;
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
  buyerIdentity?: StorefrontAPI.InputMaybe<StorefrontAPI.CartBuyerIdentityInput>;
}>;

export type CartCreateMutation = {
  cartCreate?: StorefrontAPI.Maybe<{
    cart?: StorefrontAPI.Maybe<
      Pick<
        StorefrontAPI.Cart,
        'id' | 'updatedAt' | 'checkoutUrl' | 'totalQuantity' | 'note'
      > & {
        buyerIdentity: Pick<
          StorefrontAPI.CartBuyerIdentity,
          'countryCode' | 'email' | 'phone'
        > & {
          customer?: StorefrontAPI.Maybe<
            Pick<
              StorefrontAPI.Customer,
              'id' | 'email' | 'firstName' | 'lastName' | 'displayName'
            >
          >;
        };
        appliedGiftCards: Array<
          Pick<StorefrontAPI.AppliedGiftCard, 'id' | 'lastCharacters'> & {
            amountUsed: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
          }
        >;
        lines: {
          nodes: Array<
            | (Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
                attributes: Array<
                  Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                >;
                cost: {
                  totalAmount: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  amountPerQuantity: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                };
                merchandise: Pick<
                  StorefrontAPI.ProductVariant,
                  'id' | 'availableForSale' | 'title' | 'requiresShipping'
                > & {
                  compareAtPrice?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                  price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
                  image?: StorefrontAPI.Maybe<
                    Pick<
                      StorefrontAPI.Image,
                      'id' | 'url' | 'altText' | 'width' | 'height'
                    >
                  >;
                  product: Pick<
                    StorefrontAPI.Product,
                    'id' | 'title' | 'handle' | 'vendor'
                  >;
                  selectedOptions: Array<
                    Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                  >;
                };
                parentRelationship?: StorefrontAPI.Maybe<{
                  parent: Pick<StorefrontAPI.CartLine, 'id'>;
                }>;
              })
            | (Pick<
                StorefrontAPI.ComponentizableCartLine,
                'id' | 'quantity'
              > & {
                attributes: Array<
                  Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                >;
                cost: {
                  totalAmount: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  amountPerQuantity: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                };
                merchandise: Pick<
                  StorefrontAPI.ProductVariant,
                  'id' | 'availableForSale' | 'requiresShipping' | 'title'
                > & {
                  compareAtPrice?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                  price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
                  image?: StorefrontAPI.Maybe<
                    Pick<
                      StorefrontAPI.Image,
                      'id' | 'url' | 'altText' | 'width' | 'height'
                    >
                  >;
                  product: Pick<
                    StorefrontAPI.Product,
                    'handle' | 'title' | 'id' | 'vendor'
                  >;
                  selectedOptions: Array<
                    Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                  >;
                };
                lineComponents: Array<
                  Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
                    attributes: Array<
                      Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                    >;
                    cost: {
                      totalAmount: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      amountPerQuantity: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                        Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                      >;
                    };
                    merchandise: Pick<
                      StorefrontAPI.ProductVariant,
                      'id' | 'availableForSale' | 'title' | 'requiresShipping'
                    > & {
                      compareAtPrice?: StorefrontAPI.Maybe<
                        Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                      >;
                      price: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      image?: StorefrontAPI.Maybe<
                        Pick<
                          StorefrontAPI.Image,
                          'id' | 'url' | 'altText' | 'width' | 'height'
                        >
                      >;
                      product: Pick<
                        StorefrontAPI.Product,
                        'id' | 'title' | 'handle' | 'vendor'
                      >;
                      selectedOptions: Array<
                        Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                      >;
                    };
                    parentRelationship?: StorefrontAPI.Maybe<{
                      parent: Pick<StorefrontAPI.CartLine, 'id'>;
                    }>;
                  }
                >;
              })
          >;
        };
        cost: {
          subtotalAmount: Pick<
            StorefrontAPI.MoneyV2,
            'currencyCode' | 'amount'
          >;
          totalAmount: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
          totalDutyAmount?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
          >;
          totalTaxAmount?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
          >;
        };
        attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
        discountCodes: Array<
          Pick<StorefrontAPI.CartDiscountCode, 'code' | 'applicable'>
        >;
      }
    >;
    userErrors: Array<Pick<StorefrontAPI.CartUserError, 'field' | 'message'>>;
    warnings: Array<Pick<StorefrontAPI.CartWarning, 'code' | 'message'>>;
  }>;
};

export type CartLinesAddMutationVariables = StorefrontAPI.Exact<{
  cartId: StorefrontAPI.Scalars['ID']['input'];
  lines: Array<StorefrontAPI.CartLineInput> | StorefrontAPI.CartLineInput;
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
}>;

export type CartLinesAddMutation = {
  cartLinesAdd?: StorefrontAPI.Maybe<{
    cart?: StorefrontAPI.Maybe<
      Pick<
        StorefrontAPI.Cart,
        'id' | 'updatedAt' | 'checkoutUrl' | 'totalQuantity' | 'note'
      > & {
        buyerIdentity: Pick<
          StorefrontAPI.CartBuyerIdentity,
          'countryCode' | 'email' | 'phone'
        > & {
          customer?: StorefrontAPI.Maybe<
            Pick<
              StorefrontAPI.Customer,
              'id' | 'email' | 'firstName' | 'lastName' | 'displayName'
            >
          >;
        };
        appliedGiftCards: Array<
          Pick<StorefrontAPI.AppliedGiftCard, 'id' | 'lastCharacters'> & {
            amountUsed: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
          }
        >;
        lines: {
          nodes: Array<
            | (Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
                attributes: Array<
                  Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                >;
                cost: {
                  totalAmount: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  amountPerQuantity: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                };
                merchandise: Pick<
                  StorefrontAPI.ProductVariant,
                  'id' | 'availableForSale' | 'title' | 'requiresShipping'
                > & {
                  compareAtPrice?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                  price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
                  image?: StorefrontAPI.Maybe<
                    Pick<
                      StorefrontAPI.Image,
                      'id' | 'url' | 'altText' | 'width' | 'height'
                    >
                  >;
                  product: Pick<
                    StorefrontAPI.Product,
                    'id' | 'title' | 'handle' | 'vendor'
                  >;
                  selectedOptions: Array<
                    Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                  >;
                };
                parentRelationship?: StorefrontAPI.Maybe<{
                  parent: Pick<StorefrontAPI.CartLine, 'id'>;
                }>;
              })
            | (Pick<
                StorefrontAPI.ComponentizableCartLine,
                'id' | 'quantity'
              > & {
                attributes: Array<
                  Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                >;
                cost: {
                  totalAmount: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  amountPerQuantity: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                };
                merchandise: Pick<
                  StorefrontAPI.ProductVariant,
                  'id' | 'availableForSale' | 'requiresShipping' | 'title'
                > & {
                  compareAtPrice?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                  price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
                  image?: StorefrontAPI.Maybe<
                    Pick<
                      StorefrontAPI.Image,
                      'id' | 'url' | 'altText' | 'width' | 'height'
                    >
                  >;
                  product: Pick<
                    StorefrontAPI.Product,
                    'handle' | 'title' | 'id' | 'vendor'
                  >;
                  selectedOptions: Array<
                    Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                  >;
                };
                lineComponents: Array<
                  Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
                    attributes: Array<
                      Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                    >;
                    cost: {
                      totalAmount: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      amountPerQuantity: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                        Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                      >;
                    };
                    merchandise: Pick<
                      StorefrontAPI.ProductVariant,
                      'id' | 'availableForSale' | 'title' | 'requiresShipping'
                    > & {
                      compareAtPrice?: StorefrontAPI.Maybe<
                        Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                      >;
                      price: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      image?: StorefrontAPI.Maybe<
                        Pick<
                          StorefrontAPI.Image,
                          'id' | 'url' | 'altText' | 'width' | 'height'
                        >
                      >;
                      product: Pick<
                        StorefrontAPI.Product,
                        'id' | 'title' | 'handle' | 'vendor'
                      >;
                      selectedOptions: Array<
                        Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                      >;
                    };
                    parentRelationship?: StorefrontAPI.Maybe<{
                      parent: Pick<StorefrontAPI.CartLine, 'id'>;
                    }>;
                  }
                >;
              })
          >;
        };
        cost: {
          subtotalAmount: Pick<
            StorefrontAPI.MoneyV2,
            'currencyCode' | 'amount'
          >;
          totalAmount: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
          totalDutyAmount?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
          >;
          totalTaxAmount?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
          >;
        };
        attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
        discountCodes: Array<
          Pick<StorefrontAPI.CartDiscountCode, 'code' | 'applicable'>
        >;
      }
    >;
    userErrors: Array<Pick<StorefrontAPI.CartUserError, 'field' | 'message'>>;
    warnings: Array<Pick<StorefrontAPI.CartWarning, 'code' | 'message'>>;
  }>;
};

export type CartLinesUpdateMutationVariables = StorefrontAPI.Exact<{
  cartId: StorefrontAPI.Scalars['ID']['input'];
  lines:
    | Array<StorefrontAPI.CartLineUpdateInput>
    | StorefrontAPI.CartLineUpdateInput;
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
}>;

export type CartLinesUpdateMutation = {
  cartLinesUpdate?: StorefrontAPI.Maybe<{
    cart?: StorefrontAPI.Maybe<
      Pick<
        StorefrontAPI.Cart,
        'id' | 'updatedAt' | 'checkoutUrl' | 'totalQuantity' | 'note'
      > & {
        buyerIdentity: Pick<
          StorefrontAPI.CartBuyerIdentity,
          'countryCode' | 'email' | 'phone'
        > & {
          customer?: StorefrontAPI.Maybe<
            Pick<
              StorefrontAPI.Customer,
              'id' | 'email' | 'firstName' | 'lastName' | 'displayName'
            >
          >;
        };
        appliedGiftCards: Array<
          Pick<StorefrontAPI.AppliedGiftCard, 'id' | 'lastCharacters'> & {
            amountUsed: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
          }
        >;
        lines: {
          nodes: Array<
            | (Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
                attributes: Array<
                  Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                >;
                cost: {
                  totalAmount: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  amountPerQuantity: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                };
                merchandise: Pick<
                  StorefrontAPI.ProductVariant,
                  'id' | 'availableForSale' | 'title' | 'requiresShipping'
                > & {
                  compareAtPrice?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                  price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
                  image?: StorefrontAPI.Maybe<
                    Pick<
                      StorefrontAPI.Image,
                      'id' | 'url' | 'altText' | 'width' | 'height'
                    >
                  >;
                  product: Pick<
                    StorefrontAPI.Product,
                    'id' | 'title' | 'handle' | 'vendor'
                  >;
                  selectedOptions: Array<
                    Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                  >;
                };
                parentRelationship?: StorefrontAPI.Maybe<{
                  parent: Pick<StorefrontAPI.CartLine, 'id'>;
                }>;
              })
            | (Pick<
                StorefrontAPI.ComponentizableCartLine,
                'id' | 'quantity'
              > & {
                attributes: Array<
                  Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                >;
                cost: {
                  totalAmount: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  amountPerQuantity: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                };
                merchandise: Pick<
                  StorefrontAPI.ProductVariant,
                  'id' | 'availableForSale' | 'requiresShipping' | 'title'
                > & {
                  compareAtPrice?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                  price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
                  image?: StorefrontAPI.Maybe<
                    Pick<
                      StorefrontAPI.Image,
                      'id' | 'url' | 'altText' | 'width' | 'height'
                    >
                  >;
                  product: Pick<
                    StorefrontAPI.Product,
                    'handle' | 'title' | 'id' | 'vendor'
                  >;
                  selectedOptions: Array<
                    Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                  >;
                };
                lineComponents: Array<
                  Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
                    attributes: Array<
                      Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                    >;
                    cost: {
                      totalAmount: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      amountPerQuantity: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                        Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                      >;
                    };
                    merchandise: Pick<
                      StorefrontAPI.ProductVariant,
                      'id' | 'availableForSale' | 'title' | 'requiresShipping'
                    > & {
                      compareAtPrice?: StorefrontAPI.Maybe<
                        Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                      >;
                      price: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      image?: StorefrontAPI.Maybe<
                        Pick<
                          StorefrontAPI.Image,
                          'id' | 'url' | 'altText' | 'width' | 'height'
                        >
                      >;
                      product: Pick<
                        StorefrontAPI.Product,
                        'id' | 'title' | 'handle' | 'vendor'
                      >;
                      selectedOptions: Array<
                        Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                      >;
                    };
                    parentRelationship?: StorefrontAPI.Maybe<{
                      parent: Pick<StorefrontAPI.CartLine, 'id'>;
                    }>;
                  }
                >;
              })
          >;
        };
        cost: {
          subtotalAmount: Pick<
            StorefrontAPI.MoneyV2,
            'currencyCode' | 'amount'
          >;
          totalAmount: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
          totalDutyAmount?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
          >;
          totalTaxAmount?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
          >;
        };
        attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
        discountCodes: Array<
          Pick<StorefrontAPI.CartDiscountCode, 'code' | 'applicable'>
        >;
      }
    >;
    userErrors: Array<Pick<StorefrontAPI.CartUserError, 'field' | 'message'>>;
    warnings: Array<Pick<StorefrontAPI.CartWarning, 'code' | 'message'>>;
  }>;
};

export type CartLinesRemoveMutationVariables = StorefrontAPI.Exact<{
  cartId: StorefrontAPI.Scalars['ID']['input'];
  lineIds:
    | Array<StorefrontAPI.Scalars['ID']['input']>
    | StorefrontAPI.Scalars['ID']['input'];
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
}>;

export type CartLinesRemoveMutation = {
  cartLinesRemove?: StorefrontAPI.Maybe<{
    cart?: StorefrontAPI.Maybe<
      Pick<
        StorefrontAPI.Cart,
        'id' | 'updatedAt' | 'checkoutUrl' | 'totalQuantity' | 'note'
      > & {
        buyerIdentity: Pick<
          StorefrontAPI.CartBuyerIdentity,
          'countryCode' | 'email' | 'phone'
        > & {
          customer?: StorefrontAPI.Maybe<
            Pick<
              StorefrontAPI.Customer,
              'id' | 'email' | 'firstName' | 'lastName' | 'displayName'
            >
          >;
        };
        appliedGiftCards: Array<
          Pick<StorefrontAPI.AppliedGiftCard, 'id' | 'lastCharacters'> & {
            amountUsed: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
          }
        >;
        lines: {
          nodes: Array<
            | (Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
                attributes: Array<
                  Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                >;
                cost: {
                  totalAmount: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  amountPerQuantity: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                };
                merchandise: Pick<
                  StorefrontAPI.ProductVariant,
                  'id' | 'availableForSale' | 'title' | 'requiresShipping'
                > & {
                  compareAtPrice?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                  price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
                  image?: StorefrontAPI.Maybe<
                    Pick<
                      StorefrontAPI.Image,
                      'id' | 'url' | 'altText' | 'width' | 'height'
                    >
                  >;
                  product: Pick<
                    StorefrontAPI.Product,
                    'id' | 'title' | 'handle' | 'vendor'
                  >;
                  selectedOptions: Array<
                    Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                  >;
                };
                parentRelationship?: StorefrontAPI.Maybe<{
                  parent: Pick<StorefrontAPI.CartLine, 'id'>;
                }>;
              })
            | (Pick<
                StorefrontAPI.ComponentizableCartLine,
                'id' | 'quantity'
              > & {
                attributes: Array<
                  Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                >;
                cost: {
                  totalAmount: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  amountPerQuantity: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                };
                merchandise: Pick<
                  StorefrontAPI.ProductVariant,
                  'id' | 'availableForSale' | 'requiresShipping' | 'title'
                > & {
                  compareAtPrice?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                  price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
                  image?: StorefrontAPI.Maybe<
                    Pick<
                      StorefrontAPI.Image,
                      'id' | 'url' | 'altText' | 'width' | 'height'
                    >
                  >;
                  product: Pick<
                    StorefrontAPI.Product,
                    'handle' | 'title' | 'id' | 'vendor'
                  >;
                  selectedOptions: Array<
                    Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                  >;
                };
                lineComponents: Array<
                  Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
                    attributes: Array<
                      Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                    >;
                    cost: {
                      totalAmount: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      amountPerQuantity: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                        Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                      >;
                    };
                    merchandise: Pick<
                      StorefrontAPI.ProductVariant,
                      'id' | 'availableForSale' | 'title' | 'requiresShipping'
                    > & {
                      compareAtPrice?: StorefrontAPI.Maybe<
                        Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                      >;
                      price: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      image?: StorefrontAPI.Maybe<
                        Pick<
                          StorefrontAPI.Image,
                          'id' | 'url' | 'altText' | 'width' | 'height'
                        >
                      >;
                      product: Pick<
                        StorefrontAPI.Product,
                        'id' | 'title' | 'handle' | 'vendor'
                      >;
                      selectedOptions: Array<
                        Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                      >;
                    };
                    parentRelationship?: StorefrontAPI.Maybe<{
                      parent: Pick<StorefrontAPI.CartLine, 'id'>;
                    }>;
                  }
                >;
              })
          >;
        };
        cost: {
          subtotalAmount: Pick<
            StorefrontAPI.MoneyV2,
            'currencyCode' | 'amount'
          >;
          totalAmount: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
          totalDutyAmount?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
          >;
          totalTaxAmount?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
          >;
        };
        attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
        discountCodes: Array<
          Pick<StorefrontAPI.CartDiscountCode, 'code' | 'applicable'>
        >;
      }
    >;
    userErrors: Array<Pick<StorefrontAPI.CartUserError, 'field' | 'message'>>;
    warnings: Array<Pick<StorefrontAPI.CartWarning, 'code' | 'message'>>;
  }>;
};

export type CartBuyerIdentityUpdateMutationVariables = StorefrontAPI.Exact<{
  cartId: StorefrontAPI.Scalars['ID']['input'];
  buyerIdentity: StorefrontAPI.CartBuyerIdentityInput;
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
}>;

export type CartBuyerIdentityUpdateMutation = {
  cartBuyerIdentityUpdate?: StorefrontAPI.Maybe<{
    cart?: StorefrontAPI.Maybe<
      Pick<
        StorefrontAPI.Cart,
        'id' | 'updatedAt' | 'checkoutUrl' | 'totalQuantity' | 'note'
      > & {
        buyerIdentity: Pick<
          StorefrontAPI.CartBuyerIdentity,
          'countryCode' | 'email' | 'phone'
        > & {
          customer?: StorefrontAPI.Maybe<
            Pick<
              StorefrontAPI.Customer,
              'id' | 'email' | 'firstName' | 'lastName' | 'displayName'
            >
          >;
        };
        appliedGiftCards: Array<
          Pick<StorefrontAPI.AppliedGiftCard, 'id' | 'lastCharacters'> & {
            amountUsed: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
          }
        >;
        lines: {
          nodes: Array<
            | (Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
                attributes: Array<
                  Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                >;
                cost: {
                  totalAmount: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  amountPerQuantity: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                };
                merchandise: Pick<
                  StorefrontAPI.ProductVariant,
                  'id' | 'availableForSale' | 'title' | 'requiresShipping'
                > & {
                  compareAtPrice?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                  price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
                  image?: StorefrontAPI.Maybe<
                    Pick<
                      StorefrontAPI.Image,
                      'id' | 'url' | 'altText' | 'width' | 'height'
                    >
                  >;
                  product: Pick<
                    StorefrontAPI.Product,
                    'id' | 'title' | 'handle' | 'vendor'
                  >;
                  selectedOptions: Array<
                    Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                  >;
                };
                parentRelationship?: StorefrontAPI.Maybe<{
                  parent: Pick<StorefrontAPI.CartLine, 'id'>;
                }>;
              })
            | (Pick<
                StorefrontAPI.ComponentizableCartLine,
                'id' | 'quantity'
              > & {
                attributes: Array<
                  Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                >;
                cost: {
                  totalAmount: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  amountPerQuantity: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                };
                merchandise: Pick<
                  StorefrontAPI.ProductVariant,
                  'id' | 'availableForSale' | 'requiresShipping' | 'title'
                > & {
                  compareAtPrice?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                  price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
                  image?: StorefrontAPI.Maybe<
                    Pick<
                      StorefrontAPI.Image,
                      'id' | 'url' | 'altText' | 'width' | 'height'
                    >
                  >;
                  product: Pick<
                    StorefrontAPI.Product,
                    'handle' | 'title' | 'id' | 'vendor'
                  >;
                  selectedOptions: Array<
                    Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                  >;
                };
                lineComponents: Array<
                  Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
                    attributes: Array<
                      Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                    >;
                    cost: {
                      totalAmount: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      amountPerQuantity: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                        Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                      >;
                    };
                    merchandise: Pick<
                      StorefrontAPI.ProductVariant,
                      'id' | 'availableForSale' | 'title' | 'requiresShipping'
                    > & {
                      compareAtPrice?: StorefrontAPI.Maybe<
                        Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                      >;
                      price: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      image?: StorefrontAPI.Maybe<
                        Pick<
                          StorefrontAPI.Image,
                          'id' | 'url' | 'altText' | 'width' | 'height'
                        >
                      >;
                      product: Pick<
                        StorefrontAPI.Product,
                        'id' | 'title' | 'handle' | 'vendor'
                      >;
                      selectedOptions: Array<
                        Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                      >;
                    };
                    parentRelationship?: StorefrontAPI.Maybe<{
                      parent: Pick<StorefrontAPI.CartLine, 'id'>;
                    }>;
                  }
                >;
              })
          >;
        };
        cost: {
          subtotalAmount: Pick<
            StorefrontAPI.MoneyV2,
            'currencyCode' | 'amount'
          >;
          totalAmount: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
          totalDutyAmount?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
          >;
          totalTaxAmount?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
          >;
        };
        attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
        discountCodes: Array<
          Pick<StorefrontAPI.CartDiscountCode, 'code' | 'applicable'>
        >;
      }
    >;
    userErrors: Array<Pick<StorefrontAPI.CartUserError, 'field' | 'message'>>;
    warnings: Array<Pick<StorefrontAPI.CartWarning, 'code' | 'message'>>;
  }>;
};

export type CartDiscountCodesUpdateMutationVariables = StorefrontAPI.Exact<{
  cartId: StorefrontAPI.Scalars['ID']['input'];
  discountCodes:
    | Array<StorefrontAPI.Scalars['String']['input']>
    | StorefrontAPI.Scalars['String']['input'];
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
}>;

export type CartDiscountCodesUpdateMutation = {
  cartDiscountCodesUpdate?: StorefrontAPI.Maybe<{
    cart?: StorefrontAPI.Maybe<
      Pick<
        StorefrontAPI.Cart,
        'id' | 'updatedAt' | 'checkoutUrl' | 'totalQuantity' | 'note'
      > & {
        buyerIdentity: Pick<
          StorefrontAPI.CartBuyerIdentity,
          'countryCode' | 'email' | 'phone'
        > & {
          customer?: StorefrontAPI.Maybe<
            Pick<
              StorefrontAPI.Customer,
              'id' | 'email' | 'firstName' | 'lastName' | 'displayName'
            >
          >;
        };
        appliedGiftCards: Array<
          Pick<StorefrontAPI.AppliedGiftCard, 'id' | 'lastCharacters'> & {
            amountUsed: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
          }
        >;
        lines: {
          nodes: Array<
            | (Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
                attributes: Array<
                  Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                >;
                cost: {
                  totalAmount: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  amountPerQuantity: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                };
                merchandise: Pick<
                  StorefrontAPI.ProductVariant,
                  'id' | 'availableForSale' | 'title' | 'requiresShipping'
                > & {
                  compareAtPrice?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                  price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
                  image?: StorefrontAPI.Maybe<
                    Pick<
                      StorefrontAPI.Image,
                      'id' | 'url' | 'altText' | 'width' | 'height'
                    >
                  >;
                  product: Pick<
                    StorefrontAPI.Product,
                    'id' | 'title' | 'handle' | 'vendor'
                  >;
                  selectedOptions: Array<
                    Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                  >;
                };
                parentRelationship?: StorefrontAPI.Maybe<{
                  parent: Pick<StorefrontAPI.CartLine, 'id'>;
                }>;
              })
            | (Pick<
                StorefrontAPI.ComponentizableCartLine,
                'id' | 'quantity'
              > & {
                attributes: Array<
                  Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                >;
                cost: {
                  totalAmount: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  amountPerQuantity: Pick<
                    StorefrontAPI.MoneyV2,
                    'currencyCode' | 'amount'
                  >;
                  compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                };
                merchandise: Pick<
                  StorefrontAPI.ProductVariant,
                  'id' | 'availableForSale' | 'requiresShipping' | 'title'
                > & {
                  compareAtPrice?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                  >;
                  price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
                  image?: StorefrontAPI.Maybe<
                    Pick<
                      StorefrontAPI.Image,
                      'id' | 'url' | 'altText' | 'width' | 'height'
                    >
                  >;
                  product: Pick<
                    StorefrontAPI.Product,
                    'handle' | 'title' | 'id' | 'vendor'
                  >;
                  selectedOptions: Array<
                    Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                  >;
                };
                lineComponents: Array<
                  Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
                    attributes: Array<
                      Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                    >;
                    cost: {
                      totalAmount: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      amountPerQuantity: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                        Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                      >;
                    };
                    merchandise: Pick<
                      StorefrontAPI.ProductVariant,
                      'id' | 'availableForSale' | 'title' | 'requiresShipping'
                    > & {
                      compareAtPrice?: StorefrontAPI.Maybe<
                        Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                      >;
                      price: Pick<
                        StorefrontAPI.MoneyV2,
                        'currencyCode' | 'amount'
                      >;
                      image?: StorefrontAPI.Maybe<
                        Pick<
                          StorefrontAPI.Image,
                          'id' | 'url' | 'altText' | 'width' | 'height'
                        >
                      >;
                      product: Pick<
                        StorefrontAPI.Product,
                        'id' | 'title' | 'handle' | 'vendor'
                      >;
                      selectedOptions: Array<
                        Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                      >;
                    };
                    parentRelationship?: StorefrontAPI.Maybe<{
                      parent: Pick<StorefrontAPI.CartLine, 'id'>;
                    }>;
                  }
                >;
              })
          >;
        };
        cost: {
          subtotalAmount: Pick<
            StorefrontAPI.MoneyV2,
            'currencyCode' | 'amount'
          >;
          totalAmount: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
          totalDutyAmount?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
          >;
          totalTaxAmount?: StorefrontAPI.Maybe<
            Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
          >;
        };
        attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
        discountCodes: Array<
          Pick<StorefrontAPI.CartDiscountCode, 'code' | 'applicable'>
        >;
      }
    >;
    userErrors: Array<Pick<StorefrontAPI.CartUserError, 'field' | 'message'>>;
    warnings: Array<Pick<StorefrontAPI.CartWarning, 'code' | 'message'>>;
  }>;
};

export type GetCartQueryVariables = StorefrontAPI.Exact<{
  cartId: StorefrontAPI.Scalars['ID']['input'];
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
}>;

export type GetCartQuery = {
  cart?: StorefrontAPI.Maybe<
    Pick<
      StorefrontAPI.Cart,
      'id' | 'updatedAt' | 'checkoutUrl' | 'totalQuantity' | 'note'
    > & {
      buyerIdentity: Pick<
        StorefrontAPI.CartBuyerIdentity,
        'countryCode' | 'email' | 'phone'
      > & {
        customer?: StorefrontAPI.Maybe<
          Pick<
            StorefrontAPI.Customer,
            'id' | 'email' | 'firstName' | 'lastName' | 'displayName'
          >
        >;
      };
      appliedGiftCards: Array<
        Pick<StorefrontAPI.AppliedGiftCard, 'id' | 'lastCharacters'> & {
          amountUsed: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
        }
      >;
      lines: {
        nodes: Array<
          | (Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
              attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
              cost: {
                totalAmount: Pick<
                  StorefrontAPI.MoneyV2,
                  'currencyCode' | 'amount'
                >;
                amountPerQuantity: Pick<
                  StorefrontAPI.MoneyV2,
                  'currencyCode' | 'amount'
                >;
                compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                  Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                >;
              };
              merchandise: Pick<
                StorefrontAPI.ProductVariant,
                'id' | 'availableForSale' | 'title' | 'requiresShipping'
              > & {
                compareAtPrice?: StorefrontAPI.Maybe<
                  Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                >;
                price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
                image?: StorefrontAPI.Maybe<
                  Pick<
                    StorefrontAPI.Image,
                    'id' | 'url' | 'altText' | 'width' | 'height'
                  >
                >;
                product: Pick<
                  StorefrontAPI.Product,
                  'id' | 'title' | 'handle' | 'vendor'
                >;
                selectedOptions: Array<
                  Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                >;
              };
              parentRelationship?: StorefrontAPI.Maybe<{
                parent: Pick<StorefrontAPI.CartLine, 'id'>;
              }>;
            })
          | (Pick<StorefrontAPI.ComponentizableCartLine, 'id' | 'quantity'> & {
              attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
              cost: {
                totalAmount: Pick<
                  StorefrontAPI.MoneyV2,
                  'currencyCode' | 'amount'
                >;
                amountPerQuantity: Pick<
                  StorefrontAPI.MoneyV2,
                  'currencyCode' | 'amount'
                >;
                compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                  Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                >;
              };
              merchandise: Pick<
                StorefrontAPI.ProductVariant,
                'id' | 'availableForSale' | 'requiresShipping' | 'title'
              > & {
                compareAtPrice?: StorefrontAPI.Maybe<
                  Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                >;
                price: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
                image?: StorefrontAPI.Maybe<
                  Pick<
                    StorefrontAPI.Image,
                    'id' | 'url' | 'altText' | 'width' | 'height'
                  >
                >;
                product: Pick<
                  StorefrontAPI.Product,
                  'handle' | 'title' | 'id' | 'vendor'
                >;
                selectedOptions: Array<
                  Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                >;
              };
              lineComponents: Array<
                Pick<StorefrontAPI.CartLine, 'id' | 'quantity'> & {
                  attributes: Array<
                    Pick<StorefrontAPI.Attribute, 'key' | 'value'>
                  >;
                  cost: {
                    totalAmount: Pick<
                      StorefrontAPI.MoneyV2,
                      'currencyCode' | 'amount'
                    >;
                    amountPerQuantity: Pick<
                      StorefrontAPI.MoneyV2,
                      'currencyCode' | 'amount'
                    >;
                    compareAtAmountPerQuantity?: StorefrontAPI.Maybe<
                      Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                    >;
                  };
                  merchandise: Pick<
                    StorefrontAPI.ProductVariant,
                    'id' | 'availableForSale' | 'title' | 'requiresShipping'
                  > & {
                    compareAtPrice?: StorefrontAPI.Maybe<
                      Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
                    >;
                    price: Pick<
                      StorefrontAPI.MoneyV2,
                      'currencyCode' | 'amount'
                    >;
                    image?: StorefrontAPI.Maybe<
                      Pick<
                        StorefrontAPI.Image,
                        'id' | 'url' | 'altText' | 'width' | 'height'
                      >
                    >;
                    product: Pick<
                      StorefrontAPI.Product,
                      'id' | 'title' | 'handle' | 'vendor'
                    >;
                    selectedOptions: Array<
                      Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                    >;
                  };
                  parentRelationship?: StorefrontAPI.Maybe<{
                    parent: Pick<StorefrontAPI.CartLine, 'id'>;
                  }>;
                }
              >;
            })
        >;
      };
      cost: {
        subtotalAmount: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
        totalAmount: Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>;
        totalDutyAmount?: StorefrontAPI.Maybe<
          Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
        >;
        totalTaxAmount?: StorefrontAPI.Maybe<
          Pick<StorefrontAPI.MoneyV2, 'currencyCode' | 'amount'>
        >;
      };
      attributes: Array<Pick<StorefrontAPI.Attribute, 'key' | 'value'>>;
      discountCodes: Array<
        Pick<StorefrontAPI.CartDiscountCode, 'code' | 'applicable'>
      >;
    }
  >;
};

export type GetVariantQueryVariables = StorefrontAPI.Exact<{
  variantId: StorefrontAPI.Scalars['ID']['input'];
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
}>;

export type GetVariantQuery = {
  node?: StorefrontAPI.Maybe<
    Pick<
      StorefrontAPI.ProductVariant,
      | 'id'
      | 'availableForSale'
      | 'quantityAvailable'
      | 'currentlyNotInStock'
      | 'requiresShipping'
    >
  >;
};

export type CheckoutValidationQueryVariables = StorefrontAPI.Exact<{
  ids:
    | Array<StorefrontAPI.Scalars['ID']['input']>
    | StorefrontAPI.Scalars['ID']['input'];
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
}>;

export type CheckoutValidationQuery = {
  nodes: Array<
    StorefrontAPI.Maybe<
      Pick<
        StorefrontAPI.ProductVariant,
        'id' | 'availableForSale' | 'quantityAvailable' | 'currentlyNotInStock'
      >
    >
  >;
};

export type GiftBuilderProductsQueryVariables = StorefrontAPI.Exact<{
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
  first: StorefrontAPI.Scalars['Int']['input'];
  after?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['String']['input']>;
  query?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['String']['input']>;
}>;

export type GiftBuilderProductsQuery = {
  products: {
    pageInfo: Pick<StorefrontAPI.PageInfo, 'hasNextPage' | 'endCursor'>;
    nodes: Array<
      Pick<
        StorefrontAPI.Product,
        | 'id'
        | 'handle'
        | 'title'
        | 'vendor'
        | 'productType'
        | 'tags'
        | 'availableForSale'
      > & {
        featuredImage?: StorefrontAPI.Maybe<
          Pick<
            StorefrontAPI.Image,
            'id' | 'url' | 'altText' | 'width' | 'height'
          >
        >;
        priceRange: {
          minVariantPrice: Pick<
            StorefrontAPI.MoneyV2,
            'amount' | 'currencyCode'
          >;
        };
        variants: {
          nodes: Array<
            Pick<
              StorefrontAPI.ProductVariant,
              'id' | 'title' | 'availableForSale' | 'quantityAvailable'
            > & {
              price: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
              selectedOptions: Array<
                Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
              >;
            }
          >;
        };
      }
    >;
  };
};

export type GiftPackagingQueryVariables = StorefrontAPI.Exact<{
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
}>;

export type GiftPackagingQuery = {
  metaobjects: {
    nodes: Array<
      Pick<StorefrontAPI.Metaobject, 'id' | 'handle'> & {
        fields: Array<
          Pick<StorefrontAPI.MetaobjectField, 'key' | 'value'> & {
            reference?: StorefrontAPI.Maybe<
              Pick<
                StorefrontAPI.ProductVariant,
                | 'id'
                | 'title'
                | 'availableForSale'
                | 'quantityAvailable'
                | 'currentlyNotInStock'
                | 'requiresShipping'
              > & {
                image?: StorefrontAPI.Maybe<
                  Pick<
                    StorefrontAPI.Image,
                    'id' | 'url' | 'altText' | 'width' | 'height'
                  >
                >;
                price: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
                compareAtPrice?: StorefrontAPI.Maybe<
                  Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>
                >;
                product: Pick<
                  StorefrontAPI.Product,
                  'id' | 'title' | 'handle' | 'availableForSale'
                >;
              }
            >;
          }
        >;
      }
    >;
  };
};

export type GiftReviewQueryVariables = StorefrontAPI.Exact<{
  variantIds:
    | Array<StorefrontAPI.Scalars['ID']['input']>
    | StorefrontAPI.Scalars['ID']['input'];
  packagingVariantId: StorefrontAPI.Scalars['ID']['input'];
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
}>;

export type GiftReviewQuery = {
  nodes: Array<
    StorefrontAPI.Maybe<
      Pick<
        StorefrontAPI.ProductVariant,
        'id' | 'title' | 'availableForSale' | 'quantityAvailable'
      > & {
        price: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
        image?: StorefrontAPI.Maybe<
          Pick<StorefrontAPI.Image, 'url' | 'altText'>
        >;
        product: Pick<
          StorefrontAPI.Product,
          'id' | 'handle' | 'title' | 'productType'
        >;
      }
    >
  >;
  packaging?: StorefrontAPI.Maybe<
    Pick<
      StorefrontAPI.ProductVariant,
      | 'id'
      | 'title'
      | 'availableForSale'
      | 'quantityAvailable'
      | 'currentlyNotInStock'
    > & {
      image?: StorefrontAPI.Maybe<Pick<StorefrontAPI.Image, 'url' | 'altText'>>;
      price: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
      compareAtPrice?: StorefrontAPI.Maybe<
        Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>
      >;
      product: Pick<
        StorefrontAPI.Product,
        'id' | 'title' | 'handle' | 'availableForSale'
      >;
    }
  >;
};

export type GiftBoxesQueryVariables = StorefrontAPI.Exact<{
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
}>;

export type GiftBoxesQuery = {
  metaobjects: {
    nodes: Array<
      Pick<StorefrontAPI.Metaobject, 'id' | 'handle'> & {
        fields: Array<
          Pick<StorefrontAPI.MetaobjectField, 'key' | 'value' | 'type'> & {
            reference?: StorefrontAPI.Maybe<
              | (Pick<StorefrontAPI.MediaImage, 'id'> & {
                  image?: StorefrontAPI.Maybe<
                    Pick<
                      StorefrontAPI.Image,
                      'id' | 'url' | 'altText' | 'width' | 'height'
                    >
                  >;
                })
              | (Pick<
                  StorefrontAPI.ProductVariant,
                  | 'id'
                  | 'title'
                  | 'availableForSale'
                  | 'quantityAvailable'
                  | 'currentlyNotInStock'
                  | 'requiresShipping'
                > & {
                  image?: StorefrontAPI.Maybe<
                    Pick<
                      StorefrontAPI.Image,
                      'id' | 'url' | 'altText' | 'width' | 'height'
                    >
                  >;
                  price: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
                  compareAtPrice?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>
                  >;
                  selectedOptions: Array<
                    Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                  >;
                  product: Pick<
                    StorefrontAPI.Product,
                    'id' | 'handle' | 'title' | 'vendor' | 'availableForSale'
                  >;
                })
            >;
            references?: StorefrontAPI.Maybe<{
              nodes: Array<
                Pick<
                  StorefrontAPI.ProductVariant,
                  | 'id'
                  | 'title'
                  | 'availableForSale'
                  | 'quantityAvailable'
                  | 'currentlyNotInStock'
                  | 'requiresShipping'
                > & {
                  image?: StorefrontAPI.Maybe<
                    Pick<
                      StorefrontAPI.Image,
                      'id' | 'url' | 'altText' | 'width' | 'height'
                    >
                  >;
                  price: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
                  compareAtPrice?: StorefrontAPI.Maybe<
                    Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>
                  >;
                  selectedOptions: Array<
                    Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                  >;
                  product: Pick<
                    StorefrontAPI.Product,
                    'id' | 'handle' | 'title' | 'vendor' | 'availableForSale'
                  >;
                }
              >;
            }>;
          }
        >;
      }
    >;
  };
};

export type GiftBoxByIdQueryVariables = StorefrontAPI.Exact<{
  id: StorefrontAPI.Scalars['ID']['input'];
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
}>;

export type GiftBoxByIdQuery = {
  metaobject?: StorefrontAPI.Maybe<
    Pick<StorefrontAPI.Metaobject, 'id' | 'handle'> & {
      fields: Array<
        Pick<StorefrontAPI.MetaobjectField, 'key' | 'value' | 'type'> & {
          reference?: StorefrontAPI.Maybe<
            | (Pick<StorefrontAPI.MediaImage, 'id'> & {
                image?: StorefrontAPI.Maybe<
                  Pick<
                    StorefrontAPI.Image,
                    'id' | 'url' | 'altText' | 'width' | 'height'
                  >
                >;
              })
            | (Pick<
                StorefrontAPI.ProductVariant,
                | 'id'
                | 'title'
                | 'availableForSale'
                | 'quantityAvailable'
                | 'currentlyNotInStock'
                | 'requiresShipping'
              > & {
                image?: StorefrontAPI.Maybe<
                  Pick<
                    StorefrontAPI.Image,
                    'id' | 'url' | 'altText' | 'width' | 'height'
                  >
                >;
                price: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
                compareAtPrice?: StorefrontAPI.Maybe<
                  Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>
                >;
                selectedOptions: Array<
                  Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                >;
                product: Pick<
                  StorefrontAPI.Product,
                  'id' | 'handle' | 'title' | 'vendor' | 'availableForSale'
                >;
              })
          >;
          references?: StorefrontAPI.Maybe<{
            nodes: Array<
              Pick<
                StorefrontAPI.ProductVariant,
                | 'id'
                | 'title'
                | 'availableForSale'
                | 'quantityAvailable'
                | 'currentlyNotInStock'
                | 'requiresShipping'
              > & {
                image?: StorefrontAPI.Maybe<
                  Pick<
                    StorefrontAPI.Image,
                    'id' | 'url' | 'altText' | 'width' | 'height'
                  >
                >;
                price: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
                compareAtPrice?: StorefrontAPI.Maybe<
                  Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>
                >;
                selectedOptions: Array<
                  Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
                >;
                product: Pick<
                  StorefrontAPI.Product,
                  'id' | 'handle' | 'title' | 'vendor' | 'availableForSale'
                >;
              }
            >;
          }>;
        }
      >;
    }
  >;
};

export type ProductDetailMediaFragment = Pick<
  StorefrontAPI.MediaImage,
  'id'
> & {
  image?: StorefrontAPI.Maybe<
    Pick<StorefrontAPI.Image, 'id' | 'url' | 'altText' | 'width' | 'height'>
  >;
};

export type ProductDetailVariantFragment = Pick<
  StorefrontAPI.ProductVariant,
  'id' | 'title' | 'sku' | 'availableForSale' | 'quantityAvailable'
> & {
  price: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
  compareAtPrice?: StorefrontAPI.Maybe<
    Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>
  >;
  selectedOptions: Array<Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>>;
  image?: StorefrontAPI.Maybe<
    Pick<StorefrontAPI.Image, 'id' | 'url' | 'altText' | 'width' | 'height'>
  >;
};

export type ProductDetailQueryVariables = StorefrontAPI.Exact<{
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
  handle: StorefrontAPI.Scalars['String']['input'];
}>;

export type ProductDetailQuery = {
  product?: StorefrontAPI.Maybe<
    Pick<
      StorefrontAPI.Product,
      | 'id'
      | 'handle'
      | 'title'
      | 'vendor'
      | 'productType'
      | 'tags'
      | 'description'
      | 'descriptionHtml'
      | 'availableForSale'
    > & {
      seo: Pick<StorefrontAPI.Seo, 'title' | 'description'>;
      media: {
        nodes: Array<
          Pick<StorefrontAPI.MediaImage, 'id'> & {
            image?: StorefrontAPI.Maybe<
              Pick<
                StorefrontAPI.Image,
                'id' | 'url' | 'altText' | 'width' | 'height'
              >
            >;
          }
        >;
      };
      options: Array<
        Pick<StorefrontAPI.ProductOption, 'name'> & {
          optionValues: Array<Pick<StorefrontAPI.ProductOptionValue, 'name'>>;
        }
      >;
      variants: {
        nodes: Array<
          Pick<
            StorefrontAPI.ProductVariant,
            'id' | 'title' | 'sku' | 'availableForSale' | 'quantityAvailable'
          > & {
            price: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
            compareAtPrice?: StorefrontAPI.Maybe<
              Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>
            >;
            selectedOptions: Array<
              Pick<StorefrontAPI.SelectedOption, 'name' | 'value'>
            >;
            image?: StorefrontAPI.Maybe<
              Pick<
                StorefrontAPI.Image,
                'id' | 'url' | 'altText' | 'width' | 'height'
              >
            >;
          }
        >;
      };
      collections: {
        nodes: Array<Pick<StorefrontAPI.Collection, 'id' | 'title' | 'handle'>>;
      };
      origin?: StorefrontAPI.Maybe<Pick<StorefrontAPI.Metafield, 'value'>>;
      craftTime?: StorefrontAPI.Maybe<Pick<StorefrontAPI.Metafield, 'value'>>;
      materials?: StorefrontAPI.Maybe<Pick<StorefrontAPI.Metafield, 'value'>>;
      careInstructions?: StorefrontAPI.Maybe<
        Pick<StorefrontAPI.Metafield, 'value'>
      >;
      story?: StorefrontAPI.Maybe<Pick<StorefrontAPI.Metafield, 'value'>>;
      occasion?: StorefrontAPI.Maybe<Pick<StorefrontAPI.Metafield, 'value'>>;
      dimensions?: StorefrontAPI.Maybe<Pick<StorefrontAPI.Metafield, 'value'>>;
      weight?: StorefrontAPI.Maybe<Pick<StorefrontAPI.Metafield, 'value'>>;
    }
  >;
};

export type RelatedProductsQueryVariables = StorefrontAPI.Exact<{
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
  collectionHandle: StorefrontAPI.Scalars['String']['input'];
  first: StorefrontAPI.Scalars['Int']['input'];
}>;

export type RelatedProductsQuery = {
  collection?: StorefrontAPI.Maybe<{
    products: {
      nodes: Array<
        Pick<
          StorefrontAPI.Product,
          'id' | 'title' | 'handle' | 'availableForSale'
        > & {
          featuredImage?: StorefrontAPI.Maybe<
            Pick<
              StorefrontAPI.Image,
              'id' | 'url' | 'altText' | 'width' | 'height'
            >
          >;
          priceRange: {
            minVariantPrice: Pick<
              StorefrontAPI.MoneyV2,
              'amount' | 'currencyCode'
            >;
          };
          compareAtPriceRange: {
            minVariantPrice: Pick<
              StorefrontAPI.MoneyV2,
              'amount' | 'currencyCode'
            >;
          };
        }
      >;
    };
  }>;
};

export type CollectionProductsQueryVariables = StorefrontAPI.Exact<{
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
  handle: StorefrontAPI.Scalars['String']['input'];
  filters?: StorefrontAPI.InputMaybe<
    Array<StorefrontAPI.ProductFilter> | StorefrontAPI.ProductFilter
  >;
  sortKey?: StorefrontAPI.InputMaybe<StorefrontAPI.ProductCollectionSortKeys>;
  reverse?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['Boolean']['input']>;
  first?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['Int']['input']>;
  last?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['Int']['input']>;
  after?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['String']['input']>;
  before?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['String']['input']>;
}>;

export type CollectionProductsQuery = {
  collection?: StorefrontAPI.Maybe<
    Pick<
      StorefrontAPI.Collection,
      'id' | 'title' | 'handle' | 'description'
    > & {
      image?: StorefrontAPI.Maybe<
        Pick<StorefrontAPI.Image, 'url' | 'altText' | 'width' | 'height'>
      >;
      seo: Pick<StorefrontAPI.Seo, 'title' | 'description'>;
      philosophy?: StorefrontAPI.Maybe<Pick<StorefrontAPI.Metafield, 'value'>>;
      subtitle?: StorefrontAPI.Maybe<Pick<StorefrontAPI.Metafield, 'value'>>;
      products: {
        nodes: Array<
          Pick<
            StorefrontAPI.Product,
            'id' | 'title' | 'handle' | 'availableForSale'
          > & {
            featuredImage?: StorefrontAPI.Maybe<
              Pick<
                StorefrontAPI.Image,
                'id' | 'url' | 'altText' | 'width' | 'height'
              >
            >;
            priceRange: {
              minVariantPrice: Pick<
                StorefrontAPI.MoneyV2,
                'amount' | 'currencyCode'
              >;
            };
            compareAtPriceRange: {
              minVariantPrice: Pick<
                StorefrontAPI.MoneyV2,
                'amount' | 'currencyCode'
              >;
            };
          }
        >;
        pageInfo: Pick<
          StorefrontAPI.PageInfo,
          'hasNextPage' | 'hasPreviousPage' | 'startCursor' | 'endCursor'
        >;
        filters: Array<
          Pick<StorefrontAPI.Filter, 'id' | 'label' | 'type'> & {
            values: Array<
              Pick<
                StorefrontAPI.FilterValue,
                'id' | 'label' | 'count' | 'input'
              >
            >;
          }
        >;
      };
    }
  >;
};

export type AllProductsQueryVariables = StorefrontAPI.Exact<{
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
  query?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['String']['input']>;
  sortKey?: StorefrontAPI.InputMaybe<StorefrontAPI.ProductSortKeys>;
  reverse?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['Boolean']['input']>;
  first?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['Int']['input']>;
  last?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['Int']['input']>;
  after?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['String']['input']>;
  before?: StorefrontAPI.InputMaybe<StorefrontAPI.Scalars['String']['input']>;
}>;

export type AllProductsQuery = {
  products: {
    nodes: Array<
      Pick<
        StorefrontAPI.Product,
        'id' | 'title' | 'handle' | 'availableForSale'
      > & {
        featuredImage?: StorefrontAPI.Maybe<
          Pick<
            StorefrontAPI.Image,
            'id' | 'url' | 'altText' | 'width' | 'height'
          >
        >;
        priceRange: {
          minVariantPrice: Pick<
            StorefrontAPI.MoneyV2,
            'amount' | 'currencyCode'
          >;
        };
        compareAtPriceRange: {
          minVariantPrice: Pick<
            StorefrontAPI.MoneyV2,
            'amount' | 'currencyCode'
          >;
        };
      }
    >;
    pageInfo: Pick<
      StorefrontAPI.PageInfo,
      'hasNextPage' | 'hasPreviousPage' | 'startCursor' | 'endCursor'
    >;
  };
};

export type ProductCardFragment = Pick<
  StorefrontAPI.Product,
  'id' | 'title' | 'handle' | 'availableForSale'
> & {
  featuredImage?: StorefrontAPI.Maybe<
    Pick<StorefrontAPI.Image, 'id' | 'url' | 'altText' | 'width' | 'height'>
  >;
  priceRange: {
    minVariantPrice: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
  };
  compareAtPriceRange: {
    minVariantPrice: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
  };
};

export type HomepageBestsellersQueryVariables = StorefrontAPI.Exact<{
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
  first: StorefrontAPI.Scalars['Int']['input'];
  query: StorefrontAPI.Scalars['String']['input'];
}>;

export type HomepageBestsellersQuery = {
  products: {
    nodes: Array<
      Pick<
        StorefrontAPI.Product,
        'id' | 'title' | 'handle' | 'availableForSale'
      > & {
        featuredImage?: StorefrontAPI.Maybe<
          Pick<
            StorefrontAPI.Image,
            'id' | 'url' | 'altText' | 'width' | 'height'
          >
        >;
        priceRange: {
          minVariantPrice: Pick<
            StorefrontAPI.MoneyV2,
            'amount' | 'currencyCode'
          >;
        };
        compareAtPriceRange: {
          minVariantPrice: Pick<
            StorefrontAPI.MoneyV2,
            'amount' | 'currencyCode'
          >;
        };
      }
    >;
  };
};

export type HomepageBestsellersFallbackQueryVariables = StorefrontAPI.Exact<{
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
  first: StorefrontAPI.Scalars['Int']['input'];
}>;

export type HomepageBestsellersFallbackQuery = {
  products: {
    nodes: Array<
      Pick<
        StorefrontAPI.Product,
        'id' | 'title' | 'handle' | 'availableForSale'
      > & {
        featuredImage?: StorefrontAPI.Maybe<
          Pick<
            StorefrontAPI.Image,
            'id' | 'url' | 'altText' | 'width' | 'height'
          >
        >;
        priceRange: {
          minVariantPrice: Pick<
            StorefrontAPI.MoneyV2,
            'amount' | 'currencyCode'
          >;
        };
        compareAtPriceRange: {
          minVariantPrice: Pick<
            StorefrontAPI.MoneyV2,
            'amount' | 'currencyCode'
          >;
        };
      }
    >;
  };
};

export type WishlistProductsQueryVariables = StorefrontAPI.Exact<{
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
  ids:
    | Array<StorefrontAPI.Scalars['ID']['input']>
    | StorefrontAPI.Scalars['ID']['input'];
}>;

export type WishlistProductsQuery = {
  nodes: Array<
    StorefrontAPI.Maybe<
      Pick<
        StorefrontAPI.ProductVariant,
        'id' | 'title' | 'availableForSale' | 'quantityAvailable'
      > & {
        image?: StorefrontAPI.Maybe<
          Pick<StorefrontAPI.Image, 'url' | 'altText'>
        >;
        price: Pick<StorefrontAPI.MoneyV2, 'amount' | 'currencyCode'>;
        product: Pick<StorefrontAPI.Product, 'id' | 'handle' | 'title'>;
      }
    >
  >;
};

export type PageQueryVariables = StorefrontAPI.Exact<{
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  handle: StorefrontAPI.Scalars['String']['input'];
}>;

export type PageQuery = {
  page?: StorefrontAPI.Maybe<
    Pick<StorefrontAPI.Page, 'handle' | 'id' | 'title' | 'body'> & {
      seo?: StorefrontAPI.Maybe<
        Pick<StorefrontAPI.Seo, 'description' | 'title'>
      >;
    }
  >;
};

export type PolicyItemFragment = Pick<
  StorefrontAPI.ShopPolicy,
  'id' | 'title' | 'handle'
>;

export type PoliciesQueryVariables = StorefrontAPI.Exact<{
  country?: StorefrontAPI.InputMaybe<StorefrontAPI.CountryCode>;
  language?: StorefrontAPI.InputMaybe<StorefrontAPI.LanguageCode>;
}>;

export type PoliciesQuery = {
  shop: {
    privacyPolicy?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.ShopPolicy, 'id' | 'title' | 'handle'>
    >;
    shippingPolicy?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.ShopPolicy, 'id' | 'title' | 'handle'>
    >;
    termsOfService?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.ShopPolicy, 'id' | 'title' | 'handle'>
    >;
    refundPolicy?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.ShopPolicy, 'id' | 'title' | 'handle'>
    >;
    subscriptionPolicy?: StorefrontAPI.Maybe<
      Pick<StorefrontAPI.ShopPolicyWithDefault, 'id' | 'title' | 'handle'>
    >;
  };
};

interface GeneratedQueryTypes {
  '#graphql\n  query Article(\n    $articleHandle: String!\n    $blogHandle: String!\n    $country: CountryCode\n    $language: LanguageCode\n  ) @inContext(language: $language, country: $country) {\n    blog(handle: $blogHandle) {\n      handle\n      articleByHandle(handle: $articleHandle) {\n        handle\n        title\n        contentHtml\n        publishedAt\n        author: authorV2 {\n          name\n        }\n        image {\n          id\n          altText\n          url\n          width\n          height\n        }\n        seo {\n          description\n          title\n        }\n      }\n    }\n  }\n': {
    return: ArticleQuery;
    variables: ArticleQueryVariables;
  };
  '#graphql\n  query Blog(\n    $language: LanguageCode\n    $blogHandle: String!\n    $first: Int\n    $last: Int\n    $startCursor: String\n    $endCursor: String\n  ) @inContext(language: $language) {\n    blog(handle: $blogHandle) {\n      title\n      handle\n      seo {\n        title\n        description\n      }\n      articles(\n        first: $first,\n        last: $last,\n        before: $startCursor,\n        after: $endCursor\n      ) {\n        nodes {\n          ...ArticleItem\n        }\n        pageInfo {\n          hasPreviousPage\n          hasNextPage\n          hasNextPage\n          endCursor\n          startCursor\n        }\n\n      }\n    }\n  }\n  fragment ArticleItem on Article {\n    author: authorV2 {\n      name\n    }\n    contentHtml\n    handle\n    id\n    image {\n      id\n      altText\n      url\n      width\n      height\n    }\n    publishedAt\n    title\n    blog {\n      handle\n    }\n  }\n': {
    return: BlogQuery;
    variables: BlogQueryVariables;
  };
  '#graphql\n  query RegularSearch(\n    $country: CountryCode\n    $endCursor: String\n    $first: Int\n    $language: LanguageCode\n    $last: Int\n    $term: String!\n    $startCursor: String\n  ) @inContext(country: $country, language: $language) {\n    articles: search(\n      query: $term,\n      types: [ARTICLE],\n      first: $first,\n    ) {\n      nodes {\n        ...on Article {\n          ...SearchArticle\n        }\n      }\n    }\n    pages: search(\n      query: $term,\n      types: [PAGE],\n      first: $first,\n    ) {\n      nodes {\n        ...on Page {\n          ...SearchPage\n        }\n      }\n    }\n    products: search(\n      after: $endCursor,\n      before: $startCursor,\n      first: $first,\n      last: $last,\n      query: $term,\n      sortKey: RELEVANCE,\n      types: [PRODUCT],\n      unavailableProducts: HIDE,\n    ) {\n      nodes {\n        ...on Product {\n          ...SearchProduct\n        }\n      }\n      pageInfo {\n        ...PageInfoFragment\n      }\n    }\n  }\n  #graphql\n  fragment SearchProduct on Product {\n    __typename\n    handle\n    id\n    publishedAt\n    title\n    trackingParameters\n    vendor\n    selectedOrFirstAvailableVariant(\n      selectedOptions: []\n      ignoreUnknownOptions: true\n      caseInsensitiveMatch: true\n    ) {\n      id\n      image {\n        url\n        altText\n        width\n        height\n      }\n      price {\n        amount\n        currencyCode\n      }\n      compareAtPrice {\n        amount\n        currencyCode\n      }\n      selectedOptions {\n        name\n        value\n      }\n      product {\n        handle\n        title\n      }\n    }\n  }\n\n  #graphql\n  fragment SearchPage on Page {\n     __typename\n     handle\n    id\n    title\n    trackingParameters\n  }\n\n  #graphql\n  fragment SearchArticle on Article {\n    __typename\n    handle\n    id\n    title\n    trackingParameters\n  }\n\n  #graphql\n  fragment PageInfoFragment on PageInfo {\n    hasNextPage\n    hasPreviousPage\n    startCursor\n    endCursor\n  }\n\n': {
    return: RegularSearchQuery;
    variables: RegularSearchQueryVariables;
  };
  '#graphql\n  query PredictiveSearch(\n    $country: CountryCode\n    $language: LanguageCode\n    $limit: Int!\n    $limitScope: PredictiveSearchLimitScope!\n    $term: String!\n    $types: [PredictiveSearchType!]\n  ) @inContext(country: $country, language: $language) {\n    predictiveSearch(\n      limit: $limit,\n      limitScope: $limitScope,\n      query: $term,\n      types: $types,\n    ) {\n      articles {\n        ...PredictiveArticle\n      }\n      collections {\n        ...PredictiveCollection\n      }\n      pages {\n        ...PredictivePage\n      }\n      products {\n        ...PredictiveProduct\n      }\n      queries {\n        ...PredictiveQuery\n      }\n    }\n  }\n  #graphql\n  fragment PredictiveArticle on Article {\n    __typename\n    id\n    title\n    handle\n    blog {\n      handle\n    }\n    image {\n      url\n      altText\n      width\n      height\n    }\n    trackingParameters\n  }\n\n  #graphql\n  fragment PredictiveCollection on Collection {\n    __typename\n    id\n    title\n    handle\n    image {\n      url\n      altText\n      width\n      height\n    }\n    trackingParameters\n  }\n\n  #graphql\n  fragment PredictivePage on Page {\n    __typename\n    id\n    title\n    handle\n    trackingParameters\n  }\n\n  #graphql\n  fragment PredictiveProduct on Product {\n    __typename\n    id\n    title\n    handle\n    trackingParameters\n    selectedOrFirstAvailableVariant(\n      selectedOptions: []\n      ignoreUnknownOptions: true\n      caseInsensitiveMatch: true\n    ) {\n      id\n      image {\n        url\n        altText\n        width\n        height\n      }\n      price {\n        amount\n        currencyCode\n      }\n    }\n  }\n\n  #graphql\n  fragment PredictiveQuery on SearchQuerySuggestion {\n    __typename\n    text\n    styledText\n    trackingParameters\n  }\n\n': {
    return: PredictiveSearchQuery;
    variables: PredictiveSearchQueryVariables;
  };
  '#graphql\n  query Blogs(\n    $country: CountryCode\n    $endCursor: String\n    $first: Int\n    $language: LanguageCode\n    $last: Int\n    $startCursor: String\n  ) @inContext(country: $country, language: $language) {\n    blogs(\n      first: $first,\n      last: $last,\n      before: $startCursor,\n      after: $endCursor\n    ) {\n      pageInfo {\n        hasNextPage\n        hasPreviousPage\n        startCursor\n        endCursor\n      }\n      nodes {\n        title\n        handle\n        seo {\n          title\n          description\n        }\n      }\n    }\n  }\n': {
    return: BlogsQuery;
    variables: BlogsQueryVariables;
  };
  '#graphql\n    query GetCart(\n      $cartId: ID!\n      $country: CountryCode\n      $language: LanguageCode\n    )\n    @inContext(\n      country: $country\n      language: $language\n    ) {\n      cart(id: $cartId) {\n        ...CartApiQuery\n      }\n    }\n  \n    #graphql\n  fragment Money on MoneyV2 {\n    currencyCode\n    amount\n  }\n\n  fragment CartLine on CartLine {\n    id\n    quantity\n    attributes {\n      key\n      value\n    }\n\n    cost {\n      totalAmount {\n        ...Money\n      }\n      amountPerQuantity {\n        ...Money\n      }\n      compareAtAmountPerQuantity {\n        ...Money\n      }\n    }\n\n    merchandise {\n      ... on ProductVariant {\n        id\n        availableForSale\n        title\n        requiresShipping\n\n        compareAtPrice {\n          ...Money\n        }\n\n        price {\n          ...Money\n        }\n\n        image {\n          id\n          url\n          altText\n          width\n          height\n        }\n\n        product {\n          id\n          title\n          handle\n          vendor\n        }\n\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n\n    parentRelationship {\n      parent {\n        id\n      }\n    }\n  }\n\n  fragment CartLineComponent on ComponentizableCartLine {\n    id\n    quantity\n    attributes {\n      key\n      value\n    }\n    cost {\n      totalAmount {\n        ...Money\n      }\n      amountPerQuantity {\n        ...Money\n      }\n      compareAtAmountPerQuantity {\n        ...Money\n      }\n    }\n    merchandise {\n      ... on ProductVariant {\n        id\n        availableForSale\n        compareAtPrice {\n          ...Money\n        }\n        price {\n          ...Money\n        }\n        requiresShipping\n        title\n        image {\n          id\n          url\n          altText\n          width\n          height\n        }\n        product {\n          handle\n          title\n          id\n          vendor\n        }\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n    lineComponents {\n      ...CartLine\n    }\n  }\n\n  fragment CartApiQuery on Cart {\n    id\n    updatedAt\n    checkoutUrl\n    totalQuantity\n    note\n\n    buyerIdentity {\n      countryCode\n      email\n      phone\n\n      customer {\n        id\n        email\n        firstName\n        lastName\n        displayName\n      }\n    }\n\n    appliedGiftCards {\n      id\n      lastCharacters\n\n      amountUsed {\n        ...Money\n      }\n    }\n\n    lines(first: 100) {\n        nodes {\n          ... on CartLine {\n            ...CartLine\n          }\n          ... on ComponentizableCartLine {\n            ...CartLineComponent\n          }\n      }\n    }\n\n    cost {\n      subtotalAmount {\n        ...Money\n      }\n\n      totalAmount {\n        ...Money\n      }\n\n      totalDutyAmount {\n        ...Money\n      }\n\n      totalTaxAmount {\n        ...Money\n      }\n    }\n\n    attributes {\n      key\n      value\n    }\n\n    discountCodes {\n      code\n      applicable\n    }\n  }\n\n  ': {
    return: GetCartQuery;
    variables: GetCartQueryVariables;
  };
  '#graphql\n    query GetVariant(\n      $variantId: ID!\n      $country: CountryCode\n      $language: LanguageCode\n    )\n    @inContext(\n      country: $country\n      language: $language\n    ) {\n      node(id: $variantId) {\n        ... on ProductVariant {\n          id\n          availableForSale\n          quantityAvailable\n          currentlyNotInStock\n          requiresShipping\n        }\n      }\n    }\n  ': {
    return: GetVariantQuery;
    variables: GetVariantQueryVariables;
  };
  '#graphql\nquery CheckoutValidation(\n  $ids: [ID!]!\n  $country: CountryCode\n  $language: LanguageCode\n)\n@inContext(\n  country: $country\n  language: $language\n) {\n  nodes(ids: $ids) {\n    ... on ProductVariant {\n      id\n\n      availableForSale\n\n      quantityAvailable\n\n      currentlyNotInStock\n    }\n  }\n}\n': {
    return: CheckoutValidationQuery;
    variables: CheckoutValidationQueryVariables;
  };
  '#graphql\nquery GiftBuilderProducts(\n  $country: CountryCode\n  $language: LanguageCode\n  $first: Int!\n  $after: String\n  $query: String\n) @inContext(\n  country: $country\n  language: $language\n) {\n  products(\n    first: $first\n    after: $after\n    query: $query\n    sortKey: RELEVANCE\n  ) {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n\n    nodes {\n      id\n      handle\n      title\n      vendor\n      productType\n      tags\n      availableForSale\n\n      featuredImage {\n        id\n        url\n        altText\n        width\n        height\n      }\n\n      priceRange {\n        minVariantPrice {\n          amount\n          currencyCode\n        }\n      }\n\n      variants(first: 20) {\n        nodes {\n          id\n          title\n          availableForSale\n          quantityAvailable\n\n          price {\n            amount\n            currencyCode\n          }\n\n          selectedOptions {\n            name\n            value\n          }\n        }\n      }\n    }\n  }\n}\n': {
    return: GiftBuilderProductsQuery;
    variables: GiftBuilderProductsQueryVariables;
  };
  '#graphql\n  query GiftPackaging(\n    $country: CountryCode\n    $language: LanguageCode\n  )\n  @inContext(\n    country: $country\n    language: $language\n  ) {\n    metaobjects(\n      type: "gift_packaging"\n      first: 20\n    ) {\n      nodes {\n        id\n        handle\n\n        fields {\n          key\n          value\n\n          reference {\n            ... on ProductVariant {\n              id\n              title\n\n              availableForSale\n              quantityAvailable\n              currentlyNotInStock\n              requiresShipping\n\n              image {\n                id\n                url\n                altText\n                width\n                height\n              }\n\n              price {\n                amount\n                currencyCode\n              }\n\n              compareAtPrice {\n                amount\n                currencyCode\n              }\n\n              product {\n                id\n                title\n                handle\n                availableForSale\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n': {
    return: GiftPackagingQuery;
    variables: GiftPackagingQueryVariables;
  };
  '#graphql\nquery GiftReview(\n  $variantIds: [ID!]!\n  $packagingVariantId: ID!\n  $country: CountryCode\n  $language: LanguageCode\n)\n@inContext(\n  country: $country\n  language: $language\n) {\n  nodes(ids: $variantIds) {\n    ... on ProductVariant {\n      id\n      title\n\n      availableForSale\n      quantityAvailable\n\n      price {\n        amount\n        currencyCode\n      }\n\n      image {\n        url\n        altText\n      }\n\n      product {\n        id\n        handle\n        title\n        productType\n      }\n    }\n  }\n\n  packaging: node(\n    id: $packagingVariantId\n  ) {\n    ... on ProductVariant {\n      id\n      title\n\n      availableForSale\n      quantityAvailable\n      currentlyNotInStock\n\n      image {\n        url\n        altText\n      }\n\n      price {\n        amount\n        currencyCode\n      }\n\n      compareAtPrice {\n        amount\n        currencyCode\n      }\n\n      product {\n        id\n        title\n        handle\n        availableForSale\n      }\n    }\n  }\n}\n': {
    return: GiftReviewQuery;
    variables: GiftReviewQueryVariables;
  };
  '#graphql\n  query GiftBoxes(\n    $country: CountryCode\n    $language: LanguageCode\n  )\n  @inContext(\n    country: $country\n    language: $language\n  ) {\n    metaobjects(\n      type: "gift_box"\n      first: 20\n    ) {\n      nodes {\n        id\n        handle\n\n        fields {\n          key\n          value\n          type\n\n          reference {\n            ... on MediaImage {\n              id\n              image {\n                id\n                url\n                altText\n                width\n                height\n              }\n            }\n              ... on ProductVariant {\n              id\n              title\n              availableForSale\n              quantityAvailable\n              currentlyNotInStock\n              requiresShipping\n\n              image {\n                id\n                url\n                altText\n                width\n                height\n              }\n\n              price {\n                amount\n                currencyCode\n              }\n\n              compareAtPrice {\n                amount\n                currencyCode\n              }\n\n              selectedOptions {\n                name\n                value\n              }\n\n              product {\n                id\n                handle\n                title\n                vendor\n                availableForSale\n              }\n            }\n          }\n\n          references(first: 20) {\n            nodes {\n              ... on ProductVariant {\n                id\n                title\n                availableForSale\n                quantityAvailable\n                currentlyNotInStock\n                requiresShipping\n\n                image {\n                  id\n                  url\n                  altText\n                  width\n                  height\n                }\n\n                price {\n                  amount\n                  currencyCode\n                }\n\n                compareAtPrice {\n                  amount\n                  currencyCode\n                }\n\n                selectedOptions {\n                  name\n                  value\n                }\n\n                product {\n                  id\n                  handle\n                  title\n                  vendor\n                  availableForSale\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n': {
    return: GiftBoxesQuery;
    variables: GiftBoxesQueryVariables;
  };
  '#graphql\n  query GiftBoxById(\n    $id: ID!\n    $country: CountryCode\n    $language: LanguageCode\n  )\n  @inContext(\n    country: $country\n    language: $language\n  ) {\n    metaobject(id: $id) {\n      id\n      handle\n\n      fields {\n        key\n        value\n        type\n\n        reference {\n          ... on MediaImage {\n            id\n            image {\n              id\n              url\n              altText\n              width\n              height\n            }\n          }\n\n          ... on ProductVariant {\n            id\n            title\n            availableForSale\n            quantityAvailable\n            currentlyNotInStock\n            requiresShipping\n\n            image {\n              id\n              url\n              altText\n              width\n              height\n            }\n\n            price {\n              amount\n              currencyCode\n            }\n\n            compareAtPrice {\n              amount\n              currencyCode\n            }\n\n            selectedOptions {\n              name\n              value\n            }\n\n            product {\n              id\n              handle\n              title\n              vendor\n              availableForSale\n            }\n          }\n        }\n\n        references(first: 20) {\n          nodes {\n            ... on ProductVariant {\n              id\n              title\n              availableForSale\n              quantityAvailable\n              currentlyNotInStock\n              requiresShipping\n\n              image {\n                id\n                url\n                altText\n                width\n                height\n              }\n\n              price {\n                amount\n                currencyCode\n              }\n\n              compareAtPrice {\n                amount\n                currencyCode\n              }\n\n              selectedOptions {\n                name\n                value\n              }\n\n              product {\n                id\n                handle\n                title\n                vendor\n                availableForSale\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n': {
    return: GiftBoxByIdQuery;
    variables: GiftBoxByIdQueryVariables;
  };
  '#graphql\n  fragment ProductDetailMedia on MediaImage {\n  id\n  image {\n    id\n    url\n    altText\n    width\n    height\n  }\n}\n\n  fragment ProductDetailVariant on ProductVariant {\n    id\n    title\n    sku\n\n    availableForSale\n    quantityAvailable\n\n    price {\n      amount\n      currencyCode\n    }\n\n    compareAtPrice {\n      amount\n      currencyCode\n    }\n\n    selectedOptions {\n      name\n      value\n    }\n\n    image {\n      id\n      url\n      altText\n      width\n      height\n    }\n  }\n\n  query ProductDetail(\n    $country: CountryCode\n    $language: LanguageCode\n    $handle: String!\n  )\n  @inContext(\n    country: $country\n    language: $language\n  ) {\n    product(handle: $handle) {\n      id\n      handle\n      title\n      vendor\n      productType\n      tags\n\n      description\n      descriptionHtml\n\n      availableForSale\n\n      seo {\n        title\n        description\n      }\n\n      media(first: 20) {\n        nodes {\n          ... on MediaImage {\n            ...ProductDetailMedia\n          }\n        }\n      }\n\n      options {\n        name\n        optionValues {\n          name\n        }\n      }\n\n      variants(first: 100) {\n        nodes {\n          ...ProductDetailVariant\n        }\n      }\n\n      collections(first: 10) {\n        nodes {\n          id\n          title\n          handle\n        }\n      }\n\n      origin: metafield(\n        namespace: "custom"\n        key: "origin"\n      ) {\n        value\n      }\n\n      craftTime: metafield(\n        namespace: "custom"\n        key: "craft_time"\n      ) {\n        value\n      }\n\n      materials: metafield(\n        namespace: "custom"\n        key: "materials"\n      ) {\n        value\n      }\n\n      careInstructions: metafield(\n        namespace: "custom"\n        key: "care_instructions"\n      ) {\n        value\n      }\n\n      story: metafield(\n        namespace: "custom"\n        key: "story"\n      ) {\n        value\n      }\n\n      occasion: metafield(\n        namespace: "custom"\n        key: "occasion"\n      ) {\n        value\n      }\n\n      dimensions: metafield(\n        namespace: "custom"\n        key: "dimensions"\n      ) {\n        value\n      }\n\n      weight: metafield(\n        namespace: "custom"\n        key: "weight"\n      ) {\n        value\n      }\n    }\n  }\n': {
    return: ProductDetailQuery;
    variables: ProductDetailQueryVariables;
  };
  '#graphql\n  query RelatedProducts(\n    $country: CountryCode\n    $language: LanguageCode\n    $collectionHandle: String!\n    $first: Int!\n  )\n  @inContext(\n    country: $country\n    language: $language\n  ) {\n    collection(\n      handle: $collectionHandle\n    ) {\n      products(\n        first: $first\n      ) {\n        nodes {\n          ...ProductCard\n        }\n      }\n    }\n  }\n\n  #graphql\n  fragment ProductCard on Product {\n    id\n    title\n    handle\n    availableForSale\n    featuredImage {\n      id\n      url\n      altText\n      width\n      height\n    }\n    priceRange {\n      minVariantPrice {\n        amount\n        currencyCode\n      }\n    }\n    compareAtPriceRange {\n      minVariantPrice {\n        amount\n        currencyCode\n      }\n    }\n  }\n\n': {
    return: RelatedProductsQuery;
    variables: RelatedProductsQueryVariables;
  };
  '#graphql\n  query CollectionProducts(\n    $country: CountryCode\n    $language: LanguageCode\n    $handle: String!\n    $filters: [ProductFilter!]\n    $sortKey: ProductCollectionSortKeys\n    $reverse: Boolean\n    $first: Int\n    $last: Int\n    $after: String\n    $before: String\n  )\n  @inContext(\n    country: $country\n    language: $language\n  ) {\n    collection(handle: $handle) {\n      id\n      title\n      handle\n      description\n\n      image {\n        url\n        altText\n        width\n        height\n      }\n\n      seo {\n        title\n        description\n      }\n\n      philosophy: metafield(\n        namespace: "custom"\n        key: "philosophy"\n      ) {\n        value\n      }\n\n      subtitle: metafield(\n        namespace: "custom"\n        key: "subtitle"\n      ) {\n        value\n      }\n\n      products(\n        filters: $filters\n        sortKey: $sortKey\n        reverse: $reverse\n        first: $first\n        last: $last\n        after: $after\n        before: $before\n      ) {\n        nodes {\n          ...ProductCard\n        }\n\n        pageInfo {\n          hasNextPage\n          hasPreviousPage\n          startCursor\n          endCursor\n        }\n\n        filters {\n          id\n          label\n          type\n\n          values {\n            id\n            label\n            count\n            input\n          }\n        }\n      }\n    }\n  }\n\n  #graphql\n  fragment ProductCard on Product {\n    id\n    title\n    handle\n    availableForSale\n    featuredImage {\n      id\n      url\n      altText\n      width\n      height\n    }\n    priceRange {\n      minVariantPrice {\n        amount\n        currencyCode\n      }\n    }\n    compareAtPriceRange {\n      minVariantPrice {\n        amount\n        currencyCode\n      }\n    }\n  }\n\n': {
    return: CollectionProductsQuery;
    variables: CollectionProductsQueryVariables;
  };
  '#graphql\n  query AllProducts(\n    $country: CountryCode\n    $language: LanguageCode\n    $query: String\n    $sortKey: ProductSortKeys\n    $reverse: Boolean\n    $first: Int\n    $last: Int\n    $after: String\n    $before: String\n  )\n  @inContext(\n    country: $country\n    language: $language\n  ) {\n    products(\n      query: $query\n      sortKey: $sortKey\n      reverse: $reverse\n      first: $first\n      last: $last\n      after: $after\n      before: $before\n    ) {\n      nodes {\n        ...ProductCard\n      }\n\n      pageInfo {\n        hasNextPage\n        hasPreviousPage\n        startCursor\n        endCursor\n      }\n    }\n  }\n\n  #graphql\n  fragment ProductCard on Product {\n    id\n    title\n    handle\n    availableForSale\n    featuredImage {\n      id\n      url\n      altText\n      width\n      height\n    }\n    priceRange {\n      minVariantPrice {\n        amount\n        currencyCode\n      }\n    }\n    compareAtPriceRange {\n      minVariantPrice {\n        amount\n        currencyCode\n      }\n    }\n  }\n\n': {
    return: AllProductsQuery;
    variables: AllProductsQueryVariables;
  };
  '#graphql\n  query HomepageBestsellers(\n    $country: CountryCode\n    $language: LanguageCode\n    $first: Int!\n    $query: String!\n  )\n  @inContext(\n    country: $country\n    language: $language\n  ) {\n    products(\n      first: $first\n      query: $query\n      sortKey: BEST_SELLING\n    ) {\n      nodes {\n        ...ProductCard\n      }\n    }\n  }\n\n  #graphql\n  fragment ProductCard on Product {\n    id\n    title\n    handle\n    availableForSale\n    featuredImage {\n      id\n      url\n      altText\n      width\n      height\n    }\n    priceRange {\n      minVariantPrice {\n        amount\n        currencyCode\n      }\n    }\n    compareAtPriceRange {\n      minVariantPrice {\n        amount\n        currencyCode\n      }\n    }\n  }\n\n': {
    return: HomepageBestsellersQuery;
    variables: HomepageBestsellersQueryVariables;
  };
  '#graphql\n  query HomepageBestsellersFallback(\n    $country: CountryCode\n    $language: LanguageCode\n    $first: Int!\n  )\n  @inContext(\n    country: $country\n    language: $language\n  ) {\n    products(\n      first: $first\n      sortKey: BEST_SELLING\n    ) {\n      nodes {\n        ...ProductCard\n      }\n    }\n  }\n\n  #graphql\n  fragment ProductCard on Product {\n    id\n    title\n    handle\n    availableForSale\n    featuredImage {\n      id\n      url\n      altText\n      width\n      height\n    }\n    priceRange {\n      minVariantPrice {\n        amount\n        currencyCode\n      }\n    }\n    compareAtPriceRange {\n      minVariantPrice {\n        amount\n        currencyCode\n      }\n    }\n  }\n\n': {
    return: HomepageBestsellersFallbackQuery;
    variables: HomepageBestsellersFallbackQueryVariables;
  };
  '#graphql\nquery WishlistProducts(\n  $country: CountryCode\n  $language: LanguageCode\n  $ids: [ID!]!\n)\n@inContext(\n  country: $country\n  language: $language\n) {\n  nodes(ids: $ids) {\n\n    ... on ProductVariant {\n\n      id\n\n      title\n\n      availableForSale\n\n      quantityAvailable\n\n      image {\n        url\n        altText\n      }\n\n      price {\n        amount\n        currencyCode\n      }\n\n      product {\n        id\n        handle\n        title\n      }\n    }\n  }\n}\n': {
    return: WishlistProductsQuery;
    variables: WishlistProductsQueryVariables;
  };
  '#graphql\n  query Page(\n    $language: LanguageCode,\n    $country: CountryCode,\n    $handle: String!\n  )\n  @inContext(language: $language, country: $country) {\n    page(handle: $handle) {\n      handle\n      id\n      title\n      body\n      seo {\n        description\n        title\n      }\n    }\n  }\n': {
    return: PageQuery;
    variables: PageQueryVariables;
  };
  '#graphql\n  fragment PolicyItem on ShopPolicy {\n    id\n    title\n    handle\n  }\n  query Policies ($country: CountryCode, $language: LanguageCode)\n    @inContext(country: $country, language: $language) {\n    shop {\n      privacyPolicy {\n        ...PolicyItem\n      }\n      shippingPolicy {\n        ...PolicyItem\n      }\n      termsOfService {\n        ...PolicyItem\n      }\n      refundPolicy {\n        ...PolicyItem\n      }\n      subscriptionPolicy {\n        id\n        title\n        handle\n      }\n    }\n  }\n': {
    return: PoliciesQuery;
    variables: PoliciesQueryVariables;
  };
}

interface GeneratedMutationTypes {
  '#graphql\n  mutation CartCreate(\n    $lines: [CartLineInput!]\n    $country: CountryCode\n    $language: LanguageCode\n    $buyerIdentity: CartBuyerIdentityInput\n  )\n  @inContext(\n    country: $country\n    language: $language\n  ) {\n    cartCreate(\n      input: {\n        lines: $lines\n        buyerIdentity: $buyerIdentity\n      }\n    ) {\n      cart {\n        ...CartApiQuery\n      }\n\n      userErrors {\n        field\n        message\n      }\n\n      warnings {\n        code\n        message\n      }\n    }\n  }\n\n  #graphql\n  fragment Money on MoneyV2 {\n    currencyCode\n    amount\n  }\n\n  fragment CartLine on CartLine {\n    id\n    quantity\n    attributes {\n      key\n      value\n    }\n\n    cost {\n      totalAmount {\n        ...Money\n      }\n      amountPerQuantity {\n        ...Money\n      }\n      compareAtAmountPerQuantity {\n        ...Money\n      }\n    }\n\n    merchandise {\n      ... on ProductVariant {\n        id\n        availableForSale\n        title\n        requiresShipping\n\n        compareAtPrice {\n          ...Money\n        }\n\n        price {\n          ...Money\n        }\n\n        image {\n          id\n          url\n          altText\n          width\n          height\n        }\n\n        product {\n          id\n          title\n          handle\n          vendor\n        }\n\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n\n    parentRelationship {\n      parent {\n        id\n      }\n    }\n  }\n\n  fragment CartLineComponent on ComponentizableCartLine {\n    id\n    quantity\n    attributes {\n      key\n      value\n    }\n    cost {\n      totalAmount {\n        ...Money\n      }\n      amountPerQuantity {\n        ...Money\n      }\n      compareAtAmountPerQuantity {\n        ...Money\n      }\n    }\n    merchandise {\n      ... on ProductVariant {\n        id\n        availableForSale\n        compareAtPrice {\n          ...Money\n        }\n        price {\n          ...Money\n        }\n        requiresShipping\n        title\n        image {\n          id\n          url\n          altText\n          width\n          height\n        }\n        product {\n          handle\n          title\n          id\n          vendor\n        }\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n    lineComponents {\n      ...CartLine\n    }\n  }\n\n  fragment CartApiQuery on Cart {\n    id\n    updatedAt\n    checkoutUrl\n    totalQuantity\n    note\n\n    buyerIdentity {\n      countryCode\n      email\n      phone\n\n      customer {\n        id\n        email\n        firstName\n        lastName\n        displayName\n      }\n    }\n\n    appliedGiftCards {\n      id\n      lastCharacters\n\n      amountUsed {\n        ...Money\n      }\n    }\n\n    lines(first: 100) {\n        nodes {\n          ... on CartLine {\n            ...CartLine\n          }\n          ... on ComponentizableCartLine {\n            ...CartLineComponent\n          }\n      }\n    }\n\n    cost {\n      subtotalAmount {\n        ...Money\n      }\n\n      totalAmount {\n        ...Money\n      }\n\n      totalDutyAmount {\n        ...Money\n      }\n\n      totalTaxAmount {\n        ...Money\n      }\n    }\n\n    attributes {\n      key\n      value\n    }\n\n    discountCodes {\n      code\n      applicable\n    }\n  }\n\n': {
    return: CartCreateMutation;
    variables: CartCreateMutationVariables;
  };
  '#graphql\n  mutation CartLinesAdd(\n    $cartId: ID!\n    $lines: [CartLineInput!]!\n    $country: CountryCode\n    $language: LanguageCode\n  )\n  @inContext(\n    country: $country\n    language: $language\n  ) {\n    cartLinesAdd(\n      cartId: $cartId\n      lines: $lines\n    ) {\n      cart {\n        ...CartApiQuery\n      }\n\n      userErrors {\n        field\n        message\n      }\n\n      warnings {\n        code\n        message\n      }\n    }\n  }\n\n  #graphql\n  fragment Money on MoneyV2 {\n    currencyCode\n    amount\n  }\n\n  fragment CartLine on CartLine {\n    id\n    quantity\n    attributes {\n      key\n      value\n    }\n\n    cost {\n      totalAmount {\n        ...Money\n      }\n      amountPerQuantity {\n        ...Money\n      }\n      compareAtAmountPerQuantity {\n        ...Money\n      }\n    }\n\n    merchandise {\n      ... on ProductVariant {\n        id\n        availableForSale\n        title\n        requiresShipping\n\n        compareAtPrice {\n          ...Money\n        }\n\n        price {\n          ...Money\n        }\n\n        image {\n          id\n          url\n          altText\n          width\n          height\n        }\n\n        product {\n          id\n          title\n          handle\n          vendor\n        }\n\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n\n    parentRelationship {\n      parent {\n        id\n      }\n    }\n  }\n\n  fragment CartLineComponent on ComponentizableCartLine {\n    id\n    quantity\n    attributes {\n      key\n      value\n    }\n    cost {\n      totalAmount {\n        ...Money\n      }\n      amountPerQuantity {\n        ...Money\n      }\n      compareAtAmountPerQuantity {\n        ...Money\n      }\n    }\n    merchandise {\n      ... on ProductVariant {\n        id\n        availableForSale\n        compareAtPrice {\n          ...Money\n        }\n        price {\n          ...Money\n        }\n        requiresShipping\n        title\n        image {\n          id\n          url\n          altText\n          width\n          height\n        }\n        product {\n          handle\n          title\n          id\n          vendor\n        }\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n    lineComponents {\n      ...CartLine\n    }\n  }\n\n  fragment CartApiQuery on Cart {\n    id\n    updatedAt\n    checkoutUrl\n    totalQuantity\n    note\n\n    buyerIdentity {\n      countryCode\n      email\n      phone\n\n      customer {\n        id\n        email\n        firstName\n        lastName\n        displayName\n      }\n    }\n\n    appliedGiftCards {\n      id\n      lastCharacters\n\n      amountUsed {\n        ...Money\n      }\n    }\n\n    lines(first: 100) {\n        nodes {\n          ... on CartLine {\n            ...CartLine\n          }\n          ... on ComponentizableCartLine {\n            ...CartLineComponent\n          }\n      }\n    }\n\n    cost {\n      subtotalAmount {\n        ...Money\n      }\n\n      totalAmount {\n        ...Money\n      }\n\n      totalDutyAmount {\n        ...Money\n      }\n\n      totalTaxAmount {\n        ...Money\n      }\n    }\n\n    attributes {\n      key\n      value\n    }\n\n    discountCodes {\n      code\n      applicable\n    }\n  }\n\n': {
    return: CartLinesAddMutation;
    variables: CartLinesAddMutationVariables;
  };
  '#graphql\n  mutation CartLinesUpdate(\n    $cartId: ID!\n    $lines: [CartLineUpdateInput!]!\n    $country: CountryCode\n    $language: LanguageCode\n  )\n  @inContext(\n    country: $country\n    language: $language\n  ) {\n    cartLinesUpdate(\n      cartId: $cartId\n      lines: $lines\n    ) {\n      cart {\n        ...CartApiQuery\n      }\n\n      userErrors {\n        field\n        message\n      }\n\n      warnings {\n        code\n        message\n      }\n    }\n  }\n\n  #graphql\n  fragment Money on MoneyV2 {\n    currencyCode\n    amount\n  }\n\n  fragment CartLine on CartLine {\n    id\n    quantity\n    attributes {\n      key\n      value\n    }\n\n    cost {\n      totalAmount {\n        ...Money\n      }\n      amountPerQuantity {\n        ...Money\n      }\n      compareAtAmountPerQuantity {\n        ...Money\n      }\n    }\n\n    merchandise {\n      ... on ProductVariant {\n        id\n        availableForSale\n        title\n        requiresShipping\n\n        compareAtPrice {\n          ...Money\n        }\n\n        price {\n          ...Money\n        }\n\n        image {\n          id\n          url\n          altText\n          width\n          height\n        }\n\n        product {\n          id\n          title\n          handle\n          vendor\n        }\n\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n\n    parentRelationship {\n      parent {\n        id\n      }\n    }\n  }\n\n  fragment CartLineComponent on ComponentizableCartLine {\n    id\n    quantity\n    attributes {\n      key\n      value\n    }\n    cost {\n      totalAmount {\n        ...Money\n      }\n      amountPerQuantity {\n        ...Money\n      }\n      compareAtAmountPerQuantity {\n        ...Money\n      }\n    }\n    merchandise {\n      ... on ProductVariant {\n        id\n        availableForSale\n        compareAtPrice {\n          ...Money\n        }\n        price {\n          ...Money\n        }\n        requiresShipping\n        title\n        image {\n          id\n          url\n          altText\n          width\n          height\n        }\n        product {\n          handle\n          title\n          id\n          vendor\n        }\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n    lineComponents {\n      ...CartLine\n    }\n  }\n\n  fragment CartApiQuery on Cart {\n    id\n    updatedAt\n    checkoutUrl\n    totalQuantity\n    note\n\n    buyerIdentity {\n      countryCode\n      email\n      phone\n\n      customer {\n        id\n        email\n        firstName\n        lastName\n        displayName\n      }\n    }\n\n    appliedGiftCards {\n      id\n      lastCharacters\n\n      amountUsed {\n        ...Money\n      }\n    }\n\n    lines(first: 100) {\n        nodes {\n          ... on CartLine {\n            ...CartLine\n          }\n          ... on ComponentizableCartLine {\n            ...CartLineComponent\n          }\n      }\n    }\n\n    cost {\n      subtotalAmount {\n        ...Money\n      }\n\n      totalAmount {\n        ...Money\n      }\n\n      totalDutyAmount {\n        ...Money\n      }\n\n      totalTaxAmount {\n        ...Money\n      }\n    }\n\n    attributes {\n      key\n      value\n    }\n\n    discountCodes {\n      code\n      applicable\n    }\n  }\n\n': {
    return: CartLinesUpdateMutation;
    variables: CartLinesUpdateMutationVariables;
  };
  '#graphql\n  mutation CartLinesRemove(\n    $cartId: ID!\n    $lineIds: [ID!]!\n    $country: CountryCode\n    $language: LanguageCode\n  )\n  @inContext(\n    country: $country\n    language: $language\n  ) {\n    cartLinesRemove(\n      cartId: $cartId\n      lineIds: $lineIds\n    ) {\n      cart {\n        ...CartApiQuery\n      }\n\n      userErrors {\n        field\n        message\n      }\n\n      warnings {\n        code\n        message\n      }\n    }\n  }\n\n  #graphql\n  fragment Money on MoneyV2 {\n    currencyCode\n    amount\n  }\n\n  fragment CartLine on CartLine {\n    id\n    quantity\n    attributes {\n      key\n      value\n    }\n\n    cost {\n      totalAmount {\n        ...Money\n      }\n      amountPerQuantity {\n        ...Money\n      }\n      compareAtAmountPerQuantity {\n        ...Money\n      }\n    }\n\n    merchandise {\n      ... on ProductVariant {\n        id\n        availableForSale\n        title\n        requiresShipping\n\n        compareAtPrice {\n          ...Money\n        }\n\n        price {\n          ...Money\n        }\n\n        image {\n          id\n          url\n          altText\n          width\n          height\n        }\n\n        product {\n          id\n          title\n          handle\n          vendor\n        }\n\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n\n    parentRelationship {\n      parent {\n        id\n      }\n    }\n  }\n\n  fragment CartLineComponent on ComponentizableCartLine {\n    id\n    quantity\n    attributes {\n      key\n      value\n    }\n    cost {\n      totalAmount {\n        ...Money\n      }\n      amountPerQuantity {\n        ...Money\n      }\n      compareAtAmountPerQuantity {\n        ...Money\n      }\n    }\n    merchandise {\n      ... on ProductVariant {\n        id\n        availableForSale\n        compareAtPrice {\n          ...Money\n        }\n        price {\n          ...Money\n        }\n        requiresShipping\n        title\n        image {\n          id\n          url\n          altText\n          width\n          height\n        }\n        product {\n          handle\n          title\n          id\n          vendor\n        }\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n    lineComponents {\n      ...CartLine\n    }\n  }\n\n  fragment CartApiQuery on Cart {\n    id\n    updatedAt\n    checkoutUrl\n    totalQuantity\n    note\n\n    buyerIdentity {\n      countryCode\n      email\n      phone\n\n      customer {\n        id\n        email\n        firstName\n        lastName\n        displayName\n      }\n    }\n\n    appliedGiftCards {\n      id\n      lastCharacters\n\n      amountUsed {\n        ...Money\n      }\n    }\n\n    lines(first: 100) {\n        nodes {\n          ... on CartLine {\n            ...CartLine\n          }\n          ... on ComponentizableCartLine {\n            ...CartLineComponent\n          }\n      }\n    }\n\n    cost {\n      subtotalAmount {\n        ...Money\n      }\n\n      totalAmount {\n        ...Money\n      }\n\n      totalDutyAmount {\n        ...Money\n      }\n\n      totalTaxAmount {\n        ...Money\n      }\n    }\n\n    attributes {\n      key\n      value\n    }\n\n    discountCodes {\n      code\n      applicable\n    }\n  }\n\n': {
    return: CartLinesRemoveMutation;
    variables: CartLinesRemoveMutationVariables;
  };
  '#graphql\n  mutation CartBuyerIdentityUpdate(\n    $cartId: ID!\n    $buyerIdentity: CartBuyerIdentityInput!\n    $country: CountryCode\n    $language: LanguageCode\n  )\n  @inContext(\n    country: $country\n    language: $language\n  ) {\n    cartBuyerIdentityUpdate(\n      cartId: $cartId\n      buyerIdentity: $buyerIdentity\n    ) {\n      cart {\n        ...CartApiQuery\n      }\n\n      userErrors {\n        field\n        message\n      }\n\n      warnings {\n        code\n        message\n      }\n    }\n  }\n\n  #graphql\n  fragment Money on MoneyV2 {\n    currencyCode\n    amount\n  }\n\n  fragment CartLine on CartLine {\n    id\n    quantity\n    attributes {\n      key\n      value\n    }\n\n    cost {\n      totalAmount {\n        ...Money\n      }\n      amountPerQuantity {\n        ...Money\n      }\n      compareAtAmountPerQuantity {\n        ...Money\n      }\n    }\n\n    merchandise {\n      ... on ProductVariant {\n        id\n        availableForSale\n        title\n        requiresShipping\n\n        compareAtPrice {\n          ...Money\n        }\n\n        price {\n          ...Money\n        }\n\n        image {\n          id\n          url\n          altText\n          width\n          height\n        }\n\n        product {\n          id\n          title\n          handle\n          vendor\n        }\n\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n\n    parentRelationship {\n      parent {\n        id\n      }\n    }\n  }\n\n  fragment CartLineComponent on ComponentizableCartLine {\n    id\n    quantity\n    attributes {\n      key\n      value\n    }\n    cost {\n      totalAmount {\n        ...Money\n      }\n      amountPerQuantity {\n        ...Money\n      }\n      compareAtAmountPerQuantity {\n        ...Money\n      }\n    }\n    merchandise {\n      ... on ProductVariant {\n        id\n        availableForSale\n        compareAtPrice {\n          ...Money\n        }\n        price {\n          ...Money\n        }\n        requiresShipping\n        title\n        image {\n          id\n          url\n          altText\n          width\n          height\n        }\n        product {\n          handle\n          title\n          id\n          vendor\n        }\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n    lineComponents {\n      ...CartLine\n    }\n  }\n\n  fragment CartApiQuery on Cart {\n    id\n    updatedAt\n    checkoutUrl\n    totalQuantity\n    note\n\n    buyerIdentity {\n      countryCode\n      email\n      phone\n\n      customer {\n        id\n        email\n        firstName\n        lastName\n        displayName\n      }\n    }\n\n    appliedGiftCards {\n      id\n      lastCharacters\n\n      amountUsed {\n        ...Money\n      }\n    }\n\n    lines(first: 100) {\n        nodes {\n          ... on CartLine {\n            ...CartLine\n          }\n          ... on ComponentizableCartLine {\n            ...CartLineComponent\n          }\n      }\n    }\n\n    cost {\n      subtotalAmount {\n        ...Money\n      }\n\n      totalAmount {\n        ...Money\n      }\n\n      totalDutyAmount {\n        ...Money\n      }\n\n      totalTaxAmount {\n        ...Money\n      }\n    }\n\n    attributes {\n      key\n      value\n    }\n\n    discountCodes {\n      code\n      applicable\n    }\n  }\n\n': {
    return: CartBuyerIdentityUpdateMutation;
    variables: CartBuyerIdentityUpdateMutationVariables;
  };
  '#graphql\n  mutation CartDiscountCodesUpdate(\n    $cartId: ID!\n    $discountCodes: [String!]!\n    $country: CountryCode\n    $language: LanguageCode\n  )\n  @inContext(\n    country: $country\n    language: $language\n  ) {\n    cartDiscountCodesUpdate(\n      cartId: $cartId\n      discountCodes: $discountCodes\n    ) {\n      cart {\n        ...CartApiQuery\n      }\n\n      userErrors {\n        field\n        message\n      }\n\n      warnings {\n        code\n        message\n      }\n    }\n  }\n\n  #graphql\n  fragment Money on MoneyV2 {\n    currencyCode\n    amount\n  }\n\n  fragment CartLine on CartLine {\n    id\n    quantity\n    attributes {\n      key\n      value\n    }\n\n    cost {\n      totalAmount {\n        ...Money\n      }\n      amountPerQuantity {\n        ...Money\n      }\n      compareAtAmountPerQuantity {\n        ...Money\n      }\n    }\n\n    merchandise {\n      ... on ProductVariant {\n        id\n        availableForSale\n        title\n        requiresShipping\n\n        compareAtPrice {\n          ...Money\n        }\n\n        price {\n          ...Money\n        }\n\n        image {\n          id\n          url\n          altText\n          width\n          height\n        }\n\n        product {\n          id\n          title\n          handle\n          vendor\n        }\n\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n\n    parentRelationship {\n      parent {\n        id\n      }\n    }\n  }\n\n  fragment CartLineComponent on ComponentizableCartLine {\n    id\n    quantity\n    attributes {\n      key\n      value\n    }\n    cost {\n      totalAmount {\n        ...Money\n      }\n      amountPerQuantity {\n        ...Money\n      }\n      compareAtAmountPerQuantity {\n        ...Money\n      }\n    }\n    merchandise {\n      ... on ProductVariant {\n        id\n        availableForSale\n        compareAtPrice {\n          ...Money\n        }\n        price {\n          ...Money\n        }\n        requiresShipping\n        title\n        image {\n          id\n          url\n          altText\n          width\n          height\n        }\n        product {\n          handle\n          title\n          id\n          vendor\n        }\n        selectedOptions {\n          name\n          value\n        }\n      }\n    }\n    lineComponents {\n      ...CartLine\n    }\n  }\n\n  fragment CartApiQuery on Cart {\n    id\n    updatedAt\n    checkoutUrl\n    totalQuantity\n    note\n\n    buyerIdentity {\n      countryCode\n      email\n      phone\n\n      customer {\n        id\n        email\n        firstName\n        lastName\n        displayName\n      }\n    }\n\n    appliedGiftCards {\n      id\n      lastCharacters\n\n      amountUsed {\n        ...Money\n      }\n    }\n\n    lines(first: 100) {\n        nodes {\n          ... on CartLine {\n            ...CartLine\n          }\n          ... on ComponentizableCartLine {\n            ...CartLineComponent\n          }\n      }\n    }\n\n    cost {\n      subtotalAmount {\n        ...Money\n      }\n\n      totalAmount {\n        ...Money\n      }\n\n      totalDutyAmount {\n        ...Money\n      }\n\n      totalTaxAmount {\n        ...Money\n      }\n    }\n\n    attributes {\n      key\n      value\n    }\n\n    discountCodes {\n      code\n      applicable\n    }\n  }\n\n': {
    return: CartDiscountCodesUpdateMutation;
    variables: CartDiscountCodesUpdateMutationVariables;
  };
}

declare module '@shopify/hydrogen' {
  interface StorefrontQueries extends GeneratedQueryTypes {}
  interface StorefrontMutations extends GeneratedMutationTypes {}
}
