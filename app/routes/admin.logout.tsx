import {
  redirect,
} from 'react-router';

import type {
  Route,
} from './+types/admin.logout';

import {
  destroyAdminSession,
} from '~/lib/admin/admin-session.server';

export async function loader({
  context,
}: Route.LoaderArgs) {
  const headers =
    await destroyAdminSession(
      context,
    );

  throw redirect(
    '/admin/login',
    {
      headers,
    },
  );
}