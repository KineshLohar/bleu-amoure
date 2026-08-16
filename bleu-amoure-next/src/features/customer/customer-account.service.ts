import "server-only";

import {
  customerAccountQuery,
  refreshCustomerAccessToken,
} from "@/lib/shopify/customer-account-client";

import {
  createCustomerSession,
  getAuthenticatedSession,
} from "./account-session";

import type {
  CustomerSession,
} from "./customer.types";

const CUSTOMER_QUERY = `#graphql
  query Customer {
    customer {
      id
      displayName
      firstName
      lastName
      emailAddress {
        emailAddress
      }
    }
  }
`;

type CustomerResponse = {
  customer: {
    id: string;
    displayName: string;
    firstName: string | null;
    lastName: string | null;
    emailAddress: {
      emailAddress: string;
    } | null;
  } | null;
};

async function getValidSession(): Promise<CustomerSession | null> {
  const session =
    await getAuthenticatedSession();

  if (!session) {
    return null;
  }

  if (
    Date.now() <
    session.expiresAt
  ) {
    return session;
  }

  try {
    const refreshed =
      await refreshCustomerAccessToken(
        session.refreshToken,
      );

    const updatedSession: CustomerSession = {
      accessToken:
        refreshed.access_token,
      refreshToken:
        refreshed.refresh_token,
      idToken:
        refreshed.id_token,
      expiresAt:
        Date.now() +
        refreshed.expires_in * 1000,
    };

    await createCustomerSession(
      updatedSession,
    );

    return updatedSession;
  } catch {
    return null;
  }
}

export async function getCurrentCustomer() {
  const session =
    await getValidSession();

  if (!session) {
    return null;
  }

  const data =
    await customerAccountQuery<CustomerResponse>(
      session.accessToken,
      CUSTOMER_QUERY,
    );

  return data.customer;
}

export async function requireCurrentCustomer() {
  const customer =
    await getCurrentCustomer();

  if (!customer) {
    throw new Error(
      "CUSTOMER_NOT_AUTHENTICATED",
    );
  }

  return customer;
}