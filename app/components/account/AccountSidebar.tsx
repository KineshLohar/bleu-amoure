/**
 * ACCOUNT SIDEBAR — Bleu Amoure
 *
 * Left navigation panel for all /account/* pages.
 * Desktop: fixed sticky sidebar.
 * Mobile: slide-over drawer triggered by header button.
 */

import {Form, NavLink, useLocation} from 'react-router';
import {
  ShoppingBag,
  MapPin,
  User,
  LogOut,
  Heart,
  X,
  ChevronRight,
} from 'lucide-react';
import {cn} from '~/lib/utils';

// ── Types ─────────────────────────────────────────────────────────────────────

interface SidebarCustomer {
  firstName?: string | null;
  lastName?:  string | null;
  email:      string;
}

interface AccountSidebarProps {
  customer:   SidebarCustomer;
  open?:      boolean;            // mobile drawer open state
  onClose?:   () => void;
}

// ── Nav items ─────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  {
    to:    '/account/orders',
    label: 'Orders',
    icon:  ShoppingBag,
    description: 'Track and review purchases',
  },
  {
    to:    '/account/addresses',
    label: 'Addresses',
    icon:  MapPin,
    description: 'Saved delivery addresses',
  },
  {
    to:    '/account/profile',
    label: 'Profile',
    icon:  User,
    description: 'Name, email, preferences',
  },
  {
    to:    '/account/wishlist',
    label: 'Wishlist',
    icon:  Heart,
    description: 'Saved pieces',
    soon:  true,
  },
] as const;

// ── Avatar ────────────────────────────────────────────────────────────────────

function CustomerAvatar({customer}: {customer: SidebarCustomer}) {
  const initials = [customer.firstName, customer.lastName]
    .filter(Boolean)
    .map((n) => n![0].toUpperCase())
    .join('') || customer.email[0].toUpperCase();

  const displayName = [customer.firstName, customer.lastName]
    .filter(Boolean)
    .join(' ') || 'Account';

  return (
    <div className="flex items-center gap-4 p-6 border-b border-white/8">
      {/* Initials circle */}
      <div
        className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center flex-shrink-0 shadow-lg"
        aria-hidden="true"
      >
        <span
          className="font-serif text-navy-950 font-light"
          style={{fontSize: '1.125rem', lineHeight: 1}}
        >
          {initials}
        </span>
      </div>

      {/* Name + email */}
      <div className="min-w-0">
        <p
          className="font-sans font-semibold text-ivory truncate"
          style={{fontSize: '0.9375rem'}}
        >
          {displayName}
        </p>
        <p
          className="font-sans text-ivory/40 truncate"
          style={{fontSize: '0.775rem'}}
        >
          {customer.email}
        </p>
      </div>
    </div>
  );
}

// ── Nav link ──────────────────────────────────────────────────────────────────

function SidebarNavLink({
  item,
  onClose,
}: {
  item: (typeof NAV_ITEMS)[number];
  onClose?: () => void;
}) {
  const Icon = item.icon;

  if ('soon' in item && item.soon) {
    return (
      <div className="flex items-center gap-4 px-5 py-4 rounded-xl opacity-35 cursor-not-allowed">
        <div className="w-9 h-9 rounded-lg bg-white/6 flex items-center justify-center flex-shrink-0">
          <Icon size={17} strokeWidth={1.5} className="text-ivory/60" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-sans text-ivory/60" style={{fontSize: '0.875rem'}}>
            {item.label}
          </p>
        </div>
        <span
          className="font-sans bg-gold-500/15 text-gold-400 px-2 py-0.5 rounded-full flex-shrink-0"
          style={{fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase'}}
        >
          Soon
        </span>
      </div>
    );
  }

  return (
    <NavLink
      to={item.to}
      onClick={onClose}
      className={({isActive}) =>
        cn(
          'group flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-200',
          isActive
            ? 'bg-white/10 shadow-sm'
            : 'hover:bg-white/6',
        )
      }
    >
      {({isActive}) => (
        <>
          {/* Icon container */}
          <div
            className={cn(
              'w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200',
              isActive
                ? 'bg-gold-500/20'
                : 'bg-white/6 group-hover:bg-white/10',
            )}
          >
            <Icon
              size={17}
              strokeWidth={1.5}
              className={cn(
                'transition-colors duration-200',
                isActive ? 'text-gold-400' : 'text-ivory/60 group-hover:text-ivory',
              )}
            />
          </div>

          {/* Label + description */}
          <div className="min-w-0 flex-1">
            <p
              className={cn(
                'font-sans transition-colors duration-200',
                isActive ? 'text-ivory font-medium' : 'text-ivory/70 group-hover:text-ivory',
              )}
              style={{fontSize: '0.875rem'}}
            >
              {item.label}
            </p>
          </div>

          {/* Active indicator */}
          <ChevronRight
            size={14}
            className={cn(
              'flex-shrink-0 transition-all duration-200',
              isActive
                ? 'text-gold-400 opacity-100'
                : 'text-ivory/20 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5',
            )}
          />
        </>
      )}
    </NavLink>
  );
}

// ── Sidebar body ──────────────────────────────────────────────────────────────

function SidebarBody({
  customer,
  onClose,
}: {
  customer: SidebarCustomer;
  onClose?: () => void;
}) {
  return (
    <div className="flex flex-col h-full bg-navy-950">
      {/* Logo — desktop */}
      {/* <div className="hidden lg:flex items-center px-6 py-6 border-b border-white/8">
        <div className="flex items-baseline gap-1">
          <span className="font-serif text-xl font-light text-ivory">Bleu</span>
          <span className="font-serif text-xl font-light text-gold-400 ml-1">Amoure</span>
        </div>
      </div> */}

      {/* Mobile header */}
      <div className="flex lg:hidden items-center justify-between px-5 py-4 border-b border-white/8">
        <span
          className="font-sans text-ivory/40"
          style={{fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase'}}
        >
          My Account
        </span>
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/8 text-ivory/60 hover:text-ivory transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      {/* Customer avatar */}
      <CustomerAvatar customer={customer} />

      {/* Navigation */}
      <nav
        className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-hide"
        aria-label="Account navigation"
      >
        {NAV_ITEMS.map((item) => (
          <SidebarNavLink key={item.to} item={item} onClose={onClose} />
        ))}
      </nav>

      {/* Gold divider */}
      <div className="mx-5 h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />

      {/* Logout */}
      <div className="px-3 py-4">
        <Form method="POST" action="/account/logout">
          <button
            type="submit"
            className="group w-full cursor-pointer flex items-center gap-4 px-5 py-4 rounded-xl hover:bg-red-500/8 transition-all duration-200"
          >
            <div className="w-9 h-9 rounded-lg bg-white/6 group-hover:bg-red-500/15 flex items-center justify-center flex-shrink-0 transition-colors">
              <LogOut size={17} strokeWidth={1.5} className="text-ivory/50 group-hover:text-red-400 transition-colors" />
            </div>
            <span
              className="font-sans text-ivory/50 group-hover:text-red-400 transition-colors"
              style={{fontSize: '0.875rem'}}
            >
              Sign Out
            </span>
          </button>
        </Form>
      </div>

      {/* Bottom brand note */}
      <div className="px-6 pb-6 pt-2">
        <p
          className="font-sans text-ivory/75 text-center"
          style={{fontSize: '0.675rem', letterSpacing: '0.1em'}}
        >
          © {new Date().getFullYear()} Bleu Amoure
        </p>
      </div>
    </div>
  );
}

// ── Exported component ────────────────────────────────────────────────────────

export function AccountSidebar({customer, open = false, onClose}: AccountSidebarProps) {
  return (
    <>
      {/* Desktop sticky sidebar */}
      <aside className="hidden lg:flex flex-col w-64 xl:w-72 flex-shrink-0 sticky top-0 h-screen overflow-hidden">
        <SidebarBody customer={customer} />
      </aside>

      {/* Mobile: backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={cn(
          'lg:hidden fixed inset-0 z-40 bg-navy-950/70 backdrop-blur-sm transition-opacity duration-300',
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        )}
      />

      {/* Mobile: slide-over */}
      <div
        className={cn(
          'lg:hidden fixed top-0 left-0 bottom-0 z-50 w-72 flex flex-col transition-transform duration-400',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
        style={{transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
      >
        <SidebarBody customer={customer} onClose={onClose} />
      </div>
    </>
  );
}