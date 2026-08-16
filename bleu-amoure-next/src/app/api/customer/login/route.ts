import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";

import {
  discoverCustomerAccount,
} from "@/lib/shopify/customer-account-client";

import {
  generateCodeChallenge,
  generateCodeVerifier,
} from "@/lib/shopify/pkce";

export async function GET() {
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

  const codeVerifier =
    generateCodeVerifier();

  const codeChallenge =
    generateCodeChallenge(
      codeVerifier,
    );

  const url = new URL(
    config.authorization_endpoint,
  );

  url.searchParams.set(
    "scope",
    "openid email customer-account-api:full",
  );

  url.searchParams.set(
    "client_id",
    clientId,
  );

  url.searchParams.set(
    "response_type",
    "code",
  );

  url.searchParams.set(
    "redirect_uri",
    redirectUri,
  );

  url.searchParams.set(
    "state",
    state,
  );

  url.searchParams.set(
    "nonce",
    nonce,
  );

  url.searchParams.set(
    "code_challenge",
    codeChallenge,
  );

  url.searchParams.set(
    "code_challenge_method",
    "S256",
  );

  const response =
    NextResponse.redirect(url);

  response.cookies.set(
    "bleu_amoure_customer_oauth_state",
    state,
    {
      httpOnly: true,
      secure:
        process.env.NODE_ENV ===
        "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 10,
    },
  );

  response.cookies.set(
    "bleu_amoure_customer_oauth_nonce",
    nonce,
    {
      httpOnly: true,
      secure:
        process.env.NODE_ENV ===
        "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 10,
    },
  );

  response.cookies.set(
    "bleu_amoure_customer_oauth_verifier",
    codeVerifier,
    {
      httpOnly: true,
      secure:
        process.env.NODE_ENV ===
        "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 10,
    },
  );

  return response;
}