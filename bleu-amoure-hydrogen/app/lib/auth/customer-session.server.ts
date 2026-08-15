/**
 * CUSTOMER SESSION — Bleu Amoure
 *
 * Single source of truth for customer auth session lifecycle.
 * Server-only.
 *
 * Responsibilities:
 * - read customer session
 * - write customer session
 * - clear customer session
 * - commit session
 * - route guards
 * - auth state helpers
 */

import {redirect} from 'react-router';

import type {CustomerSession} from './auth.types';

import {
  UnauthorizedError,
} from './auth.errors';

import {
  validateCustomerSession,
  rotateSession,
} from '~/lib/security/session-security.server';
import type { RouteContext } from '../types/route-context';

const SESSION_KEYS = {
  accessToken: 'customerAccessToken',
  expiresAt: 'customerTokenExpiresAt',
} as const;

/**
 * Read raw session values
 */
function readRawSession(
  context: RouteContext,
): CustomerSession | null {
  const accessToken =
    context.session.get(SESSION_KEYS.accessToken);

  const expiresAt =
    context.session.get(SESSION_KEYS.expiresAt);

  if (
    typeof accessToken !== 'string' ||
    typeof expiresAt !== 'string'
  ) {
    return null;
  }

  return {
    accessToken,
    expiresAt,
  };
}

/**
 * Read validated customer session
 */
export function getCustomerSession(
  context: RouteContext,
): CustomerSession | null {
  const session = readRawSession(context);

  try {
    return validateCustomerSession(session);
  } catch {
    return null;
  }
}

/**
 * Get token only
 */
export function getCustomerAccessToken(
  context: RouteContext,
): string | null {
  const session = getCustomerSession(context);
  return session?.accessToken ?? null;
}

/**
 * Auth check
 */
export function isAuthenticated(
  context: RouteContext,
): boolean {
  return getCustomerSession(context) !== null;
}

/**
 * Persist authenticated session
 */
export async function setCustomerSession(
  context: RouteContext,
  session: CustomerSession,
) {
  await rotateSession(context.session);

  context.session.set(
    SESSION_KEYS.accessToken,
    session.accessToken,
  );

  context.session.set(
    SESSION_KEYS.expiresAt,
    session.expiresAt,
  );
}

/**
 * Destroy session
 */
export function clearCustomerSession(
  context: RouteContext,
) {
  context.session.unset(SESSION_KEYS.accessToken);
  context.session.unset(SESSION_KEYS.expiresAt);
}

/**
 * Commit session changes
 */
export async function commitCustomerSession(
  context: RouteContext,
): Promise<Headers> {
  return new Headers({
    'Set-Cookie': await context.session.commit(),
  });
}

/**
 * Hard logout helper
 */
export async function destroyCustomerSession(
  context: RouteContext,
): Promise<Headers> {
  clearCustomerSession(context);

  return commitCustomerSession(context);
}

/**
 * Require authenticated customer
 */
export function requireCustomerSession(
  context: RouteContext,
): CustomerSession {
  const session = getCustomerSession(context);

  if (!session) {
    throw new UnauthorizedError({
      details: {
        reason: 'missing_authenticated_session',
      },
    });
    
  }

  return session;
}

/**
 * Require access token only
 */
export function requireCustomerAccessToken(
  context: RouteContext,
): string {
  return requireCustomerSession(context).accessToken;
}

/**
 * Route guard for protected routes
 */
export function requireCustomerRoute(
  context: RouteContext,
  redirectTo = '/account/login',
): string {
  const token = getCustomerAccessToken(context);

  if (!token) {
    throw redirect(redirectTo);
  }

  return token;
}

/**
 * Redirect authenticated users away from guest-only pages
 */
export function redirectIfAuthenticated(
  context: RouteContext,
  redirectTo = '/account',
) {
  if (isAuthenticated(context)) {
    throw redirect(redirectTo);
  }
}