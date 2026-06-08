import type {
    Route,
  } from './+types/admin._index';
  
  import {
    requireAdminSession,
  } from '~/lib/admin/admin-session.server';
  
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
  
  export default function AdminDashboard({
    loaderData,
  }: Route.ComponentProps) {
    return (
      <div className="p-10">
        <h1 className="text-3xl font-bold">
          Admin Dashboard
        </h1>
  
        <pre className="mt-6">
          {JSON.stringify(
            loaderData.admin,
            null,
            2,
          )}
        </pre>
      </div>
    );
  }