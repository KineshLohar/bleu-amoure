import "server-only";

import { storefrontMutation } from "@/lib/shopify/storefront.server";
import { CUSTOMER_EMAIL_MARKETING_SUBSCRIBE_MUTATION } from "@/features/newsletter/customer-email-marketing-subscribe.mutation";

export type NewsletterResult =
  | {
      success: true;
      message: string;
    }
  | {
      success: false;
      message: string;
    };

type ShopifyNewsletterResponse = {
  customerEmailMarketingSubscribe: {
    customer: {
      id: string;
    } | null;

    customerUserErrors: Array<{
      field: string[];
      message: string;
      code: string | null;
    }>;
  };
};


export async function subscribeToNewsletter(
  _prevState: NewsletterResult | null,
  formData: FormData,
): Promise<NewsletterResult> {
  const email = String(formData.get("email") ?? "");

  const consent = formData.get("consent") === "true";

  if (!consent) {
    return {
      success: false,
      message: "Please agree to receive marketing emails.",
    };
  }
  
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail) {
    return {
      success: false,
      message: "Please enter your email address.",
    };
  }

  const data = await storefrontMutation<NewsletterResponse>(
    CUSTOMER_EMAIL_MARKETING_SUBSCRIBE_MUTATION,
    {
      email: normalizedEmail,
    },
  );

  const result = data.customerEmailMarketingSubscribe;

  if (result.customerUserErrors.length > 0) {
    return {
      success: false,
      message: result.customerUserErrors[0].message,
    };
  }

  return {
    success: true,
    message: "You are in the circle now.",
  };
}

type NewsletterResponse = ShopifyNewsletterResponse;
