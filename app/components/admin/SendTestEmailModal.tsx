import {
    useState,
  } from 'react';
  
  interface Props {
    open: boolean;
  
    sending?: boolean;
  
    onClose: () => void;
  
    onSend: (
      email: string,
    ) => void;
  }
  
  export function SendTestEmailModal({
    open,
    sending,
    onClose,
    onSend,
  }: Props) {
    const [
      email,
      setEmail,
    ] = useState('');
  
    if (!open) {
      return null;
    }
  
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
  
        <div className="w-full max-w-md rounded-xl border bg-white p-6">
  
          <h2 className="text-lg font-semibold">
            Send Test Email
          </h2>
  
          <p className="mt-2 text-sm text-muted-foreground">
            Render the current template and send it to a test recipient.
          </p>
  
          <input
            type="email"
            value={email}
            onChange={(event) =>
              setEmail(
                event.target.value,
              )
            }
            placeholder="you@example.com"
            className="mt-4 w-full rounded-lg border px-4 py-3"
          />
  
          <div className="mt-6 flex justify-end gap-2">
  
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border px-4 py-2"
            >
              Cancel
            </button>
  
            <button
              type="button"
              disabled={
                sending
              }
              onClick={() =>
                onSend(
                  email,
                )
              }
              className="rounded-lg border px-4 py-2"
            >
              Send Test
            </button>
  
          </div>
  
        </div>
  
      </div>
    );
  }