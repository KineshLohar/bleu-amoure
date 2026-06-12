import {AlertTriangle, MailX, Trash2} from 'lucide-react';

interface Props {
  open: boolean;

  title: string;

  description: string;

  confirmLabel?: string;

  cancelLabel?: string;

  variant?: 'default' | 'danger';

  loading?: boolean;

  onConfirm: () => void;

  onClose: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'default',
  loading = false,
  onConfirm,
  onClose,
}: Props) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl border bg-white shadow-xl">
        <div className="border-b p-6">
          <div className="flex items-start gap-3">
            <div
              className={[
                'rounded-lg p-2',

                variant === 'danger'
                  ? 'bg-red-500/10 text-red-600'
                  : 'bg-amber-500/10 text-amber-600',
              ].join(' ')}
            >
              {variant === 'danger' ? (
                <Trash2 className="h-5 w-5" />
              ) : (
                <AlertTriangle className="h-5 w-5" />
              )}
            </div>

            <div>
              <h2 className="text-lg font-semibold">{title}</h2>

              <p className="mt-2 text-sm text-muted-foreground">
                {description}
              </p>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 p-6">
          <button
            type="button"
            disabled={loading}
            onClick={onClose}
            className="rounded-lg border px-4 py-2"
          >
            {cancelLabel}
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className={[
              'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-white',

              variant === 'danger'
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-black hover:bg-neutral-800',
            ].join(' ')}
          >
            {variant === 'danger' ? (
              <Trash2 className="h-4 w-4" />
            ) : (
              <MailX className="h-4 w-4" />
            )}

            {loading ? 'Please wait...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
