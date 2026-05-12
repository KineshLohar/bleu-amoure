/**
 * CUSTOMER REPOSITORY — Bleu Amoure
 *
 * Raw customer data access layer.
 * Server-only.
 *
 * Responsibilities:
 * - fetch customer profile
 * - fetch dashboard
 * - fetch orders
 * - fetch addresses
 * - update customer
 * - address CRUD
 *
 * NO business orchestration here.
 */

import type {HydrogenAppContext} from '~/lib/context';

import {
  CUSTOMER_FULL_QUERY,
  CUSTOMER_PROFILE_QUERY,
  CUSTOMER_ORDERS_QUERY,
  CUSTOMER_ADDRESSES_QUERY,
} from '~/graphql/customer-queries';

import {
  CUSTOMER_UPDATE_MUTATION,
  ADDRESS_CREATE_MUTATION,
  ADDRESS_UPDATE_MUTATION,
  ADDRESS_DELETE_MUTATION,
  ADDRESS_SET_DEFAULT_MUTATION,
} from '~/graphql/customer-mutations';

import {
  executeShopifyQuery,
  executeShopifyMutation,
} from '~/lib/infrastructure/shopify-client.server';

import {
  mapShopifyUserErrors,
} from '~/lib/infrastructure/error-mapper.server';

import {
  CustomerNotFoundError,
} from './customer.errors';

import type {
  CustomerProfileUpdateInput,
  AddressCreateInput,
  AddressUpdateInput,
} from './customer.types';




interface CustomerDashboardResponse {
    customer: {
      id: string;
      firstName?: string | null;
      lastName?: string | null;
      email: string;
      phone?: string | null;
      acceptsMarketing?: boolean;
      createdAt?: string;
      defaultAddress?: unknown;
      orders?: unknown;
    } | null;
  }
  
  interface CustomerProfileResponse {
    customer: {
      id: string;
      email: string;
      firstName?: string | null;
      lastName?: string | null;
      phone?: string | null;
      acceptsMarketing?: boolean;
      createdAt?: string;
    } | null;
  }
  
  interface CustomerOrdersResponse {
    customer: {
      orders: unknown;
    } | null;
  }
  
  interface CustomerAddressesResponse {
    customer: {
      id: string;
      defaultAddress?: unknown;
      addresses?: unknown;
    } | null;
  }
  
  interface CustomerUpdateResponse {
    customerUpdate?: {
      customer?: unknown;
      customerUserErrors?: Array<{
        code?: string;
        field?: string[];
        message: string;
      }>;
    };
  }
  
  interface AddressCreateResponse {
    customerAddressCreate?: {
      customerAddress?: unknown;
      customerUserErrors?: Array<{
        code?: string;
        field?: string[];
        message: string;
      }>;
    };
  }
  
  interface AddressUpdateResponse {
    customerAddressUpdate?: {
      customerAddress?: unknown;
      customerUserErrors?: Array<{
        code?: string;
        field?: string[];
        message: string;
      }>;
    };
  }
  
  interface AddressDeleteResponse {
    customerAddressDelete?: {
      deletedCustomerAddressId?: string;
      customerUserErrors?: Array<{
        code?: string;
        field?: string[];
        message: string;
      }>;
    };
  }
  
  interface DefaultAddressResponse {
    customerDefaultAddressUpdate?: {
      customer?: unknown;
      customerUserErrors?: Array<{
        code?: string;
        field?: string[];
        message: string;
      }>;
    };
  }




/* -------------------------------------------------------------------------- */
/* Dashboard                                                                  */
/* -------------------------------------------------------------------------- */

export async function fetchCustomerDashboard(
  context: HydrogenAppContext,
  customerAccessToken: string,
) {
  const result = await executeShopifyQuery<CustomerDashboardResponse>(
    context,
    CUSTOMER_FULL_QUERY,
    {
      customerAccessToken,
    },
    {
      operation: 'customer_dashboard_fetch',
    },
  );

  if (!result?.customer) {
    throw new CustomerNotFoundError();
  }

  return result.customer;
}

/* -------------------------------------------------------------------------- */
/* Profile                                                                    */
/* -------------------------------------------------------------------------- */

export async function fetchCustomerProfile(
  context: HydrogenAppContext,
  customerAccessToken: string,
) {
  const result = await executeShopifyQuery<CustomerProfileResponse>(
    context,
    CUSTOMER_PROFILE_QUERY,
    {
      customerAccessToken,
    },
    {
      operation: 'customer_profile_fetch',
    },
  );

  if (!result?.customer) {
    throw new CustomerNotFoundError();
  }

  return result.customer;
}

/* -------------------------------------------------------------------------- */
/* Orders                                                                     */
/* -------------------------------------------------------------------------- */

export async function fetchCustomerOrders(
  context: HydrogenAppContext,
  customerAccessToken: string,
  first = 10,
  after?: string,
) {
  const result = await executeShopifyQuery<CustomerOrdersResponse>(
    context,
    CUSTOMER_ORDERS_QUERY,
    {
      customerAccessToken,
      first,
      after,
    },
    {
      operation: 'customer_orders_fetch',
    },
  );

  if (!result?.customer) {
    throw new CustomerNotFoundError();
  }

  return result.customer.orders;
}

/* -------------------------------------------------------------------------- */
/* Addresses                                                                  */
/* -------------------------------------------------------------------------- */

export async function fetchCustomerAddresses(
  context: HydrogenAppContext,
  customerAccessToken: string,
) {
  const result = await executeShopifyQuery<CustomerAddressesResponse>(
    context,
    CUSTOMER_ADDRESSES_QUERY,
    {
      customerAccessToken,
    },
    {
      operation: 'customer_addresses_fetch',
    },
  );

  if (!result?.customer) {
    throw new CustomerNotFoundError();
  }

  return result.customer;
}

/* -------------------------------------------------------------------------- */
/* Update profile                                                             */
/* -------------------------------------------------------------------------- */

export async function updateCustomerProfileRecord(
  context: HydrogenAppContext,
  customerAccessToken: string,
  customer: CustomerProfileUpdateInput,
) {
  const result = await executeShopifyMutation<CustomerUpdateResponse>(
    context,
    CUSTOMER_UPDATE_MUTATION,
    {
      customerAccessToken,
      customer,
    },
    {
      operation: 'customer_profile_update',
    },
  );

  mapShopifyUserErrors(
    result.customerUpdate?.customerUserErrors,
  );

  if (!result.customerUpdate?.customer) {
    throw new CustomerNotFoundError();
  }

  return result.customerUpdate.customer;
}

/* -------------------------------------------------------------------------- */
/* Address create                                                             */
/* -------------------------------------------------------------------------- */

export async function createCustomerAddressRecord(
  context: HydrogenAppContext,
  customerAccessToken: string,
  address: AddressCreateInput,
) {
  const result = await executeShopifyMutation<AddressCreateResponse>(
    context,
    ADDRESS_CREATE_MUTATION,
    {
      customerAccessToken,
      address,
    },
    {
      operation: 'customer_address_create',
    },
  );

  mapShopifyUserErrors(
    result.customerAddressCreate?.customerUserErrors,
  );

  return result.customerAddressCreate?.customerAddress;
}

/* -------------------------------------------------------------------------- */
/* Address update                                                             */
/* -------------------------------------------------------------------------- */

export async function updateCustomerAddressRecord(
  context: HydrogenAppContext,
  customerAccessToken: string,
  address: AddressUpdateInput,
) {
  const result = await executeShopifyMutation<AddressUpdateResponse>(
    context,
    ADDRESS_UPDATE_MUTATION,
    {
      customerAccessToken,
      id: address.id,
      address: {
        firstName: address.firstName,
        lastName: address.lastName,
        address1: address.address1,
        address2: address.address2,
        city: address.city,
        province: address.province,
        country: address.country,
        zip: address.zip,
        phone: address.phone,
      },
    },
    {
      operation: 'customer_address_update',
    },
  );

  mapShopifyUserErrors(
    result.customerAddressUpdate?.customerUserErrors,
  );

  return result.customerAddressUpdate?.customerAddress;
}

/* -------------------------------------------------------------------------- */
/* Address delete                                                             */
/* -------------------------------------------------------------------------- */

export async function deleteCustomerAddressRecord(
  context: HydrogenAppContext,
  customerAccessToken: string,
  addressId: string,
) {
  const result = await executeShopifyMutation<AddressDeleteResponse>(
    context,
    ADDRESS_DELETE_MUTATION,
    {
      customerAccessToken,
      id: addressId,
    },
    {
      operation: 'customer_address_delete',
    },
  );

  mapShopifyUserErrors(
    result.customerAddressDelete?.customerUserErrors,
  );

  return result.customerAddressDelete;
}

/* -------------------------------------------------------------------------- */
/* Default address                                                            */
/* -------------------------------------------------------------------------- */

export async function setDefaultCustomerAddressRecord(
  context: HydrogenAppContext,
  customerAccessToken: string,
  addressId: string,
) {
  const result = await executeShopifyMutation<DefaultAddressResponse>(
    context,
    ADDRESS_SET_DEFAULT_MUTATION,
    {
      customerAccessToken,
      addressId,
    },
    {
      operation: 'customer_address_default_set',
    },
  );

  mapShopifyUserErrors(
    result.customerDefaultAddressUpdate?.customerUserErrors,
  );

  return result.customerDefaultAddressUpdate?.customer;
}