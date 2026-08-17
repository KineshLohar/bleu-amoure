"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {
  ChevronRight,
  Heart,
  LogOut,
  MapPin,
  ShoppingBag,
  User,
  X,
} from "lucide-react";

import {cn} from "@/lib/utils";
import { LocalizedLink } from "@/lib/LocalizedLink";

export type SidebarCustomer = {
  firstName?: string | null;
  lastName?: string | null;
  email: string;
};

type AccountSidebarProps = {
  customer: SidebarCustomer;
  locale: string;
  open?: boolean;
  onClose?: () => void;
};

const NAV_ITEMS = [
  {
    segment: "orders",
    label: "Orders",
    icon: ShoppingBag,
  },
  {
    segment: "addresses",
    label: "Addresses",
    icon: MapPin,
  },
  {
    segment: "profile",
    label: "Profile",
    icon: User,
  },
] as const;

function accountPath(
  locale: string,
  segment?: string,
) {
  return segment
    ? `/${locale}/account/${segment}`
    : `/${locale}/account`;
}

function CustomerAvatar({
  customer,
}: {
  customer: SidebarCustomer;
}) {
  const initials =
    [
      customer.firstName,
      customer.lastName,
    ]
      .filter(Boolean)
      .map((name) =>
        name![0].toUpperCase(),
      )
      .join("") ||
    customer.email[0]?.toUpperCase() ||
    "A";

  const displayName =
    [
      customer.firstName,
      customer.lastName,
    ]
      .filter(Boolean)
      .join(" ") || "Account";

  return (
    <div className="flex items-center gap-4 p-6 border-b border-white/8">
      <div
        className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center flex-shrink-0 shadow-lg"
        aria-hidden="true"
      >
        <span
          className="font-serif text-navy-950 font-light"
          style={{
            fontSize: "1.125rem",
            lineHeight: 1,
          }}
        >
          {initials}
        </span>
      </div>

      <div className="min-w-0">
        <p
          className="font-sans font-semibold text-ivory truncate"
          style={{
            fontSize: "0.9375rem",
          }}
        >
          {displayName}
        </p>

        <p
          className="font-sans text-ivory/40 truncate"
          style={{
            fontSize: "0.775rem",
          }}
        >
          {customer.email}
        </p>
      </div>
    </div>
  );
}

function SidebarNavLink({
  locale,
  segment,
  label,
  Icon,
  onClose,
}: {
  locale: string;
  segment: string;
  label: string;
  Icon: typeof ShoppingBag;
  onClose?: () => void;
}) {
  const pathname = usePathname();

  const href = accountPath(
    locale,
    segment,
  );

  const isActive =
    pathname === href ||
    pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onClose}
      className={cn(
        "group flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-200",
        isActive
          ? "bg-white/10 shadow-sm"
          : "hover:bg-white/6",
      )}
    >
      <div
        className={cn(
          "w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200",
          isActive
            ? "bg-gold-500/20"
            : "bg-white/6 group-hover:bg-white/10",
        )}
      >
        <Icon
          size={17}
          strokeWidth={1.5}
          className={cn(
            "transition-colors duration-200",
            isActive
              ? "text-gold-400"
              : "text-ivory/60 group-hover:text-ivory",
          )}
        />
      </div>

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "font-sans transition-colors duration-200",
            isActive
              ? "text-ivory font-medium"
              : "text-ivory/70 group-hover:text-ivory",
          )}
          style={{
            fontSize: "0.875rem",
          }}
        >
          {label}
        </p>
      </div>

      <ChevronRight
        size={14}
        className={cn(
          "flex-shrink-0 transition-all duration-200",
          isActive
            ? "text-gold-400 opacity-100"
            : "text-ivory/20 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5",
        )}
      />
    </Link>
  );
}

function SidebarBody({
  customer,
  locale,
  onClose,
}: {
  customer: SidebarCustomer;
  locale: string;
  onClose?: () => void;
}) {
  return (
    <div className="flex flex-col h-full bg-navy-950">
      {/* Mobile header */}
      <div className="flex lg:hidden items-center justify-between px-5 py-4 border-b border-white/8">
        <span
          className="font-sans text-ivory/40"
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          My Account
        </span>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/8 text-ivory/60 hover:text-ivory transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      <CustomerAvatar
        customer={customer}
      />

      <nav
        className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-hide"
        aria-label="Account navigation"
      >
        {NAV_ITEMS.map((item) => (
          <SidebarNavLink
            key={item.segment}
            locale={locale}
            segment={item.segment}
            label={item.label}
            Icon={item.icon}
            onClose={onClose}
          />
        ))}

        <LocalizedLink
          href={`/wishlist`}
          onClick={onClose}
          className="group flex items-center gap-4 px-5 py-4 rounded-xl hover:bg-white/6 transition-all duration-200"
        >
          <div className="w-9 h-9 rounded-lg bg-white/6 group-hover:bg-white/10 flex items-center justify-center flex-shrink-0">
            <Heart
              size={17}
              strokeWidth={1.5}
              className="text-ivory/60 group-hover:text-ivory"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p
              className="font-sans text-ivory/70 group-hover:text-ivory"
              style={{
                fontSize: "0.875rem",
              }}
            >
              Wishlist
            </p>
          </div>

          <ChevronRight
            size={14}
            className="text-ivory/20 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5"
          />
        </LocalizedLink>
      </nav>

      <div className="mx-5 h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />

      {/* Existing V3 logout route */}
      <div className="px-3 py-4">
        <a
          href="/api/customer/logout"
          className="group w-full flex items-center gap-4 px-5 py-4 rounded-xl hover:bg-red-500/8 transition-all duration-200"
        >
          <div className="w-9 h-9 rounded-lg bg-white/6 group-hover:bg-red-500/15 flex items-center justify-center flex-shrink-0 transition-colors">
            <LogOut
              size={17}
              strokeWidth={1.5}
              className="text-ivory/50 group-hover:text-red-400 transition-colors"
            />
          </div>

          <span
            className="font-sans text-ivory/50 group-hover:text-red-400 transition-colors"
            style={{
              fontSize: "0.875rem",
            }}
          >
            Sign Out
          </span>
        </a>
      </div>

      <div className="px-6 pb-6 pt-2">
        <p
          className="font-sans text-ivory/75 text-center"
          style={{
            fontSize: "0.675rem",
            letterSpacing: "0.1em",
          }}
        >
          © {new Date().getFullYear()} Bleu Amoure
        </p>
      </div>
    </div>
  );
}

export function AccountSidebar({
  customer,
  locale,
  open = false,
  onClose,
}: AccountSidebarProps) {
  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:flex flex-col w-64 xl:w-72 flex-shrink-0 sticky top-0 h-screen overflow-hidden">
        <SidebarBody
          customer={customer}
          locale={locale}
        />
      </aside>

      {/* Mobile backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={cn(
          "lg:hidden fixed inset-0 z-40 bg-navy-950/70 backdrop-blur-sm transition-opacity duration-300",
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
      />

      {/* Mobile drawer */}
      <div
        className={cn(
          "lg:hidden fixed top-0 left-0 bottom-0 z-50 w-72 flex flex-col transition-transform duration-400",
          open
            ? "translate-x-0"
            : "-translate-x-full",
        )}
        style={{
          transitionTimingFunction:
            "cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <SidebarBody
          customer={customer}
          locale={locale}
          onClose={onClose}
        />
      </div>
    </>
  );
}