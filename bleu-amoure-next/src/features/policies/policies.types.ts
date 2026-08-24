export type ShopPolicy = {
    body: string;
    handle: string;
    id: string;
    title: string;
    url: string;
  };
  
  export type Policies = {
    privacyPolicy: ShopPolicy | null;
    shippingPolicy: ShopPolicy | null;
    termsOfService: ShopPolicy | null;
    refundPolicy: ShopPolicy | null;
  };
  
  export type PoliciesQueryResponse = {
    shop: Policies;
  };
  
  export type PolicyHandle =
    | "shipping"
    | "returns"
    | "privacy"
    | "terms";