/**
 * RATE LIMIT SECURITY — Bleu Amoure
 *
 * Brute-force mitigation for auth endpoints.
 * Server-only.
 */

import {AuthenticationError} from '~/lib/auth/auth.errors';

interface AttemptRecord {
  count: number;
  expiresAt: number;
}

const attempts = new Map<string, AttemptRecord>();

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

function getClientIdentifier(request: Request): string {
  const forwarded =
    request.headers.get('x-forwarded-for');

  const userAgent =
    request.headers.get('user-agent') ?? 'unknown';

  return `${forwarded ?? 'unknown'}:${userAgent}`;
}

function cleanupExpired() {
  const now = Date.now();

  for (const [key, value] of attempts.entries()) {
    if (value.expiresAt <= now) {
      attempts.delete(key);
    }
  }
}

export function checkRateLimit(
  request: Request,
) {
  cleanupExpired();

  const key = getClientIdentifier(request);

  const record = attempts.get(key);

  if (!record) {
    attempts.set(key, {
      count: 1,
      expiresAt: Date.now() + WINDOW_MS,
    });

    return;
  }

  if (record.count >= MAX_ATTEMPTS) {
    throw new AuthenticationError(
      'Too many attempts. Please try again later.',
      {
        details: {
          reason: 'rate_limit_exceeded',
        },
      },
    );
  }

  record.count += 1;
}

export function clearRateLimit(
  request: Request,
) {
  const key = getClientIdentifier(request);
  attempts.delete(key);
}