/**
 * CUSTOMER SERVICE — Bleu Amoure
 *
 * Customer business orchestration layer.
 * Server-only.
 */


import {
  requireCustomerAccessToken,
} from '~/lib/auth/customer-session.server';

import {
  parseCustomerProfileInput,
  parseAddressCreateInput,
  parseAddressUpdateInput,
} from './customer.validation';

import {
  logInfo,
} from '~/lib/infrastructure/logger.server';

import {
  captureException,
} from '~/lib/infrastructure/monitoring.server';

import {
  AddressOperationError,
  CustomerNotFoundError,
} from './customer.errors';

import {
  fetchCustomerDashboard,
  fetchCustomerProfile,
  fetchCustomerOrders,
  fetchCustomerAddresses,
  updateCustomerProfileRecord,
  createCustomerAddressRecord,
  updateCustomerAddressRecord,
  deleteCustomerAddressRecord,
  setDefaultCustomerAddressRecord,
  fetchCustomerOrderById,
} from './customer.repository.server';

import type {
  CustomerProfileUpdateInput,
  AddressCreateInput,
  AddressUpdateInput,
} from './customer.types';
import type { RouteContext } from '../types/route-context';

/* -------------------------------------------------------------------------- */
/* Dashboard                                                                  */
/* -------------------------------------------------------------------------- */

export async function getCustomerDashboard(
  context: RouteContext,
) {
  const customerAccessToken =
    requireCustomerAccessToken(context);

  try {
    logInfo('Customer dashboard fetch started', {
      operation: 'customer_dashboard',
    });

    const dashboard =
      await fetchCustomerDashboard(
        context,
        customerAccessToken,
      );

    logInfo('Customer dashboard fetch successful', {
      operation: 'customer_dashboard',
    });

    return dashboard;
  } catch (error) {
    captureException(error, {
      metadata: {
        operation: 'customer_dashboard',
      },
    });

    throw error;
  }
}

/* -------------------------------------------------------------------------- */
/* Profile                                                                    */
/* -------------------------------------------------------------------------- */

export async function getCustomerProfile(
  context: RouteContext,
) {
  const customerAccessToken =
    requireCustomerAccessToken(context);

  try {
    return await fetchCustomerProfile(
      context,
      customerAccessToken,
    );
  } catch (error) {
    captureException(error, {
      metadata: {
        operation: 'customer_profile',
      },
    });

    throw error;
  }
}

export async function updateCustomerProfile(
  context: RouteContext,
  payload: unknown,
) {
  const customerAccessToken =
    requireCustomerAccessToken(context);

  const customer: CustomerProfileUpdateInput =
    parseCustomerProfileInput(payload);

  try {
    return await updateCustomerProfileRecord(
      context,
      customerAccessToken,
      customer,
    );
  } catch (error) {
    captureException(error, {
      metadata: {
        operation: 'customer_profile_update',
      },
    });

    throw error;
  }
}

/* -------------------------------------------------------------------------- */
/* Orders                                                                     */
/* -------------------------------------------------------------------------- */

export async function getCustomerOrders(
  context: RouteContext,
  first = 10,
  after?: string,
) {
  const customerAccessToken =
    requireCustomerAccessToken(context);

  try {
    return await fetchCustomerOrders(
      context,
      customerAccessToken,
      first,
      after,
    );
  } catch (error) {
    captureException(error, {
      metadata: {
        operation: 'customer_orders',
      },
    });

    throw error;
  }
}

/* -------------------------------------------------------------------------- */
/* Addresses                                                                  */
/* -------------------------------------------------------------------------- */

export async function getCustomerAddresses(
  context: RouteContext,
) {
  const customerAccessToken =
    requireCustomerAccessToken(context);

  try {
    return await fetchCustomerAddresses(
      context,
      customerAccessToken,
    );
  } catch (error) {
    captureException(error, {
      metadata: {
        operation: 'customer_addresses',
      },
    });

    throw error;
  }
}

export async function createCustomerAddress(
  context: RouteContext,
  payload: unknown,
) {
  const customerAccessToken =
    requireCustomerAccessToken(context);

  const address: AddressCreateInput =
    parseAddressCreateInput(payload);

  try {
    const created =
      await createCustomerAddressRecord(
        context,
        customerAccessToken,
        address,
      );

    if (!created) {
      throw new AddressOperationError(
        'Address creation failed',
      );
    }

    return created;
  } catch (error) {
    captureException(error, {
      metadata: {
        operation: 'customer_address_create',
      },
    });

    throw error;
  }
}

export async function updateCustomerAddress(
  context: RouteContext,
  payload: unknown,
) {
  const customerAccessToken =
    requireCustomerAccessToken(context);

  const address: AddressUpdateInput =
    parseAddressUpdateInput(payload);

  try {
    const updated =
      await updateCustomerAddressRecord(
        context,
        customerAccessToken,
        address,
      );

    if (!updated) {
      throw new AddressOperationError(
        'Address update failed',
      );
    }

    return updated;
  } catch (error) {
    captureException(error, {
      metadata: {
        operation: 'customer_address_update',
      },
    });

    throw error;
  }
}

export async function deleteCustomerAddress(
  context: RouteContext,
  addressId: string,
) {
  const customerAccessToken =
    requireCustomerAccessToken(context);

  try {
    return await deleteCustomerAddressRecord(
      context,
      customerAccessToken,
      addressId,
    );
  } catch (error) {
    captureException(error, {
      metadata: {
        operation: 'customer_address_delete',
      },
    });

    throw error;
  }
}

export async function setDefaultCustomerAddress(
  context: RouteContext,
  addressId: string,
) {
  const customerAccessToken =
    requireCustomerAccessToken(context);

  try {
    return await setDefaultCustomerAddressRecord(
      context,
      customerAccessToken,
      addressId,
    );
  } catch (error) {
    captureException(error, {
      metadata: {
        operation: 'customer_address_default',
      },
    });

    throw error;
  }
}

export async function getCustomerOrderById(
  context: RouteContext,
  orderId: string,
) {
  const customerAccessToken =
    requireCustomerAccessToken(context);

  const order =
    await fetchCustomerOrderById(
      context,
      customerAccessToken,
      orderId,
    );

  if (!order) {
    throw new CustomerNotFoundError({
      details: {
        reason: 'order_not_found',
        orderId,
      },
    });
  }

  return order;
}