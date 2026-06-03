/**
 * AUTH SERVICE — Bleu Amoure
 *
 * Functional enterprise auth orchestration layer.
 * Server-only.
 */


import {
  CUSTOMER_LOGIN_MUTATION,
  CUSTOMER_REGISTER_MUTATION,
  CUSTOMER_RECOVER_MUTATION,
} from '~/graphql/customer-mutations';

import {
  CUSTOMER_PROFILE_QUERY,
} from '~/graphql/customer-queries';

import {
  executeShopifyQuery,
  executeShopifyMutation,
} from '~/lib/infrastructure/shopify-client.server';

import {
  logInfo,
} from '~/lib/infrastructure/logger.server';

import {
  captureException,
} from '~/lib/infrastructure/monitoring.server';

import {
  mapShopifyUserErrors,
} from '~/lib/infrastructure/error-mapper.server';

import {
  validateCsrfToken,
} from '~/lib/security/csrf.server';

import {
  checkRateLimit,
  clearRateLimit,
} from '~/lib/security/rate-limit.server';

import {
  setCustomerSession,
  destroyCustomerSession,
  getCustomerSession,
} from './customer-session.server';

import {
  parseLoginInput,
  parseRegisterInput,
  parseForgotPasswordInput,
} from './auth.validation';

import {
  InvalidCredentialsError,
  RegistrationError,
  PasswordRecoveryError,
} from './auth.errors';

import type {
  LoginInput,
  RegisterInput,
  ForgotPasswordInput,
  LoginResult,
  RegisterResult,
  PasswordRecoveryResult,
  AuthState,
} from './auth.types';
import type { RouteContext } from '../types/route-context';
import { restoreOrMergeCustomerCart } from '../cart/cart-customer.service.server';
/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

interface ShopifyLoginResponse {
  customerAccessTokenCreate: {
    customerAccessToken?: {
      accessToken: string;
      expiresAt: string;
    };
    customerUserErrors?: Array<{
      code?: string;
      field?: string[];
      message: string;
    }>;
  };
}

interface ShopifyRegisterResponse {
  customerCreate: {
    customer?: {
      id: string;
      email: string;
      firstName?: string | null;
      lastName?: string | null;
    };
    customerUserErrors?: Array<{
      code?: string;
      field?: string[];
      message: string;
    }>;
  };
}

interface ShopifyRecoverResponse {
  customerRecover: {
    customerUserErrors?: Array<{
      code?: string;
      field?: string[];
      message: string;
    }>;
  };
}

interface ShopifyCustomerProfileResponse {
  customer: {
    id: string;
    email: string;
    firstName?: string | null;
    lastName?: string | null;
  } | null;
}

/* -------------------------------------------------------------------------- */
/* Login                                                                      */
/* -------------------------------------------------------------------------- */

export async function loginCustomer(
  context: RouteContext,
  request: Request,
  payload: unknown,
  csrfToken: unknown
): Promise<LoginResult> {
  await validateCsrfToken(csrfToken, context.session);

  checkRateLimit(request);

  const input: LoginInput = parseLoginInput(payload);

  try {
    logInfo('Customer login started', {
      customerEmail: input.email,
      operation: 'customer_login',
    });

    const result =
      await executeShopifyMutation<ShopifyLoginResponse>(
        context,
        CUSTOMER_LOGIN_MUTATION,
        {
          input: {
            email: input.email,
            password: input.password,
          },
        },
        {
          operation: 'customer_login',
        },
      );

    mapShopifyUserErrors(
      result.customerAccessTokenCreate.customerUserErrors,
    );

    const token =
      result.customerAccessTokenCreate.customerAccessToken;

    if (!token) {
      throw new InvalidCredentialsError();
    }

    await setCustomerSession(context, {
      accessToken: token.accessToken,
      expiresAt: token.expiresAt,
    });

    clearRateLimit(request);

    const profile =
      await executeShopifyQuery<ShopifyCustomerProfileResponse>(
        context,
        CUSTOMER_PROFILE_QUERY,
        {
          customerAccessToken: token.accessToken,
        },
        {
          operation: 'customer_profile_after_login',
        },
      );

    if (!profile.customer) {
      throw new InvalidCredentialsError();
    }

    const cartResult = await restoreOrMergeCustomerCart(
      context,
      profile.customer.id,
      token.accessToken,
    );

    logInfo('Customer login successful', {
      customerEmail: input.email,
      operation: 'customer_login',
    });

    return {
      customer: profile.customer,
      session: {
        accessToken: token.accessToken,
        expiresAt: token.expiresAt,
      },
      cartHeaders: cartResult?.headers,
    };
  } catch (error) {
    captureException(error, {
      customerEmail: input.email,
      metadata: {
        operation: 'customer_login',
      },
    });

    throw error;
  }
}

/* -------------------------------------------------------------------------- */
/* Register                                                                   */
/* -------------------------------------------------------------------------- */

export async function registerCustomer(
  context: RouteContext,
  request: Request,
  payload: unknown,
  csrfToken: unknown
): Promise<RegisterResult> {

  await validateCsrfToken(csrfToken, context.session);

  checkRateLimit(request);

  const input: RegisterInput =
    parseRegisterInput(payload);

  try {
    logInfo('Customer registration started', {
      customerEmail: input.email,
      operation: 'customer_register',
    });

    const result =
      await executeShopifyMutation<ShopifyRegisterResponse>(
        context,
        CUSTOMER_REGISTER_MUTATION,
        {
          input: {
            firstName: input.firstName,
            lastName: input.lastName,
            email: input.email,
            password: input.password,
          },
        },
        {
          operation: 'customer_register',
        },
      );

    mapShopifyUserErrors(
      result.customerCreate.customerUserErrors,
    );

    const customer =
      result.customerCreate.customer;

    if (!customer) {
      throw new RegistrationError();
    }

    clearRateLimit(request);

    logInfo('Customer registration successful', {
      customerEmail: input.email,
      operation: 'customer_register',
    });

    return {
      customer,
    };
  } catch (error) {
    captureException(error, {
      customerEmail: input.email,
      metadata: {
        operation: 'customer_register',
      },
    });

    throw error;
  }
}

/* -------------------------------------------------------------------------- */
/* Password Recovery                                                          */
/* -------------------------------------------------------------------------- */

export async function recoverCustomerPassword(
  context: RouteContext,
  request: Request,
  payload: unknown,
  csrfToken: unknown
): Promise<PasswordRecoveryResult> {
  await validateCsrfToken(csrfToken, context.session);

  checkRateLimit(request);

  const input: ForgotPasswordInput =
    parseForgotPasswordInput(payload);

  try {
    const result =
      await executeShopifyMutation<ShopifyRecoverResponse>(
        context,
        CUSTOMER_RECOVER_MUTATION,
        {
          email: input.email,
        },
        {
          operation: 'customer_password_recovery',
        },
      );

    mapShopifyUserErrors(
      result.customerRecover.customerUserErrors,
    );

    clearRateLimit(request);

    return {
      success: true,
      message:
        'If an account exists, a recovery email has been sent.',
    };
  } catch (error) {
    captureException(error, {
      customerEmail: input.email,
      metadata: {
        operation: 'customer_password_recovery',
      },
    });

    throw new PasswordRecoveryError();
  }
}

/* -------------------------------------------------------------------------- */
/* Logout                                                                     */
/* -------------------------------------------------------------------------- */

export async function logoutCustomer(
  context: RouteContext,
) {
  return destroyCustomerSession(context);
}

/* -------------------------------------------------------------------------- */
/* Auth State                                                                 */
/* -------------------------------------------------------------------------- */

export function getCustomerAuthState(
  context: RouteContext,
): AuthState {
  const session = getCustomerSession(context);

  return {
    isAuthenticated: !!session,
  };
}