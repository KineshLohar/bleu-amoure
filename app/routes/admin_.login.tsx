import {
  data,
  Form,
  redirect,
} from 'react-router';

import type {
  Route,
} from './+types/admin_.login';

import {
  loginAdmin,
} from '~/lib/admin/admin.service.server';

import {
  createAdminSession,
  getAdminSession,
} from '~/lib/admin/admin-session.server';

import {
  AdminAuthError,
} from '~/lib/admin/admin.errors';

export async function loader({
  context,
}: Route.LoaderArgs) {
  const session =
    getAdminSession(
      context,
    );

  if (session) {
    throw redirect(
      '/admin',
    );
  }

  return null;
}

export async function action({
  request,
  context,
}: Route.ActionArgs) {
  const formData =
    await request.formData();

  const email =
    String(
      formData.get(
        'email',
      ) ?? '',
    );

  const password =
    String(
      formData.get(
        'password',
      ) ?? '',
    );

  try {
    const admin =
      await loginAdmin(
        context,
        email,
        password,
      );

    const headers =
      await createAdminSession(
        context,
        admin,
      );

    return redirect(
      '/admin',
      {
        headers,
      },
    );
  } catch (error) {
    if (
      error instanceof
      AdminAuthError
    ) {
      return data(
        {
          error:
            error.message,
        },
        {
          status: 401,
        },
      );
    }

    throw error;
  }
}

export default function AdminLogin({
  actionData,
}: Route.ComponentProps) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md">
        <Form
          method="post"
          className="space-y-4"
        >
          <input
            name="email"
            type="email"
            required
            placeholder="Email"
            className="w-full border p-3"
          />

          <input
            name="password"
            type="password"
            required
            placeholder="Password"
            className="w-full border p-3"
          />

          {actionData?.error && (
            <p className="text-red-500">
              {actionData.error}
            </p>
          )}

          <button
            type="submit"
            className="w-full border p-3"
          >
            Login
          </button>
        </Form>
      </div>
    </div>
  );
}