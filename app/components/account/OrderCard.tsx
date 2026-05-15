/**
 * ORDER CARD — Bleu Amoure
 *
 * Single order display card for the orders list.
 * Shows: order number, date, status badges, line item thumbnails, total.
 */

import {Link} from 'react-router';
import {Package, ChevronRight} from 'lucide-react';
import {cn} from '~/lib/utils';
import type {CustomerOrder} from '~/lib/customer/customer.types';

// ── Status badge ──────────────────────────────────────────────────────────────

function StatusBadge({
  label,
  variant,
}: {
  label: string;
  variant: 'success' | 'pending' | 'warning' | 'neutral';
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 rounded-full font-sans font-medium',
        variant === 'success' && 'bg-green-50 text-green-700 border border-green-100',
        variant === 'pending' && 'bg-gold-500/10 text-gold-700 border border-gold-500/20',
        variant === 'warning' && 'bg-amber-50 text-amber-700 border border-amber-100',
        variant === 'neutral' && 'bg-ivory-dark text-ink-soft border border-pearl',
      )}
      style={{fontSize: '0.7rem', letterSpacing: '0.06em'}}
    >
      {label}
    </span>
  );
}

function getFinancialVariant(status?: string | null): 'success' | 'pending' | 'warning' | 'neutral' {
  if (!status) return 'neutral';
  const s = status.toLowerCase();
  if (s === 'paid')    return 'success';
  if (s === 'pending') return 'pending';
  if (s === 'refunded' || s === 'partially_refunded') return 'warning';
  return 'neutral';
}

function getFulfillmentVariant(status?: string | null): 'success' | 'pending' | 'warning' | 'neutral' {
  if (!status) return 'neutral';
  const s = status.toLowerCase();
  if (s === 'fulfilled')          return 'success';
  if (s === 'unfulfilled')        return 'pending';
  if (s === 'partially_fulfilled') return 'pending';
  if (s === 'in_transit')         return 'pending';
  return 'neutral';
}

function formatFinancialStatus(status?: string | null): string {
  if (!status) return 'Unknown';
  return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase().replace(/_/g, ' ');
}

function formatFulfillmentStatus(status?: string | null): string {
  if (!status) return 'Processing';
  return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase().replace(/_/g, ' ');
}

// ── Price formatter ───────────────────────────────────────────────────────────

function formatOrderPrice(money?: {amount: string; currencyCode: string} | null): string {
  if (!money) return '—';
  return new Intl.NumberFormat('en-IN', {
    style:    'currency',
    currency: money.currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(parseFloat(money.amount));
}

// ── Exported card ─────────────────────────────────────────────────────────────

interface OrderCardProps {
  order: CustomerOrder;
  index?: number;
}

export function OrderCard({order, index = 0}: OrderCardProps) {
  const lineItems   = order.lineItems?.nodes ?? [];
  const previewItems = lineItems.slice(0, 3);
  const extraCount   = Math.max(0, lineItems.length - 3);

  const orderId  = btoa(order.id);
  const dateStr  = new Date(order.processedAt).toLocaleDateString('en-IN', {
    day:   'numeric',
    month: 'long',
    year:  'numeric',
  });

  return (
    <article
      className="group bg-white rounded-2xl border border-pearl hover:border-navy-900/15 hover:shadow-luxury transition-all duration-300"
      style={{
        animation: 'cardEnter 0.5s cubic-bezier(0.16,1,0.3,1) both',
        animationDelay: `${index * 60}ms`,
      }}
    >
      {/* ── Top row: order meta ─────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4 border-b border-pearl">
        <div>
          {/* Order number */}
          <p
            className="font-sans font-semibold text-navy-900 mb-1"
            style={{fontSize: '0.9375rem'}}
          >
            Order #{order.orderNumber}
          </p>

          {/* Date */}
          <p className="font-sans text-ink-muted" style={{fontSize: '0.8rem'}}>
            {dateStr}
          </p>
        </div>

        {/* Total */}
        <div className="text-right flex-shrink-0">
          <p
            className="font-serif text-navy-900 font-light"
            style={{fontSize: '1.125rem'}}
          >
            {formatOrderPrice(order.currentTotalPrice)}
          </p>
          <p className="font-sans text-ink-muted mt-0.5" style={{fontSize: '0.75rem'}}>
            {order.lineItems?.nodes?.length ?? 0}{' '}
            {(order.lineItems?.nodes?.length ?? 0) === 1 ? 'piece' : 'pieces'}
          </p>
        </div>
      </div>

      {/* ── Middle: items preview + status ─────────────────────── */}
      <div className="flex items-center justify-between gap-4 px-6 py-4">
        {/* Thumbnail strip */}
        <div className="flex items-center gap-2">
          {previewItems.map((item, i) => (
            <div
              key={i}
              className="w-12 h-14 rounded-lg overflow-hidden bg-ivory-dark flex-shrink-0 border border-pearl"
            >
              {item.variant?.image?.url ? (
                <img
                  src={item.variant.image.url}
                  alt={item.variant.image.altText ?? item.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Package size={14} className="text-ink-muted/40" strokeWidth={1.5} />
                </div>
              )}
            </div>
          ))}

          {extraCount > 0 && (
            <div className="w-12 h-14 rounded-lg bg-ivory-dark border border-pearl flex items-center justify-center flex-shrink-0">
              <span className="font-sans text-ink-muted" style={{fontSize: '0.7rem'}}>
                +{extraCount}
              </span>
            </div>
          )}
        </div>

        {/* Status badges */}
        <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
          <StatusBadge
            label={formatFinancialStatus(order.financialStatus)}
            variant={getFinancialVariant(order.financialStatus)}
          />
          <StatusBadge
            label={formatFulfillmentStatus(order.fulfillmentStatus)}
            variant={getFulfillmentVariant(order.fulfillmentStatus)}
          />
        </div>
      </div>

      {/* ── Bottom: CTA ─────────────────────────────────────────── */}
      <div className="px-6 pb-5">
        <Link
          to={`/account/orders/${orderId}`}
          className="group/link inline-flex items-center gap-2 font-sans text-gold-700 hover:text-gold-600 transition-colors"
          style={{fontSize: '0.775rem', letterSpacing: '0.08em'}}
        >
          <span className="border-b border-gold-500/30 group-hover/link:border-gold-500 pb-px transition-colors">
            View Order Details
          </span>
          <ChevronRight
            size={13}
            className="group-hover/link:translate-x-0.5 transition-transform"
          />
        </Link>
      </div>

      <style>{`
        @keyframes cardEnter {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </article>
  );
}