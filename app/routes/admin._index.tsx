import type { AdminOutletContext } from '~/lib/admin/admin-context';
import type {
  Route,
} from './+types/admin._index';

import { useOutletContext } from 'react-router';
import { useAdmin } from '~/lib/admin/use-admin';



export default function AdminDashboard({
}: Route.ComponentProps) {
  const admin = useAdmin();
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">
        Admin Dashboard
      </h1>

      <pre className="mt-6">
        {JSON.stringify(
            admin,
            null,
            2,
          )}
      </pre>
    </div>
  );
}