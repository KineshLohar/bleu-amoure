import {getEmailTemplates} from '~/lib/template/repository/email-template.repository.server';
import type {Route} from './+types/admin.templates._index';

import {Link} from 'react-router';
import {Pencil} from 'lucide-react';

export async function loader({context}: Route.LoaderArgs) {
  const templates = await getEmailTemplates(context);

  return {
    templates,
  };
}

export default function TemplatesPage({loaderData}: Route.ComponentProps) {
  const {templates} = loaderData;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Email Templates</h1>

          <p className="text-muted-foreground">
            Manage newsletter and campaign templates.
          </p>
        </div>

        <Link to="/admin/templates/new" className="px-4 py-2 rounded-lg border">
          Create Template
        </Link>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="border-b bg-muted/30">
            <tr>
              <th className="text-left p-4">Name</th>

              <th className="text-left p-4">Category</th>

              <th className="text-left p-4">Variables</th>

              <th className="text-left p-4">Updated</th>

              <th className="text-right p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {templates.map((template) => (
              <tr key={template.id} className="border-b">
                <td className="p-4">
                  <div className="font-medium">{template.name}</div>

                  <div className="text-sm text-muted-foreground">
                    {template.subject}
                  </div>
                </td>

                <td className="p-4">{template.category}</td>

                <td className="p-4">{template.variables?.length ?? 0}</td>

                <td className="p-4">
                  {new Date(template.updatedAt).toLocaleDateString()}
                </td>

                <td className="p-4">
                  <div className="flex justify-end gap-2">
                    <Link
                      to={`/admin/templates/${template.id}`}
                      className="inline-flex items-center gap-1 text-sm"
                    >
                      <Pencil className="h-4 w-4" />
                      Edit
                    </Link>
                  </div>
                </td>
              </tr>
            ))}

            {!templates.length && (
              <tr>
                <td
                  colSpan={5}
                  className="p-10 text-center text-muted-foreground"
                >
                  No templates found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
