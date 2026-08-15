/**
 * SESSION SECURITY — Bleu Amoure
 *
 * Security utilities for customer auth sessions.
 * Server-only.
 */

import type {CustomerSession} from '~/lib/auth/auth.types';
import {SessionExpiredError} from '~/lib/auth/auth.errors';

const SESSION_EXPIRY_SAFETY_WINDOW_MS = 60 * 1000; // 1 minute

export function isTokenExpired(expiresAt: string): boolean {
  return new Date(expiresAt).getTime() <= Date.now();
}

export function isTokenNearExpiry(expiresAt: string): boolean {
  const expiry = new Date(expiresAt).getTime();
  return expiry <= Date.now() + SESSION_EXPIRY_SAFETY_WINDOW_MS;
}

export function validateCustomerSession(
  session: CustomerSession | null,
): CustomerSession {
  if (!session) {
    throw new SessionExpiredError({
      details: {
        reason: 'missing_session',
      },
    });
  }

  if (isTokenExpired(session.expiresAt)) {
    throw new SessionExpiredError({
      details: {
        reason: 'expired_token',
      },
    });
  }

  return session;
}

/**
 * Session fixation protection helper.
 *
 * When login succeeds, old anonymous session state
 * should not be trusted.
 */
export async function rotateSession(
  session: {
    unset: (key: string) => void;
  },
) {
  session.unset('customerAccessToken');
  session.unset('customerTokenExpiresAt');
}

/**
 * Optional security fingerprint helper.
 * Useful later if you want session anomaly detection.
 */
export function buildSessionFingerprint(
  request: Request,
): string {
  const userAgent =
    request.headers.get('user-agent') ?? 'unknown';

  const acceptLanguage =
    request.headers.get('accept-language') ?? 'unknown';

  return `${userAgent}:${acceptLanguage}`;
}