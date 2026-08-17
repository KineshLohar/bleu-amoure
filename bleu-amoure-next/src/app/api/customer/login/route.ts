import {NextResponse} from "next/server";
import {randomBytes} from "node:crypto";

import {
  discoverCustomerAccount,
} from "@/lib/shopify/customer-account-client";

export async function GET(
  request: Request,
) {
  const config =
    await discoverCustomerAccount();

  const clientId =
    process.env
      .SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID;

  const redirectUri =
    process.env
      .SHOPIFY_CUSTOMER_ACCOUNT_REDIRECT_URI;

  if (!clientId) {
    throw new Error(
      "Missing SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID",
    );
  }

  if (!redirectUri) {
    throw new Error(
      "Missing SHOPIFY_CUSTOMER_ACCOUNT_REDIRECT_URI",
    );
  }

  const state =
    randomBytes(32).toString("hex");

  const nonce =
    randomBytes(32).toString("hex");

  /*
   * IMPORTANT:
   *
   * Your exchangeAuthorizationCode()
   * expects the original PKCE verifier.
   *
   * Generate it here and store it in the
   * browser session cookie.
   */
  const codeVerifier =
    randomBytes(32).toString("base64url");

  /*
   * You need the SHA-256 base64url encoded
   * challenge corresponding to codeVerifier.
   */
  const codeChallenge =
    await createCodeChallenge(
      codeVerifier,
    );

  const authorizationUrl =
    new URL(
      config.authorization_endpoint,
    );

  authorizationUrl.searchParams.set(
    "scope",
    "openid email customer-account-api:full",
  );

  authorizationUrl.searchParams.set(
    "client_id",
    clientId,
  );

  authorizationUrl.searchParams.set(
    "response_type",
    "code",
  );

  authorizationUrl.searchParams.set(
    "redirect_uri",
    redirectUri,
  );

  authorizationUrl.searchParams.set(
    "state",
    state,
  );

  authorizationUrl.searchParams.set(
    "nonce",
    nonce,
  );

  authorizationUrl.searchParams.set(
    "code_challenge",
    codeChallenge,
  );

  authorizationUrl.searchParams.set(
    "code_challenge_method",
    "S256",
  );

  const response =
    NextResponse.redirect(
      authorizationUrl,
    );

  const isProduction =
    process.env.NODE_ENV ===
    "production";

  const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 10,
  };

  response.cookies.set(
    "bleu_amoure_customer_oauth_state",
    state,
    cookieOptions,
  );

  response.cookies.set(
    "bleu_amoure_customer_oauth_nonce",
    nonce,
    cookieOptions,
  );

  response.cookies.set(
    "bleu_amoure_customer_oauth_verifier",
    codeVerifier,
    cookieOptions,
  );

  return response;
}

async function createCodeChallenge(
  verifier: string,
) {
  const data =
    new TextEncoder().encode(
      verifier,
    );

  const digest =
    await crypto.subtle.digest(
      "SHA-256",
      data,
    );

  return Buffer.from(digest)
    .toString("base64url");
}