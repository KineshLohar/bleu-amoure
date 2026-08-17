import { customerAccountQuery } from "@/lib/shopify/customer-account-client";

import { getAuthenticatedSession } from "./account-session";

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

/* -------------------------------------------------------------------------- */
/* Mutations                                                                   */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/* GraphQL response types                                                      */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/* Helpers                                                                     */
/* -------------------------------------------------------------------------- */

function getSessionOrThrow() {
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

/* -------------------------------------------------------------------------- */
/* Get profile                                                                 */
/* -------------------------------------------------------------------------- */

export async function getCustomerProfile(): Promise<CustomerProfile> {
  const session = await getSessionOrThrow();

  const data = await customerAccountQuery<CustomerProfileResponse>(
    session.accessToken,
    CUSTOMER_PROFILE_QUERY,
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
      (
        error.message === "CUSTOMER_NOT_AUTHENTICATED" ||
        error.message.includes("401") ||
        error.message.includes("invalid") ||
        error.message.includes("revoked")
      )
    ) {
      return null;
    }

    throw error;
  }
}

/* -------------------------------------------------------------------------- */
/* Update personal information                                                 */
/* -------------------------------------------------------------------------- */

async function updateCustomerPersonalInformation(
  accessToken: string,
  input: {
    firstName: string;
    lastName: string;
  },
): Promise<CustomerProfile> {
  const data = await customerAccountQuery<CustomerUpdateResponse>(
    accessToken,
    CUSTOMER_UPDATE_MUTATION,
    {
      input: {
        firstName: input.firstName,
        lastName: input.lastName
      },
    },
  );

  const errors = formatUserErrors(data.customerUpdate.userErrors);

  if (errors) {
    throw new Error(errors);
  }

  if (!data.customerUpdate.customer) {
    throw new Error("Shopify did not return the updated customer.");
  }

  return data.customerUpdate.customer;
}

/* -------------------------------------------------------------------------- */
/* Update marketing preference                                                 */
/* -------------------------------------------------------------------------- */

async function updateCustomerMarketingPreference(
  accessToken: string,
  acceptsMarketing: boolean,
) {
  const mutation = acceptsMarketing
    ? CUSTOMER_MARKETING_SUBSCRIBE_MUTATION
    : CUSTOMER_MARKETING_UNSUBSCRIBE_MUTATION;

  const data = await customerAccountQuery<CustomerMarketingResponse>(
    accessToken,
    mutation,
  );

  const result = acceptsMarketing
    ? data.customerEmailMarketingSubscribe
    : data.customerEmailMarketingUnsubscribe;

  if (!result) {
    throw new Error("Shopify did not return a marketing preference response.");
  }

  const errors = formatUserErrors(result.userErrors);

  if (errors) {
    throw new Error(errors);
  }

  return result.emailAddress;
}

/* -------------------------------------------------------------------------- */
/* Update complete profile                                                     */
/* -------------------------------------------------------------------------- */

export async function updateCustomerProfile(input: {
  firstName: string;
  lastName: string;
  acceptsMarketing: boolean;
}) {
  const session = await getSessionOrThrow();

  const currentCustomer = await getCustomerProfile();

  const currentlyAcceptsMarketing =
    currentCustomer.emailAddress?.marketingState === "SUBSCRIBED";

  await updateCustomerPersonalInformation(session.accessToken, {
    firstName: input.firstName,
    lastName: input.lastName,
  });

  
  if (input.acceptsMarketing !== currentlyAcceptsMarketing) {
    await updateCustomerMarketingPreference(
      session.accessToken,
      input.acceptsMarketing,
    );
  }

  return getCustomerProfile();
}
