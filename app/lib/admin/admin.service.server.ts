
import {
  findAdminByEmail,
  updateAdminLastLogin,
} from './admin.repository.server';

import {
  AdminAuthError,
} from './admin.errors';

import type {
  RouteContext,
} from '~/lib/types/route-context';
import { verifyPassword } from './password.server';

export async function loginAdmin(
  context: RouteContext,
  email: string,
  password: string,
) {
  const admin =
    await findAdminByEmail(
      context,
      email,
    );

  if (!admin) {
    throw new AdminAuthError(
      'Invalid credentials',
    );
  }

  const validPassword =
    await verifyPassword(
      password,
      admin.passwordHash,
    );

  if (!validPassword) {
    throw new AdminAuthError(
      'Invalid credentials',
    );
  }

  await updateAdminLastLogin(
    context,
    admin.id,
  );

  return {
    adminId:
      admin.id,

    email:
      admin.email,

    role:
      admin.role,
  };
}