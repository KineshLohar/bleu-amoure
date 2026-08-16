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

export async function getAuthenticatedSession(): Promise<CustomerSession | null> {
  const customerSession =
    await getCustomerSession();

  return customerSession.customer ?? null;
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