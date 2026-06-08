import {
  redirect,
} from 'react-router';

import type {
  RouteContext,
} from '~/lib/types/route-context';

export interface AdminSession {
  adminId: string;
  email: string;
  role:
    | 'SUPER_ADMIN'
    | 'ADMIN'
    | 'EDITOR'
    | 'MARKETER';
}

const KEYS = {
  adminId:
    'adminId',

  email:
    'adminEmail',

  role:
    'adminRole',
} as const;

export function getAdminSession(
  context: RouteContext,
): AdminSession | null {
  const adminId =
    context.session.get(
      KEYS.adminId,
    );

  const email =
    context.session.get(
      KEYS.email,
    );

  const role =
    context.session.get(
      KEYS.role,
    );

  if (
    !adminId ||
    !email ||
    !role
  ) {
    return null;
  }

  return {
    adminId,
    email,
    role,
  } as AdminSession;
}

export async function createAdminSession(
  context: RouteContext,
  admin: AdminSession,
) {
  context.session.set(
    KEYS.adminId,
    admin.adminId,
  );

  context.session.set(
    KEYS.email,
    admin.email,
  );

  context.session.set(
    KEYS.role,
    admin.role,
  );

  return new Headers({
    'Set-Cookie':
      await context.session.commit(),
  });
}

export async function destroyAdminSession(
  context: RouteContext,
) {
  context.session.unset(
    KEYS.adminId,
  );

  context.session.unset(
    KEYS.email,
  );

  context.session.unset(
    KEYS.role,
  );

  return new Headers({
    'Set-Cookie':
      await context.session.commit(),
  });
}

export function requireAdminSession(
  context: RouteContext,
) {
  const session =
    getAdminSession(
      context,
    );

  if (!session) {
    throw redirect(
      '/admin/login',
    );
  }

  return session;
}