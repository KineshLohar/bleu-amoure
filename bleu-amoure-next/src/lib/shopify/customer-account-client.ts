import type {
  CustomerAccountApiDiscovery,
  CustomerAccountDiscovery,
  CustomerTokenResponse,
} from "@/features/customer/customer.types";

const shopDomain =
  process.env.SHOPIFY_STORE_DOMAIN;

const clientId =
  process.env
    .SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID as string;

const clientSecret =
  process.env
    .SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_SECRET;

if (!shopDomain) {
  throw new Error(
    "Missing SHOPIFY_STORE_DOMAIN",
  );
}

if (!clientId) {
  throw new Error(
    "Missing SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID",
  );
}

if (!clientSecret) {
  throw new Error(
    "Missing SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_SECRET",
  );
}

/* -------------------------------------------------------------------------- */
/* Errors                                                                     */
/* -------------------------------------------------------------------------- */

export class CustomerAccountApiError
  extends Error
{
  readonly status: number;

  readonly errors: unknown;

  constructor(
    message: string,
    status: number,
    errors?: unknown,
  ) {
    super(message);

    this.name =
      "CustomerAccountApiError";

    this.status = status;

    this.errors = errors;
  }
}

/* -------------------------------------------------------------------------- */
/* Discovery                                                                  */
/* -------------------------------------------------------------------------- */

export async function discoverCustomerAccount(): Promise<CustomerAccountDiscovery> {
  const response =
    await fetch(
      `${shopDomain}/.well-known/openid-configuration`,
      {
        cache: "no-store",
      },
    );

  if (!response.ok) {
    const text =
      await response.text();

    throw new Error(
      `Failed to discover Shopify customer authentication endpoints: ${response.status} ${text}`,
    );
  }

  return response.json();
}

export async function discoverCustomerAccountApi(): Promise<CustomerAccountApiDiscovery> {
  const response =
    await fetch(
      `${shopDomain}/.well-known/customer-account-api`,
      {
        cache: "no-store",
      },
    );

  if (!response.ok) {
    const text =
      await response.text();

    throw new Error(
      `Failed to discover Shopify Customer Account API endpoint: ${response.status} ${text}`,
    );
  }

  return response.json();
}

/* -------------------------------------------------------------------------- */
/* OAuth                                                                       */
/* -------------------------------------------------------------------------- */

export async function exchangeAuthorizationCode(
  code: string,
  codeVerifier: string,
): Promise<CustomerTokenResponse> {
  const config =
    await discoverCustomerAccount();

  const configuredClientId =
    process.env
      .SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID;

  const redirectUri =
    process.env
      .SHOPIFY_CUSTOMER_ACCOUNT_REDIRECT_URI;

  if (!configuredClientId) {
    throw new Error(
      "Missing SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID",
    );
  }

  if (!redirectUri) {
    throw new Error(
      "Missing SHOPIFY_CUSTOMER_ACCOUNT_REDIRECT_URI",
    );
  }

  const body =
    new URLSearchParams();

  body.set(
    "grant_type",
    "authorization_code",
  );

  body.set(
    "client_id",
    configuredClientId,
  );

  body.set(
    "redirect_uri",
    redirectUri,
  );

  body.set(
    "code",
    code,
  );

  body.set(
    "code_verifier",
    codeVerifier,
  );

  const response =
    await fetch(
      config.token_endpoint,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/x-www-form-urlencoded",
        },
        body,
        cache: "no-store",
      },
    );

  if (!response.ok) {
    const text =
      await response.text();

    throw new Error(
      `Shopify customer token exchange failed: ${response.status} ${text}`,
    );
  }

  return response.json();
}

export async function refreshCustomerAccessToken(
  refreshToken: string,
): Promise<CustomerTokenResponse> {
  const config =
    await discoverCustomerAccount();

  const body =
    new URLSearchParams();

  body.set(
    "grant_type",
    "refresh_token",
  );

  body.set(
    "client_id",
    clientId,
  );

  body.set(
    "refresh_token",
    refreshToken,
  );

  const credentials =
    Buffer.from(
      `${clientId}:${clientSecret}`,
    ).toString("base64");

  const response =
    await fetch(
      config.token_endpoint,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/x-www-form-urlencoded",
          Authorization:
            `Basic ${credentials}`,
        },
        body,
        cache: "no-store",
      },
    );

  if (!response.ok) {
    const text =
      await response.text();

    throw new Error(
      `Shopify customer token refresh failed: ${response.status} ${text}`,
    );
  }

  return response.json();
}

/* -------------------------------------------------------------------------- */
/* Logout                                                                      */
/* -------------------------------------------------------------------------- */

export async function logoutCustomer(
  idToken: string,
  postLogoutRedirectUri: string,
) {
  const config =
    await discoverCustomerAccount();

  const url =
    new URL(
      config.end_session_endpoint,
    );

  url.searchParams.set(
    "id_token_hint",
    idToken,
  );

  url.searchParams.set(
    "post_logout_redirect_uri",
    postLogoutRedirectUri,
  );

  return url.toString();
}

/* -------------------------------------------------------------------------- */
/* Customer Account GraphQL                                                   */
/* -------------------------------------------------------------------------- */

export async function customerAccountQuery<T>(
  accessToken: string,
  query: string,
  variables?: Record<
    string,
    unknown
  >,
): Promise<T> {
  const config =
    await discoverCustomerAccountApi();

  const response =
    await fetch(
      config.graphql_api,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",

          Authorization:
            accessToken,
        },

        body: JSON.stringify({
          query,
          variables,
        }),

        cache: "no-store",
      },
    );

  const text =
    await response.text();

  let result: {
    data?: T;

    errors?: Array<{
      message?: string;
      path?: string[];
      extensions?: unknown;
    }>;
  };

  try {
    result =
      JSON.parse(text);
  } catch {
    throw new CustomerAccountApiError(
      `Customer Account API returned invalid JSON: ${text}`,
      response.status,
    );
  }

  if (!response.ok) {
    const message =
      result.errors
        ?.map(
          (error) =>
            error.message ??
            "Unknown GraphQL error",
        )
        .join("\n") ??
      text;

    throw new CustomerAccountApiError(
      `Customer Account API request failed: ${response.status}: ${message}`,
      response.status,
      result.errors,
    );
  }

  if (result.errors?.length) {
    const message =
      result.errors
        .map(
          (error) =>
            error.message ??
            "Unknown GraphQL error",
        )
        .join("\n");

    throw new CustomerAccountApiError(
      message,
      response.status,
      result.errors,
    );
  }

  if (!result.data) {
    throw new CustomerAccountApiError(
      "Customer Account API returned no data.",
      response.status,
    );
  }

  return result.data;
}

export function getIdTokenNonce(
  idToken: string,
): string | null {
  try {
    const parts =
      idToken.split(".");

    if (parts.length !== 3) {
      return null;
    }

    const payload =
      JSON.parse(
        Buffer.from(
          parts[1],
          "base64url",
        ).toString("utf8"),
      );

    return typeof payload.nonce === "string"
      ? payload.nonce
      : null;
  } catch {
    return null;
  }
}