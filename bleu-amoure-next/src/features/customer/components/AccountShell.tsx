"use client";

import { Menu } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  useEffect,
  useState,
} from "react";

import {
  AccountSidebar,
} from "./AccountSidebar";

import { LocalizedLink } from "@/lib/LocalizedLink";
import type { SidebarCustomer } from "./AccountSidebar";

type AccountShellProps = {
  customer: SidebarCustomer;
  locale: string;
  children: React.ReactNode;
};

export function AccountShell({
  customer,
  locale,
  children,
}: AccountShellProps) {
  const pathname = usePathname();
  const searchParams =
    useSearchParams();

  const [
    sidebarOpen,
    setSidebarOpen,
  ] = useState(false);

  const [
    showWelcome,
    setShowWelcome,
  ] = useState(
    searchParams.get("welcome") ===
      "true",
  );

  // Same behavior as Remix:
  // close mobile drawer when account route changes.
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  // Same 4.5s welcome toast behavior.
  useEffect(() => {
    if (!showWelcome) {
      return;
    }

    const timeout = window.setTimeout(
      () => setShowWelcome(false),
      4500,
    );

    return () =>
      window.clearTimeout(timeout);
  }, [showWelcome]);

  return (
    <>
      {showWelcome && (
        <WelcomeToast
          name={customer.firstName}
          onDismiss={() =>
            setShowWelcome(false)
          }
        />
      )}

      <div
        className="flex min-h-screen bg-ivory"
        style={{
          animation:
            "layoutFade 0.35s ease both",
        }}
      >
        <AccountSidebar
          customer={customer}
          locale={locale}
          open={sidebarOpen}
          onClose={() =>
            setSidebarOpen(false)
          }
        />

        <div className="flex-1 min-w-0 flex flex-col">
          {/* Mobile account header */}
          <div className="sticky top-0 z-20 flex items-center justify-between px-4 py-4 bg-white border-b border-pearl">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setSidebarOpen(true)
                }
                aria-label="Open account menu"
                className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-navy-900/5 text-ink-soft hover:text-navy-900 transition-colors"
              >
                <Menu
                  size={20}
                  strokeWidth={1.5}
                />
              </button>

              <LocalizedLink
                href={`/`}
                className="flex items-baseline gap-1"
                aria-label="Go to homepage"
              >
                <span className="font-serif text-lg font-light text-navy-900">
                  Bleu
                </span>

                <span className="font-serif text-lg font-light text-gold-500 ml-0.5">
                  Amoure
                </span>
              </LocalizedLink>
            </div>

            <LocalizedLink
              href={`/collections/all`}
              className="font-sans text-[11px] tracking-[0.14em] uppercase text-ink-soft hover:text-navy-900 transition-colors"
            >
              Shop
            </LocalizedLink>
          </div>

          <main
            id="account-main"
            className="flex-1"
          >
            {children}
          </main>
        </div>
      </div>

      <style jsx global>{`
        @keyframes layoutFade {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes toastEnter {
          from {
            opacity: 0;
            transform: translateY(10px)
              scale(0.97);
          }

          to {
            opacity: 1;
            transform: translateY(0)
              scale(1);
          }
        }
      `}</style>
    </>
  );
}

function WelcomeToast({
  name,
  onDismiss,
}: {
  name?: string | null;
  onDismiss: () => void;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-4 pl-4 pr-5 py-4 bg-navy-900 rounded-2xl shadow-luxury max-w-xs w-full"
      style={{
        animation:
          "toastEnter 0.5s cubic-bezier(0.16,1,0.3,1) both",
      }}
    >
      <div className="w-9 h-9 rounded-full bg-gold-500/12 border border-gold-500/25 flex items-center justify-center flex-shrink-0">
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M7 1L8.5 5.5H13L9.5 8.5L11 13L7 10L3 13L4.5 8.5L1 5.5H5.5L7 1Z"
            stroke="#C9A84C"
            strokeWidth="0.75"
            fill="rgba(201,168,76,0.1)"
          />
        </svg>
      </div>

      <div className="flex-1 min-w-0">
        <p
          className="font-sans font-medium text-ivory"
          style={{
            fontSize: "0.875rem",
          }}
        >
          {name
            ? `Welcome, ${name}.`
            : "Welcome to Bleu Amoure."}
        </p>

        <p
          className="font-sans text-ivory/40 mt-0.5"
          style={{
            fontSize: "0.75rem",
          }}
        >
          Your account is ready.
        </p>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className="flex-shrink-0 text-ivory/30 hover:text-ivory/70 transition-colors"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M1 1l10 10M11 1L1 11"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}