import { NextResponse } from "next/server";

import {
  logoutCustomer,
} from "@/lib/shopify/customer-account-client";

import {
  getAuthenticatedSession,
  destroyCustomerSession,
} from "@/features/customer/account-session";

export async function GET(
  request: Request,
) {
  const session =
    await getAuthenticatedSession();

  const homeUrl =
    new URL("/", request.url);

  if (!session) {
    return NextResponse.redirect(
      homeUrl,
    );
  }

  const logoutUrl =
    await logoutCustomer(
      session.idToken,
      homeUrl.toString(),
    );

  await destroyCustomerSession();

  return NextResponse.redirect(
    logoutUrl,
  );
}