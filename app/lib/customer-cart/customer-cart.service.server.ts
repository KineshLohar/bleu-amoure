import {
  requireCustomerAccessToken,
} from '~/lib/auth/customer-session.server';

import {
  fetchCustomerProfile,
} from '~/lib/customer/customer.repository.server';

import {
  clearCustomerCartReference,
  getCustomerCartReference,
  saveCustomerCartReference,
} from './customer-cart.repository.server';

import type {
  RouteContext,
} from '~/lib/types/route-context';

async function getCurrentCustomer(
  context: RouteContext,
) {
  const token =
    requireCustomerAccessToken(
      context,
    );

  return fetchCustomerProfile(
    context,
    token,
  );
}

export async function getActiveCustomerCart(
  context: RouteContext,
) {
  const customer =
    await getCurrentCustomer(
      context,
    );

  return getCustomerCartReference(
    context,
    customer.id,
  );
}

export async function saveActiveCustomerCart(
  context: RouteContext,
  cartId: string,
) {
  const customer =
    await getCurrentCustomer(
      context,
    );

  return saveCustomerCartReference(
    context,
    customer.id,
    cartId,
  );
}

export async function clearActiveCustomerCart(
  context: RouteContext,
) {
  const customer =
    await getCurrentCustomer(
      context,
    );

  return clearCustomerCartReference(
    context,
    customer.id,
  );
}
