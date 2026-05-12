/**
 * CSRF SECURITY — Bleu Amoure
 *
 * Lightweight CSRF protection.
 * Server-only.
 */

import {AuthenticationError} from '~/lib/auth/auth.errors';

const CSRF_SESSION_KEY = 'csrfToken';

function generateToken(): string {
  return crypto.randomUUID();
}

export function createCsrfToken(
  session: {
    set: (key: string, value: string) => void;
  },
): string {
  const token = generateToken();

  session.set(CSRF_SESSION_KEY, token);

  return token;
}

export function getCsrfToken(
  session: {
    get: (key: string) => unknown;
  },
): string | null {
  const token = session.get(CSRF_SESSION_KEY);

  if (typeof token !== 'string') {
    return null;
  }

  return token;
}

export async function validateCsrfToken(
  request: Request,
  session: {
    get: (key: string) => unknown;
  },
) {
  const formData = await request.formData();

  const submittedToken = formData.get('csrfToken');
  const storedToken = getCsrfToken(session);

  if (
    typeof submittedToken !== 'string' ||
    !storedToken ||
    submittedToken !== storedToken
  ) {
    throw new AuthenticationError(
      'Invalid security token',
      {
        details: {
          reason: 'csrf_validation_failed',
        },
      },
    );
  }
}