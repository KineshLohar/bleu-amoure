import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import {
  exchangeAuthorizationCode,
} from "@/lib/shopify/customer-account-client";

import {
  createCustomerSession,
} from "@/features/customer/account-session";

export async function GET(
  request: Request,
) {
  const url =
    new URL(request.url);

  const code =
    url.searchParams.get("code");

  const state =
    url.searchParams.get("state");

  if (!code || !state) {
    return NextResponse.json(
      {
        error:
          "Missing OAuth callback parameters",
      },
      { status: 400 },
    );
  }

  const cookieStore =
    await cookies();

  const storedState =
    cookieStore.get(
      "bleu_amoure_customer_oauth_state",
    )?.value;

  const codeVerifier =
    cookieStore.get(
      "bleu_amoure_customer_oauth_verifier",
    )?.value;

  if (
    !storedState ||
    state !== storedState
  ) {
    return NextResponse.json(
      {
        error:
          "Invalid OAuth state",
      },
      { status: 400 },
    );
  }

  if (!codeVerifier) {
    return NextResponse.json(
      {
        error:
          "Missing OAuth code verifier",
      },
      { status: 400 },
    );
  }

  const tokens =
    await exchangeAuthorizationCode(
      code,
      codeVerifier,
    );

  await createCustomerSession({
    accessToken:
      tokens.access_token,

    refreshToken:
      tokens.refresh_token,

    idToken:
      tokens.id_token,

    expiresAt:
      Date.now() +
      tokens.expires_in * 1000,
  });

  const response =
    NextResponse.redirect(
      new URL(
        "/account",
        url.origin,
      ),
    );

  response.cookies.delete(
    "bleu_amoure_customer_oauth_state",
  );

  response.cookies.delete(
    "bleu_amoure_customer_oauth_nonce",
  );

  response.cookies.delete(
    "bleu_amoure_customer_oauth_verifier",
  );

  return response;
}