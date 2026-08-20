"use client";

import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
} from "lucide-react";

import {
  usePathname,
} from "next/navigation";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  collectionNavigation,
  primaryNavigation,
} from "@/components/layout/navigation";

import {
  LocalizedLink,
} from "@/lib/LocalizedLink";

import {
  cn,
} from "@/lib/utils";

import {
  useCart,
} from "@/features/cart/components/CartProvider";

type SiteHeaderProps = {
  isAuthenticated: boolean;
  onOpenMobileMenu: () => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
};

export function SiteHeader({
  isAuthenticated,
  onOpenMobileMenu,
  onOpenSearch,
  onOpenCart,
}: SiteHeaderProps) {
  const pathname =
    usePathname();

  const {
    cart,
  } = useCart();

  const cartQuantity =
    cart?.totalQuantity ?? 0;

  const [scrolled, setScrolled] =
    useState(false);

  const [
    collectionsOpen,
    setCollectionsOpen,
  ] = useState(false);

  const closeTimer =
    useRef<ReturnType<
      typeof setTimeout
    > | null>(null);

  const isHome =
    pathname === "/" ||
    pathname.endsWith("/");

  const isTransparent =
    isHome && !scrolled;

  const isCartPage =
    pathname.endsWith("/cart");

  useEffect(() => {
    const updateHeader = () =>
      setScrolled(
        window.scrollY > 70,
      );

    updateHeader();

    window.addEventListener(
      "scroll",
      updateHeader,
      {
        passive: true,
      },
    );

    return () =>
      window.removeEventListener(
        "scroll",
        updateHeader,
      );
  }, []);

  useEffect(() => {
    setCollectionsOpen(false);
  }, [pathname]);

  function openCollections() {
    if (closeTimer.current) {
      clearTimeout(
        closeTimer.current,
      );
    }

    setCollectionsOpen(true);
  }

  function closeCollections() {
    closeTimer.current =
      setTimeout(() => {
        setCollectionsOpen(false);
      }, 140);
  }

  const textClass =
    isTransparent
      ? "text-ivory/90"
      : "text-ink";

  const iconClass =
    isTransparent
      ? "text-ivory/90"
      : "text-ink-soft";

  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex h-[72px] items-center transition-all duration-300",
        isTransparent
          ? "bg-transparent"
          : "border-b border-pearl bg-ivory/95 backdrop-blur-xl",
      )}
    >
      <div className="container-bleu flex w-full items-center gap-2">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg transition-colors lg:hidden",
            iconClass,
            "hover:text-gold-500",
          )}
        >
          <Menu
            size={22}
            strokeWidth={1.5}
          />
        </button>

        <LocalizedLink
          href="/"
          aria-label="Bleu Amoure home"
          className="flex shrink-0 items-baseline gap-1"
        >
          <span
            className={cn(
              "font-serif text-2xl font-light tracking-tight",
              isTransparent
                ? "text-ivory"
                : "text-navy-900",
            )}
          >
            Bleu
          </span>

          <span
            className={cn(
              "font-serif text-2xl font-light tracking-tight",
              isTransparent
                ? "text-gold-300"
                : "text-gold-500",
            )}
          >
            Amoure
          </span>
        </LocalizedLink>

        <nav
          aria-label="Primary navigation"
          className="hidden flex-1 items-center justify-center lg:flex"
        >
          <div
            className="relative"
            onMouseEnter={
              openCollections
            }
            onMouseLeave={
              closeCollections
            }
          >
            <button
              type="button"
              aria-expanded={
                collectionsOpen
              }
              onClick={() =>
                setCollectionsOpen(
                  (open) => !open,
                )
              }
              className={cn(
                "flex items-center gap-1 rounded-lg px-3.5 py-2",
                "text-[0.75rem] font-medium uppercase tracking-[0.08em]",
                "transition-colors hover:text-gold-600",
                textClass,
                collectionsOpen &&
                  "text-gold-600",
              )}
            >
              Collections

              <ChevronDown
                size={14}
                className={cn(
                  "transition-transform",
                  collectionsOpen &&
                    "rotate-180",
                )}
              />
            </button>

            {collectionsOpen && (
              <div className="absolute left-1/2 top-full mt-3 w-[480px] -translate-x-1/2 rounded-2xl border border-pearl bg-white p-6 shadow-luxury">
                <div className="grid grid-cols-2 gap-2">
                  {collectionNavigation.map(
                    (item) => (
                      <LocalizedLink
                        key={item.href}
                        href={item.href}
                        className="rounded-lg px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-ivory-dark hover:text-gold-700"
                      >
                        {item.label}
                      </LocalizedLink>
                    ),
                  )}
                </div>

                <div className="my-4 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

                <LocalizedLink
                  href="/collections/all"
                  className="text-xs font-medium uppercase tracking-wider text-gold-700 transition-colors hover:text-gold-500"
                >
                  View all collections →
                </LocalizedLink>
              </div>
            )}
          </div>

          {primaryNavigation.map(
            (item) => (
              <LocalizedLink
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-[0.75rem] font-medium uppercase tracking-[0.08em]",
                  "transition-colors hover:text-gold-600",
                  textClass,
                )}
              >
                {item.label}
              </LocalizedLink>
            ),
          )}
        </nav>

        <div
          className={cn(
            "ml-auto flex items-center gap-0.5",
            iconClass,
          )}
        >
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open search"
            className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:text-gold-600"
          >
            <Search
              size={18}
              strokeWidth={1.6}
            />
          </button>

          <LocalizedLink
            href="/wishlist"
            aria-label="Wishlist"
            className="hidden h-10 w-10 items-center justify-center rounded-lg transition-colors hover:text-gold-600 sm:flex"
          >
            <Heart
              size={18}
              strokeWidth={1.6}
            />
          </LocalizedLink>

          <LocalizedLink
            href={
              isAuthenticated
                ? "/account/profile"
                : "/account/login"
            }
            aria-label={
              isAuthenticated
                ? "My account"
                : "Sign in"
            }
            className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:text-gold-600"
          >
            <User
              size={18}
              strokeWidth={1.6}
            />
          </LocalizedLink>

          {isCartPage ? (
            <LocalizedLink
              href="/cart"
              aria-label={`Cart with ${cartQuantity} items`}
              className="relative flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:text-gold-600"
            >
              <ShoppingBag
                size={19}
                strokeWidth={1.6}
              />

              <CartBadge
                quantity={
                  cartQuantity
                }
              />
            </LocalizedLink>
          ) : (
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open cart with ${cartQuantity} items`}
              className="relative flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:text-gold-600"
            >
              <ShoppingBag
                size={19}
                strokeWidth={1.6}
              />

              <CartBadge
                quantity={
                  cartQuantity
                }
              />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

function CartBadge({
  quantity,
}: {
  quantity: number;
}) {
  if (quantity <= 0) {
    return null;
  }

  return (
    <span className="absolute right-0 top-0 flex h-[17px] min-w-[17px] -translate-y-0.5 translate-x-0.5 items-center justify-center rounded-full bg-gold-500 px-1 text-[0.6rem] font-bold leading-none text-navy-900">
      {quantity > 9
        ? "9+"
        : quantity}
    </span>
  );
}