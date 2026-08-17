import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import {
  exchangeAuthorizationCode,
  getIdTokenNonce,
} from "@/lib/shopify/customer-account-client";

import { createCustomerSession } from "@/features/customer/account-session";

export async function GET(request: Request) {
  const url = new URL(request.url);

  const code = url.searchParams.get("code");

  const state = url.searchParams.get("state");

  if (!code || !state) {
    return NextResponse.json(
      {
        error: "Missing OAuth callback parameters",
      },
      { status: 400 },
    );
  }

  const cookieStore = await cookies();

  const storedState = cookieStore.get(
    "bleu_amoure_customer_oauth_state",
  )?.value;

  const codeVerifier = cookieStore.get(
    "bleu_amoure_customer_oauth_verifier",
  )?.value;

  const locale =
    cookieStore.get("bleu_amoure_customer_oauth_locale")?.value ?? "en-in";

  if (!storedState) {
    return NextResponse.json(
      {
        error: "Missing OAuth state cookie",
      },
      { status: 400 },
    );
  }

  if (state !== storedState) {
    return NextResponse.json(
      {
        error: "Invalid OAuth state",
      },
      { status: 400 },
    );
  }

  if (!codeVerifier) {
    return NextResponse.json(
      {
        error: "Missing OAuth code verifier",
      },
      { status: 400 },
    );
  }

  const storedNonce = cookieStore.get(
    "bleu_amoure_customer_oauth_nonce",
  )?.value;

  if (!storedNonce) {
    return NextResponse.json(
      {
        error: "Missing OAuth nonce",
      },
      {
        status: 400,
      },
    );
  }

  const tokens = await exchangeAuthorizationCode(code, codeVerifier);

  if (!tokens.id_token) {
    return NextResponse.json(
      {
        error: "Missing ID token from Shopify",
      },
      {
        status: 400,
      },
    );
  }

  const idTokenNonce = getIdTokenNonce(tokens.id_token);

  if (!idTokenNonce || idTokenNonce !== storedNonce) {
    return NextResponse.json(
      {
        error: "Invalid OAuth nonce",
      },
      {
        status: 400,
      },
    );
  }
  await createCustomerSession({
    accessToken: tokens.access_token,

    refreshToken: tokens.refresh_token,

    idToken: tokens.id_token,

    expiresAt: Date.now() + tokens.expires_in * 1000,
  });

  const postLoginUrl =
    process.env.SHOPIFY_CUSTOMER_ACCOUNT_POST_LOGIN_REDIRECT_URI;

  if (!postLoginUrl) {
    throw new Error("Missing SHOPIFY_CUSTOMER_ACCOUNT_POST_LOGIN_REDIRECT_URI");
  }

  const response = NextResponse.redirect(new URL(`/${locale}/account/profile`,postLoginUrl));

  response.cookies.delete("bleu_amoure_customer_oauth_state");

  response.cookies.delete("bleu_amoure_customer_oauth_nonce");

  response.cookies.delete("bleu_amoure_customer_oauth_verifier");
  response.cookies.delete("bleu_amoure_customer_oauth_locale");
  return response;
}
