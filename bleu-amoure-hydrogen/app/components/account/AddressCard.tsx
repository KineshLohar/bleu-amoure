/**
 * ADDRESS CARD — Bleu Amoure
 *
 * Three internal states:
 *   view    → renders formatted address + action buttons
 *   edit    → renders pre-filled form inline
 *   confirm → renders delete confirmation prompt
 *
 * All mutations use React Router Form — works without JS.
 */

import {useState} from 'react';
import {Form, useNavigation} from 'react-router';
import {
  MapPin,
  Pencil,
  Trash2,
  Check,
  Star,
  X,
} from 'lucide-react';
import {cn} from '~/lib/utils';
import {AddressFormFields} from './AddressFormFields';

export type Address = {
  id:         string;
  firstName?: string | null;
  lastName?:  string | null;
  address1?:  string | null;
  address2?:  string | null;
  city?:      string | null;
  province?:  string | null;
  country?:   string | null;
  zip?:       string | null;
  phone?:     string | null;
};

interface AddressCardProps {
  address:   Address;
  isDefault: boolean;
  index?:    number;
}

type CardState = 'view' | 'edit' | 'confirm-delete';

export function AddressCard({
  address,
  isDefault,
  index = 0,
}: AddressCardProps) {
  const [state,  setState]  = useState<CardState>('view');
  const navigation          = useNavigation();
  const isSubmitting        = navigation.state !== 'idle';

  const displayName = [address.firstName, address.lastName]
    .filter(Boolean)
    .join(' ');

  return (
    <article
      className={cn(
        'rounded-2xl border bg-white transition-all duration-300',
        state === 'edit'
          ? 'border-gold-500/40 shadow-[0_0_0_3px_rgba(201,168,76,0.07)] col-span-1 sm:col-span-2 xl:col-span-3'
          : 'border-pearl hover:border-navy-900/12 hover:shadow-luxury',
      )}
      style={{
        animation:      'cardEnter 0.5s cubic-bezier(0.16,1,0.3,1) both',
        animationDelay: `${index * 70}ms`,
      }}
    >
      {/* ── VIEW STATE ──────────────────────────────────────────── */}
      {state === 'view' && (
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <div
                className={cn(
                  'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
                  isDefault
                    ? 'bg-gold-500/15 border border-gold-500/30'
                    : 'bg-ivory-dark border border-pearl',
                )}
              >
                <MapPin
                  size={14}
                  strokeWidth={1.5}
                  className={isDefault ? 'text-gold-600' : 'text-ink-muted'}
                />
              </div>

              {isDefault && (
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 font-sans text-gold-700 font-medium"
                  style={{fontSize: '0.675rem', letterSpacing: '0.1em', textTransform: 'uppercase'}}
                >
                  <Star size={9} fill="currentColor" strokeWidth={0} />
                  Default
                </span>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                onClick={() => setState('edit')}
                aria-label="Edit address"
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-navy-900/5 text-ink-muted hover:text-navy-900 transition-colors"
              >
                <Pencil size={14} strokeWidth={1.5} />
              </button>
              <button
                onClick={() => setState('confirm-delete')}
                aria-label="Delete address"
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-ink-muted hover:text-red-500 transition-colors"
              >
                <Trash2 size={14} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Address lines */}
          <address
            className="not-italic font-sans text-ink-soft space-y-0.5 mb-5"
            style={{fontSize: '0.875rem', lineHeight: 1.7}}
          >
            {displayName && (
              <p className="text-navy-900 font-medium">{displayName}</p>
            )}
            {address.address1 && <p>{address.address1}</p>}
            {address.address2 && <p>{address.address2}</p>}
            {(address.city || address.province) && (
              <p>
                {[address.city, address.province].filter(Boolean).join(', ')}
              </p>
            )}
            {(address.country || address.zip) && (
              <p>
                {[address.country, address.zip].filter(Boolean).join(' ')}
              </p>
            )}
            {address.phone && (
              <p className="text-ink-muted pt-0.5">{address.phone}</p>
            )}
          </address>

          {/* Set as default */}
          {!isDefault && (
            <Form method="post">
              <input type="hidden" name="intent" value="default" />
              <input type="hidden" name="id"     value={address.id} />
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 font-sans text-ink-muted hover:text-gold-700 transition-colors disabled:opacity-40"
                style={{fontSize: '0.775rem'}}
              >
                <Star size={12} strokeWidth={1.5} />
                Set as default
              </button>
            </Form>
          )}
        </div>
      )}

      {/* ── EDIT STATE ──────────────────────────────────────────── */}
      {state === 'edit' && (
        <div className="p-6">
          {/* Edit header */}
          <div className="flex items-center justify-between mb-6">
            <p
              className="font-sans font-semibold text-navy-900"
              style={{fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase'}}
            >
              Edit Address
            </p>
            <button
              onClick={() => setState('view')}
              aria-label="Cancel editing"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-navy-900/5 text-ink-muted hover:text-navy-900 transition-colors"
            >
              <X size={14} />
            </button>
          </div>

          <Form method="post" className="space-y-4">
            <input type="hidden" name="intent" value="update" />
            <input type="hidden" name="id"     value={address.id} />

            <AddressFormFields defaultValues={address} />

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  'flex-1 py-3.5 rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-300',
                  isSubmitting
                    ? 'bg-navy-900/60 text-ivory cursor-wait'
                    : 'bg-navy-900 hover:bg-navy-800 text-ivory hover:-translate-y-0.5',
                )}
                style={{fontSize: '0.75rem', letterSpacing: '0.14em'}}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-ivory/30 border-t-ivory animate-spin" />
                    Saving
                  </span>
                ) : (
                  'Save Changes'
                )}
              </button>

              <button
                type="button"
                onClick={() => setState('view')}
                className="px-5 py-3.5 rounded-xl border border-pearl hover:border-navy-900/25 font-sans text-ink-soft hover:text-navy-900 transition-all"
                style={{fontSize: '0.8rem'}}
              >
                Cancel
              </button>
            </div>
          </Form>
        </div>
      )}

      {/* ── DELETE CONFIRMATION STATE ────────────────────────────── */}
      {state === 'confirm-delete' && (
        <div className="p-6">
          <div className="flex items-start gap-4">
            {/* Warning icon */}
            <div className="w-10 h-10 rounded-full bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Trash2 size={16} className="text-red-400" strokeWidth={1.5} />
            </div>

            <div className="flex-1">
              <p
                className="font-sans font-medium text-navy-900 mb-1"
                style={{fontSize: '0.9375rem'}}
              >
                Delete this address?
              </p>
              <p
                className="font-sans text-ink-soft mb-5"
                style={{fontSize: '0.8125rem', lineHeight: 1.6}}
              >
                {[address.address1, address.city, address.country]
                  .filter(Boolean)
                  .join(', ')}
              </p>

              <div className="flex items-center gap-3">
                {/* Confirm delete */}
                <Form method="post">
                  <input type="hidden" name="intent" value="delete" />
                  <input type="hidden" name="id"     value={address.id} />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-sans font-medium transition-all disabled:opacity-60"
                    style={{fontSize: '0.8rem'}}
                  >
                    {isSubmitting ? (
                      <span className="w-3 h-3 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    ) : (
                      <Trash2 size={13} strokeWidth={1.5} />
                    )}
                    Delete
                  </button>
                </Form>

                {/* Cancel */}
                <button
                  onClick={() => setState('view')}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-pearl hover:border-navy-900/25 font-sans text-ink-soft hover:text-navy-900 transition-all"
                  style={{fontSize: '0.8rem'}}
                >
                  <X size={13} />
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes cardEnter {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </article>
  );
}