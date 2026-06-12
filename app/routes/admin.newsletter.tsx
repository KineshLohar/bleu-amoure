import {Form, Link, useFetcher} from 'react-router';

import type {Route} from './+types/admin.newsletter';

import {
  deleteSubscriberById,
  getSubscribers,
  unsubscribeSubscriberById,
} from '~/lib/newsletter/newsletter.admin.repository.server';
import toast from 'react-hot-toast';
import {useEffect, useState} from 'react';
import {ConfirmDialog} from '~/components/admin/ConfirmDialog';
import {MailX, Trash2} from 'lucide-react';

export async function loader({request, context}: Route.LoaderArgs) {
  const url = new URL(request.url);

  const page = Number(url.searchParams.get('page') ?? '1');

  const search = url.searchParams.get('search') ?? '';

  const status = url.searchParams.get('status') as
    | 'ACTIVE'
    | 'UNSUBSCRIBED'
    | 'BOUNCED'
    | null;

  const result = await getSubscribers(context, {
    page,

    limit: 25,

    search,

    status: status ?? undefined,
  });

  return {
    ...result,
    search,
    status,
  };
}

export async function action({request, context}: Route.ActionArgs) {
  const formData = await request.formData();

  const intent = String(formData.get('intent'));

  const subscriberId = String(formData.get('subscriberId'));

  if (intent === 'unsubscribe') {
    const subscriber = await unsubscribeSubscriberById(context, subscriberId);

    if (!subscriber) {
      return {
        success: false,
        error: 'Subscriber not found',
      };
    }

    return {
      success: true,
      message: 'Subscriber unsubscribed',
    };
  }

  if (intent === 'delete') {
    const subscriber = await deleteSubscriberById(context, subscriberId);

    if (!subscriber) {
      return {
        success: false,
        error: 'Subscriber not found',
      };
    }

    return {
      success: true,
      message: 'Subscriber deleted',
    };
  }

  return {
    success: false,
    error: 'Invalid action',
  };
}

export default function NewsletterPage({loaderData}: Route.ComponentProps) {
  const actionFetcher = useFetcher();
  const {subscribers, total, page, totalPages, search, status} = loaderData;

  const [confirmDialog, setConfirmDialog] = useState<{
    type: 'unsubscribe' | 'delete';

    subscriberId: string;
  } | null>(null);

  useEffect(() => {
    const result = actionFetcher.data;

    if (!result) {
      return;
    }

    setConfirmDialog(null);

    if (result.success) {
      toast.success(result.message);

      window.location.reload();

      return;
    }

    toast.error(result.error);
  }, [actionFetcher.data]);

  const executeUnsubscribe = (subscriberId: string) => {
    const formData = new FormData();

    formData.append('intent', 'unsubscribe');

    formData.append('subscriberId', subscriberId);

    actionFetcher.submit(formData, {
      method: 'post',
    });
  };

  const executeDelete = (subscriberId: string) => {
    const formData = new FormData();

    formData.append('intent', 'delete');

    formData.append('subscriberId', subscriberId);

    actionFetcher.submit(formData, {
      method: 'post',
    });
  };

  return (
    <div className="space-y-6 p-4">
      <div>
        <h1 className="text-3xl font-semibold">Newsletter</h1>

        <p className="text-muted-foreground">Manage subscribers.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">Total</p>

          <p className="mt-2 text-3xl font-semibold">{total}</p>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">Active</p>

          <p className="mt-2 text-3xl font-semibold">
            {
              subscribers.filter((subscriber) => subscriber.status === 'ACTIVE')
                .length
            }
          </p>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">Unsubscribed</p>

          <p className="mt-2 text-3xl font-semibold">
            {
              subscribers.filter(
                (subscriber) => subscriber.status === 'UNSUBSCRIBED',
              ).length
            }
          </p>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">Bounced</p>

          <p className="mt-2 text-3xl font-semibold">
            {
              subscribers.filter(
                (subscriber) => subscriber.status === 'BOUNCED',
              ).length
            }
          </p>
        </div>
      </div>

      <Form className="" method="get">
        <div className="flex flex-col gap-3 md:flex-row">
          <input
            type="search"
            name="search"
            defaultValue={search}
            placeholder="Search subscribers..."
            className="flex-1 rounded-lg border px-4 py-2"
          />

          <select
            name="status"
            defaultValue={status ?? ''}
            className="rounded-lg border px-4 py-2"
          >
            <option value="">All Statuses</option>

            <option value="ACTIVE">Active</option>

            <option value="UNSUBSCRIBED">Unsubscribed</option>

            <option value="BOUNCED">Bounced</option>
          </select>

          <button type="submit" className="rounded-lg border px-5 py-2">
            Apply
          </button>
        </div>
      </Form>
      <div className="rounded-xl border bg-card overflow-auto">
        <table className="w-full ">
          <thead>
            <tr className="border-b">
              <th className="text-left p-4">Email</th>

              <th className="text-left p-4">Status</th>

              <th className="text-left p-4">Source</th>

              <th className="text-left p-4">Joined</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loaderData.subscribers.map((subscriber) => (
              <tr key={subscriber.id} className="border-b">
                <td className="p-4">{subscriber.email}</td>

                <td className="p-4">
                  <span
                    className={[
                      'rounded-full px-3 py-1 text-xs font-medium',

                      subscriber.status === 'ACTIVE'
                        ? 'bg-green-500/10 text-green-600'
                        : subscriber.status === 'UNSUBSCRIBED'
                          ? 'bg-yellow-500/10 text-yellow-600'
                          : 'bg-red-500/10 text-red-600',
                    ].join(' ')}
                  >
                    {subscriber.status}
                  </span>
                </td>

                <td className="p-4">{subscriber.source}</td>

                <td className="p-4">
                  {new Date(subscriber.createdAt).toLocaleDateString()}
                </td>
                <td className="p-4">
                  <div className="flex justify-end gap-3">
                    {subscriber?.status !== 'UNSUBSCRIBED' && <button
                      type="button"
                      onClick={() =>
                        setConfirmDialog({
                          type: 'unsubscribe',

                          subscriberId: subscriber.id,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-muted"
                    >
                      <MailX className="h-4 w-4" />
                      Unsubscribe
                    </button>}

                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDialog({
                          type: 'delete',

                          subscriberId: subscriber.id,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-lg border border-red-500/20 px-3 py-2 text-sm text-red-600 hover:bg-red-500/5"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {subscribers.length === 0 && (
              <tr>
                <td colSpan={5} className="p-12 text-center">
                  <div className="space-y-2">
                    <p className="font-medium">No subscribers found</p>

                    <p className="text-sm text-muted-foreground">
                      Try adjusting your search or filters.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-4 border-t p-4 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted-foreground">
          Page {page} of {totalPages}
        </p>

        <div className="flex gap-2">
          <Link
            to={`?page=${page - 1}&search=${search}&status=${status ?? ''}`}
            className={[
              'rounded-lg border px-4 py-2',

              page <= 1 ? 'pointer-events-none opacity-50' : '',
            ].join(' ')}
          >
            Previous
          </Link>

          <Link
            to={`?page=${page + 1}&search=${search}&status=${status ?? ''}`}
            className={[
              'rounded-lg border px-4 py-2',

              page >= totalPages ? 'pointer-events-none opacity-50' : '',
            ].join(' ')}
          >
            Next
          </Link>
        </div>
      </div>
      <ConfirmDialog
        open={!!confirmDialog}
        loading={actionFetcher.state !== 'idle'}
        title={
          confirmDialog?.type === 'delete'
            ? 'Delete Subscriber'
            : 'Unsubscribe Subscriber'
        }
        description={
          confirmDialog?.type === 'delete'
            ? 'This permanently removes the subscriber record. This action cannot be undone.'
            : 'This subscriber will stop receiving future newsletters and campaigns.'
        }
        confirmLabel={
          confirmDialog?.type === 'delete' ? 'Delete' : 'Unsubscribe'
        }
        variant={confirmDialog?.type === 'delete' ? 'danger' : 'default'}
        onClose={() => setConfirmDialog(null)}
        onConfirm={() => {
          if (!confirmDialog) {
            return;
          }

          if (confirmDialog.type === 'delete') {
            executeDelete(confirmDialog.subscriberId);

            return;
          }

          executeUnsubscribe(confirmDialog.subscriberId);
        }}
      />
    </div>
  );
}
