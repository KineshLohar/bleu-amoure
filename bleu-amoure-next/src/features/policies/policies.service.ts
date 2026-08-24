import "server-only";

import {
  storefrontQuery,
} from "@/lib/shopify/storefront.server";

import {
  POLICY_QUERY,
} from "./policies.query";

import type {
  PoliciesQueryResponse,
  PolicyHandle,
  ShopPolicy,
} from "./policies.types";

const POLICY_MAP: Record<
  PolicyHandle,
  keyof PoliciesQueryResponse["shop"]
> = {
  shipping: "shippingPolicy",
  returns: "refundPolicy",
  privacy: "privacyPolicy",
  terms: "termsOfService",
};

export async function getPolicy(
  handle: string,
): Promise<ShopPolicy | null> {
  if (
    handle !== "shipping" &&
    handle !== "returns" &&
    handle !== "privacy" &&
    handle !== "terms"
  ) {
    return null;
  }

  const data =
    await storefrontQuery<PoliciesQueryResponse>(
      POLICY_QUERY,
    );

  return data.shop[
    POLICY_MAP[handle]
  ];
}