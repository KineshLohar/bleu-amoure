import {
  Outlet,
} from 'react-router';

import {
  requireAdminSession,
} from '~/lib/admin/admin-session.server';

import {
  AdminSidebar,
} from '~/components/admin/admin-sidebar';

import type {
  Route,
} from './+types/admin';

export async function loader({
  context,
}: Route.LoaderArgs) {
  const admin =
    requireAdminSession(
      context,
    );

  return {
    admin,
  };
}

export default function AdminLayout({ loaderData }: Route.ComponentProps) {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 min-w-0">
        <Outlet context={{
          admin:
            loaderData.admin,
        }} />
      </main>
    </div>
  );
}