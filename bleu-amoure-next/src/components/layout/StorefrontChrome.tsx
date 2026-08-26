"use client";

import {
  ChevronDown,
  X,
} from "lucide-react";

import {
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  usePathname,
} from "next/navigation";

import {
  SiteHeader,
} from "@/components/layout/SiteHeader";

import {
  collectionNavigation,
  primaryNavigation,
} from "@/components/layout/navigation";

import {
  cn,
} from "@/lib/utils";

import {
  AnnouncementBar,
} from "./AnnouncementBar";

import {
  LocalizedLink,
} from "@/lib/LocalizedLink";

import {
  Footer,
} from "./SiteFooter";

import {
  CartDrawer,
} from "@/features/cart/components/CartDrawer";
import { Market } from "@/features/markets/market.types";

type Panel =
  | "mobile-menu"
  | "search"
  | "cart"
  | null;

type StorefrontChromeProps = {
  children: ReactNode;
  isAuthenticated: boolean;
  market: Market
};

function isAccountRoute(
  pathname: string,
) {
  const segments =
    pathname
      .split("/")
      .filter(Boolean);

  return (
    segments[0] === "account" ||
    segments[1] === "account"
  );
}

export function StorefrontChrome({
  children,
  isAuthenticated,
  market
}: StorefrontChromeProps) {
  const pathname =
    usePathname();

  const accountRoute =
    isAccountRoute(pathname);

  const [
    activePanel,
    setActivePanel,
  ] = useState<Panel>(null);

  useEffect(() => {
    if (!activePanel) {
      return;
    }

    const closeOnEscape = (
      event: KeyboardEvent,
    ) => {
      if (
        event.key === "Escape"
      ) {
        setActivePanel(null);
      }
    };

    document.body.style.overflow =
      "hidden";

    window.addEventListener(
      "keydown",
      closeOnEscape,
    );

    return () => {
      document.body.style.overflow =
        "";

      window.removeEventListener(
        "keydown",
        closeOnEscape,
      );
    };
  }, [activePanel]);

  if (accountRoute) {
    return <main>{children}</main>;
  }

  return (
    <>
      <AnnouncementBar />

      <SiteHeader
        isAuthenticated={
          isAuthenticated
        }
        onOpenMobileMenu={() =>
          setActivePanel(
            "mobile-menu",
          )
        }
        onOpenSearch={() =>
          setActivePanel("search")
        }
        onOpenCart={() =>
          setActivePanel("cart")
        }
      />

      <main>{children}</main>

      <Footer activeCountryCode={market.countryCode} />

      <Overlay
        open={
          activePanel ===
          "mobile-menu"
        }
        onClose={() =>
          setActivePanel(null)
        }
        side="left"
        title="Menu"
      >
        <MobileMenu
          isAuthenticated={
            isAuthenticated
          }
          onNavigate={() =>
            setActivePanel(null)
          }
        />
      </Overlay>

      <Overlay
        open={
          activePanel === "search"
        }
        onClose={() =>
          setActivePanel(null)
        }
        title="Search"
      >
        <div className="p-6">
          <input
            type="search"
            autoFocus
            placeholder="Search coming soon"
            aria-label="Search"
            className="w-full rounded-xl border border-pearl bg-ivory-dark px-4 py-3 text-ink outline-none placeholder:text-ink-muted focus:border-gold-500/50"
          />

          <p className="mt-4 text-sm text-ink-muted">
            Search will be added in a later release.
          </p>
        </div>
      </Overlay>

      <Overlay
        open={
          activePanel === "cart"
        }
        onClose={() =>
          setActivePanel(null)
        }
        title="Your Cart"
      >
        <CartDrawer
          onViewCart={() =>
            setActivePanel(null)
          }
        />
      </Overlay>
    </>
  );
}

function Overlay({
  open,
  onClose,
  side = "right",
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  side?: "left" | "right";
  title: string;
  children: ReactNode;
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label={`Close ${title}`}
        onClick={onClose}
        className="absolute inset-0 bg-navy-950/35 backdrop-blur-[1px]"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          "absolute top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl",
          side === "right"
            ? "right-0"
            : "left-0",
        )}
      >
        <div className="flex items-center justify-between border-b border-pearl px-6 py-5">
          <h2 className="font-serif text-2xl font-light text-navy-900">
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="rounded-lg p-2 text-ink-soft transition-colors hover:text-gold-600"
          >
            <X
              size={20}
              strokeWidth={1.5}
            />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {children}
        </div>
      </section>
    </div>
  );
}

function MobileMenu({
  isAuthenticated,
  onNavigate,
}: {
  isAuthenticated: boolean;
  onNavigate: () => void;
}) {
  const [
    collectionsOpen,
    setCollectionsOpen,
  ] = useState(false);

  return (
    <nav
      className="py-2"
      aria-label="Mobile navigation"
    >
      <div className="border-b border-pearl/50">
        <button
          type="button"
          onClick={() =>
            setCollectionsOpen(
              (open) => !open,
            )
          }
          aria-expanded={
            collectionsOpen
          }
          className="flex w-full items-center justify-between px-6 py-4 text-left"
        >
          <span className="text-sm font-medium uppercase tracking-wider text-navy-900">
            Collections
          </span>

          <ChevronDown
            size={16}
            className={cn(
              "text-gold-600 transition-transform",
              collectionsOpen &&
                "rotate-180",
            )}
          />
        </button>

        {collectionsOpen && (
          <div className="pb-3">
            <LocalizedLink
              href="/collections/all"
              onClick={onNavigate}
              className="block bg-ivory-dark px-8 py-3 text-sm font-medium text-gold-700"
            >
              View all collections
            </LocalizedLink>

            {collectionNavigation.map(
              (item) => (
                <LocalizedLink
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className="block px-8 py-2.5 text-sm text-ink-soft transition-colors hover:bg-ivory-dark hover:text-navy-900"
                >
                  {item.label}
                </LocalizedLink>
              ),
            )}
          </div>
        )}
      </div>

      {primaryNavigation.map(
        (item) => (
          <LocalizedLink
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className="block border-b border-pearl/50 px-6 py-4 text-sm font-medium uppercase tracking-wider text-navy-900"
          >
            {item.label}
          </LocalizedLink>
        ),
      )}

      <div className="mt-5 border-t border-pearl/50 px-6 pt-4">
        <LocalizedLink
          href={
            isAuthenticated
              ? "/account"
              : "/account/login"
          }
          onClick={onNavigate}
          className="block rounded-lg px-4 py-3 text-sm text-ink-soft hover:bg-ivory-dark hover:text-navy-900"
        >
          {isAuthenticated
            ? "My Account"
            : "Sign In"}
        </LocalizedLink>

        <LocalizedLink
          href="/wishlist"
          onClick={onNavigate}
          className="block rounded-lg px-4 py-3 text-sm text-ink-soft hover:bg-ivory-dark hover:text-navy-900"
        >
          Wishlist
        </LocalizedLink>

        <LocalizedLink
          href="/cart"
          onClick={onNavigate}
          className="block rounded-lg px-4 py-3 text-sm text-ink-soft hover:bg-ivory-dark hover:text-navy-900"
        >
          Cart
        </LocalizedLink>
      </div>
    </nav>
  );
}