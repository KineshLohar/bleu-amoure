import { customerAccountQuery } from "@/lib/shopify/customer-account-client";
import { getAuthenticatedSession } from "@/features/customer/account-session";

import type {
  AddressInput,
  CustomerAddress,
  CustomerAddresses,
} from "./address.types";

const ADDRESS_FIELDS = `
  id
  firstName
  lastName
  company
  address1
  address2
  city
  zoneCode
  territoryCode
  zip
  phoneNumber
`;

const CUSTOMER_ADDRESSES_QUERY = `
  query CustomerAddresses {
    customer {
      addresses(first: 50) {
        nodes {
          ${ADDRESS_FIELDS}
        }
      }

      defaultAddress {
        id
      }
    }
  }
`;

const CUSTOMER_ADDRESS_CREATE_MUTATION = `
  mutation CustomerAddressCreate(
    $address: CustomerAddressInput!
    $defaultAddress: Boolean
  ) {
    customerAddressCreate(
      address: $address
      defaultAddress: $defaultAddress
    ) {
      customerAddress {
        ${ADDRESS_FIELDS}
      }

      userErrors {
        field
        message
        code
      }
    }
  }
`;

const CUSTOMER_ADDRESS_UPDATE_MUTATION = `
  mutation CustomerAddressUpdate(
    $addressId: ID!
    $address: CustomerAddressInput
    $defaultAddress: Boolean
  ) {
    customerAddressUpdate(
      addressId: $addressId
      address: $address
      defaultAddress: $defaultAddress
    ) {
      customerAddress {
        ${ADDRESS_FIELDS}
      }

      userErrors {
        field
        message
        code
      }
    }
  }
`;

const CUSTOMER_ADDRESS_DELETE_MUTATION = `
  mutation CustomerAddressDelete(
    $addressId: ID!
  ) {
    customerAddressDelete(
      addressId: $addressId
    ) {
      deletedAddressId

      userErrors {
        field
        message
        code
      }
    }
  }
`;

type CustomerAddressesResponse = {
  customer: {
    addresses: {
      nodes: CustomerAddress[];
    };
    defaultAddress: {
      id: string;
    } | null;
  } | null;
};

type CustomerAddressCreateResponse = {
  customerAddressCreate: {
    customerAddress: CustomerAddress | null;
    userErrors: Array<{
      field: string[] | null;
      message: string;
      code: string | null;
    }>;
  };
};

type CustomerAddressUpdateResponse = {
  customerAddressUpdate: {
    customerAddress: CustomerAddress | null;
    userErrors: Array<{
      field: string[] | null;
      message: string;
      code: string | null;
    }>;
  };
};

type CustomerAddressDeleteResponse = {
  customerAddressDelete: {
    deletedAddressId: string | null;
    userErrors: Array<{
      field: string[] | null;
      message: string;
      code: string | null;
    }>;
  };
};

async function getSession() {
  const session = await getAuthenticatedSession();

  if (!session) {
    throw new Error("CUSTOMER_NOT_AUTHENTICATED");
  }

  return session;
}

function formatUserErrors(
  errors: Array<{
    field: string[] | null;
    message: string;
    code: string | null;
  }>,
) {
  if (!errors.length) {
    return null;
  }

  return errors
    .map((error) => {
      if (error.field?.length) {
        return `${error.field.join(".")}: ${error.message}`;
      }

      return error.message;
    })
    .join("\n");
}

function normalizeAddressInput(input: AddressInput) {
  return {
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    company: input.company?.trim() || undefined,
    address1: input.address1.trim(),
    address2: input.address2?.trim() || undefined,
    city: input.city.trim(),
    zoneCode: input.zoneCode?.trim() || undefined,
    territoryCode: input.territoryCode.trim().toUpperCase(),
    zip: input.zip.trim(),
    phoneNumber: input.phoneNumber?.trim() || undefined,
  };
}

export async function getCustomerAddresses(): Promise<CustomerAddresses> {
  const session = await getSession();

  const data = await customerAccountQuery<CustomerAddressesResponse>(
    session.accessToken,
    CUSTOMER_ADDRESSES_QUERY,
  );

  if (!data.customer) {
    throw new Error("CUSTOMER_NOT_FOUND");
  }

  return {
    addresses: data.customer.addresses.nodes,
    defaultAddressId: data.customer.defaultAddress?.id ?? null,
  };
}

export async function createCustomerAddress(
  input: AddressInput,
): Promise<CustomerAddress> {
  const session = await getSession();

  const data =
    await customerAccountQuery<CustomerAddressCreateResponse>(
      session.accessToken,
      CUSTOMER_ADDRESS_CREATE_MUTATION,
      {
        address: normalizeAddressInput(input),
        defaultAddress: input.defaultAddress === true,
      },
    );

  const errors = formatUserErrors(
    data.customerAddressCreate.userErrors,
  );

  if (errors) {
    throw new Error(errors);
  }

  if (!data.customerAddressCreate.customerAddress) {
    throw new Error("Shopify did not return the created address.");
  }

  return data.customerAddressCreate.customerAddress;
}

export async function updateCustomerAddress(
  id: string,
  input: AddressInput,
): Promise<CustomerAddress> {
  const session = await getSession();

  const data =
    await customerAccountQuery<CustomerAddressUpdateResponse>(
      session.accessToken,
      CUSTOMER_ADDRESS_UPDATE_MUTATION,
      {
        addressId: id,
        address: normalizeAddressInput(input),
        defaultAddress:
          input.defaultAddress === true ? true : undefined,
      },
    );

  const errors = formatUserErrors(
    data.customerAddressUpdate.userErrors,
  );

  if (errors) {
    throw new Error(errors);
  }

  if (!data.customerAddressUpdate.customerAddress) {
    throw new Error("Shopify did not return the updated address.");
  }

  return data.customerAddressUpdate.customerAddress;
}

export async function setDefaultCustomerAddress(
  id: string,
): Promise<CustomerAddress> {
  const session = await getSession();

  const data =
    await customerAccountQuery<CustomerAddressUpdateResponse>(
      session.accessToken,
      CUSTOMER_ADDRESS_UPDATE_MUTATION,
      {
        addressId: id,
        defaultAddress: true,
      },
    );

  const errors = formatUserErrors(
    data.customerAddressUpdate.userErrors,
  );

  if (errors) {
    throw new Error(errors);
  }

  if (!data.customerAddressUpdate.customerAddress) {
    throw new Error("Shopify did not return the updated address.");
  }

  return data.customerAddressUpdate.customerAddress;
}

export async function deleteCustomerAddress(
  id: string,
): Promise<string> {
  const session = await getSession();

  const data =
    await customerAccountQuery<CustomerAddressDeleteResponse>(
      session.accessToken,
      CUSTOMER_ADDRESS_DELETE_MUTATION,
      {
        addressId: id,
      },
    );

  const errors = formatUserErrors(
    data.customerAddressDelete.userErrors,
  );

  if (errors) {
    throw new Error(errors);
  }

  if (!data.customerAddressDelete.deletedAddressId) {
    throw new Error("Shopify did not return the deleted address.");
  }

  return data.customerAddressDelete.deletedAddressId;
}