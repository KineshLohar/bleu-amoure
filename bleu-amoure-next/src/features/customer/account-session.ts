import "server-only";

import { cookies } from "next/headers";
import {
  getIronSession,
  type SessionOptions,
} from "iron-session";

import type {
  CustomerSession,
  CustomerSessionData,
} from "./customer.types";
import { CustomerAccountApiError, refreshCustomerAccessToken } from "@/lib/shopify/customer-account-client";

const sessionSecret = process.env.CUSTOMER_SESSION_SECRET;

if (!sessionSecret) {
  throw new Error("Missing CUSTOMER_SESSION_SECRET");
}

const sessionOptions: SessionOptions = {
  password:
    process.env.CUSTOMER_SESSION_SECRET!,
  cookieName:
    "bleu-amoure-customer-session",
  cookieOptions: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  },
};

type SessionData = {
  customer?: CustomerSession;
};

const TOKEN_REFRESH_BUFFER_MS = 60_000;

export async function getCustomerSession() {
  const cookieStore = await cookies();

  return getIronSession<SessionData>(
    cookieStore,
    sessionOptions,
  );
}

export async function createCustomerSession(
  session: CustomerSession,
) {
  const customerSession =
    await getCustomerSession();

  customerSession.customer = session;

  await customerSession.save();
}

async function refreshCustomerSession(
  session: CustomerSession,
): Promise<CustomerSession> {
  try {
    const tokens =
      await refreshCustomerAccessToken(
        session.refreshToken,
      );

    const refreshedSession: CustomerSession = {
      accessToken: tokens.access_token,

      refreshToken:
        tokens.refresh_token ||
        session.refreshToken,

      idToken:
        tokens.id_token ||
        session.idToken,

      expiresAt:
        Date.now() +
        tokens.expires_in * 1000,
    };

    await createCustomerSession(
      refreshedSession,
    );

    return refreshedSession;
  } catch {
    await destroyCustomerSession();

    throw new Error(
      "CUSTOMER_NOT_AUTHENTICATED",
    );
  }
}

export async function getAuthenticatedSession(): Promise<CustomerSession | null> {
  const customerSession =
    await getCustomerSession();

  const session =
    customerSession.customer;

  if (!session) {
    return null;
  }

  const shouldRefresh =
    session.expiresAt <=
    Date.now() + TOKEN_REFRESH_BUFFER_MS;

  if (!shouldRefresh) {
    return session;
  }

  try {
    return await refreshCustomerSession(
      session,
    );
  } catch {
    return null;
  }
}

export async function getCustomerSessionState(): Promise<CustomerSessionData> {
  const session =
    await getAuthenticatedSession();

  return {
    authenticated: Boolean(session),
    session,
  };
}

export async function requireCustomerSession(): Promise<CustomerSession> {
  const session =
    await getAuthenticatedSession();

  if (!session) {
    throw new Error(
      "CUSTOMER_NOT_AUTHENTICATED",
    );
  }

  return session;
}

export async function destroyCustomerSession() {
  const customerSession =
    await getCustomerSession();

  customerSession.destroy();
}

export async function withCustomerAccessToken<T>(
  operation: (
    accessToken: string,
  ) => Promise<T>,
): Promise<T> {
  const session =
    await getAuthenticatedSession();

  if (!session) {
    throw new Error(
      "CUSTOMER_NOT_AUTHENTICATED",
    );
  }

  try {
    return await operation(
      session.accessToken,
    );
  } catch (error) {
    if (
      !(
        error instanceof
        CustomerAccountApiError
      ) ||
      error.status !== 401
    ) {
      throw error;
    }

    const refreshedSession =
      await refreshCustomerSession(
        session,
      );

    try {
      return await operation(
        refreshedSession.accessToken,
      );
    } catch (retryError) {
      if (
        retryError instanceof
          CustomerAccountApiError &&
        retryError.status === 401
      ) {
        await destroyCustomerSession();

        throw new Error(
          "CUSTOMER_NOT_AUTHENTICATED",
        );
      }

      throw retryError;
    }
  }
}