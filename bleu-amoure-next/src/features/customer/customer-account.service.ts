import { customerAccountQuery } from "@/lib/shopify/customer-account-client";

import { getAuthenticatedSession, withCustomerAccessToken } from "./account-session";

import type { CustomerProfile } from "./customer.types";


const CUSTOMER_PROFILE_QUERY = `
  query CustomerProfile {
    customer {
      id
      firstName
      lastName
      emailAddress {
        emailAddress
        marketingState
      }
      phoneNumber {
        phoneNumber
      }
    }
  }
`;

const CUSTOMER_UPDATE_MUTATION = `
  mutation CustomerUpdate(
    $input: CustomerUpdateInput!
  ) {
    customerUpdate(
      input: $input
    ) {
      customer {
        id
        firstName
        lastName

        emailAddress {
          emailAddress
          marketingState
        }
      }

      userErrors {
        field
        message
        code
      }
    }
  }
`;

const CUSTOMER_MARKETING_SUBSCRIBE_MUTATION = `
  mutation CustomerEmailMarketingSubscribe {
    customerEmailMarketingSubscribe {
      emailAddress {
        emailAddress
        marketingState
      }

      userErrors {
        field
        message
        code
      }
    }
  }
`;

const CUSTOMER_MARKETING_UNSUBSCRIBE_MUTATION = `
  mutation CustomerEmailMarketingUnsubscribe {
    customerEmailMarketingUnsubscribe {
      emailAddress {
        emailAddress
        marketingState
      }

      userErrors {
        field
        message
        code
      }
    }
  }
`;


type CustomerProfileResponse = {
  customer: CustomerProfile;
};

type CustomerUpdateResponse = {
  customerUpdate: {
    customer: CustomerProfile | null;

    userErrors: Array<{
      field: string[] | null;
      message: string;
      code: string | null;
    }>;
  };
};

type CustomerMarketingResponse = {
  customerEmailMarketingSubscribe?: {
    emailAddress: CustomerProfile["emailAddress"] | null;

    userErrors: Array<{
      field: string[] | null;
      message: string;
      code: string | null;
    }>;
  };

  customerEmailMarketingUnsubscribe?: {
    emailAddress: CustomerProfile["emailAddress"] | null;

    userErrors: Array<{
      field: string[] | null;
      message: string;
      code: string | null;
    }>;
  };
};


export function getSessionOrThrow() {
  return getAuthenticatedSession().then((session) => {
    if (!session) {
      throw new Error("CUSTOMER_NOT_AUTHENTICATED");
    }

    return session;
  });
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

export async function getCustomerProfile(): Promise<CustomerProfile> {

  const data =
    await withCustomerAccessToken(
      (accessToken) =>
        customerAccountQuery<CustomerProfileResponse>(
          accessToken,
          CUSTOMER_PROFILE_QUERY,
        ),
    );

  if (!data.customer) {
    throw new Error("CUSTOMER_NOT_FOUND");
  }

  return data.customer;
}

export async function getCustomerProfileSafe(): Promise<CustomerProfile | null> {
  try {
    return await getCustomerProfile();
  } catch (error) {
    if (
      error instanceof Error &&
      error.message ===
        "CUSTOMER_NOT_AUTHENTICATED"
    ) {
      return null;
    }

    throw error;
  }
}


async function updateCustomerPersonalInformation(
  input: {
    firstName: string;
    lastName: string;
  },
): Promise<CustomerProfile> {
  const data =
    await withCustomerAccessToken(
      (accessToken) =>
        customerAccountQuery<CustomerUpdateResponse>(
          accessToken,
          CUSTOMER_UPDATE_MUTATION,
          {
            input: {
              firstName: input.firstName,
              lastName: input.lastName,
            },
          },
        ),
    );

  const errors =
    formatUserErrors(
      data.customerUpdate.userErrors,
    );

  if (errors) {
    throw new Error(errors);
  }

  if (
    !data.customerUpdate.customer
  ) {
    throw new Error(
      "Shopify did not return the updated customer.",
    );
  }

  return data.customerUpdate.customer;
}

async function updateCustomerMarketingPreference(
  acceptsMarketing: boolean,
) {
  const mutation =
    acceptsMarketing
      ? CUSTOMER_MARKETING_SUBSCRIBE_MUTATION
      : CUSTOMER_MARKETING_UNSUBSCRIBE_MUTATION;

  const data =
    await withCustomerAccessToken(
      (accessToken) =>
        customerAccountQuery<CustomerMarketingResponse>(
          accessToken,
          mutation,
        ),
    );

  const result =
    acceptsMarketing
      ? data.customerEmailMarketingSubscribe
      : data.customerEmailMarketingUnsubscribe;

  if (!result) {
    throw new Error(
      "Shopify did not return a marketing preference response.",
    );
  }

  const errors =
    formatUserErrors(
      result.userErrors,
    );

  if (errors) {
    throw new Error(errors);
  }

  return result.emailAddress;
}

export async function updateCustomerProfile(input: {
  firstName: string;
  lastName: string;
  acceptsMarketing: boolean;
}) {
  const currentCustomer =
    await getCustomerProfile();

  const currentlyAcceptsMarketing =
    currentCustomer.emailAddress
      ?.marketingState ===
    "SUBSCRIBED";

  const updatedCustomer =
    await updateCustomerPersonalInformation({
      firstName: input.firstName,
      lastName: input.lastName,
    });

  if (
    input.acceptsMarketing !==
    currentlyAcceptsMarketing
  ) {
    await updateCustomerMarketingPreference(
      input.acceptsMarketing,
    );

    return getCustomerProfile();
  }

  return updatedCustomer;
}
