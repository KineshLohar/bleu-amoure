/**
 * HEADER — Bleu Amoure
 * Minimal luxury · Transparent on hero · Mega menu
 */

import { useState, useEffect, useRef, Suspense } from 'react';
import { Link, useLocation, Await } from 'react-router';
import { Search, Heart, ShoppingBag, Menu, ChevronDown, User } from 'lucide-react';
import { useAside } from '../Aside';
import { MOCK_HEADER, type HeaderData } from '~/data/mock-nav';
import { cn } from '~/lib/utils';
import type { CartApiQueryFragment } from 'storefrontapi.generated';
import { useCart } from '../cart/CartContext';
import { getDisplayCartQuantity } from '~/lib/cart/cart.quantity';

interface HeaderProps {
  // cart: CartApiQueryFragment | null;
  isLoggedIn: boolean;
  onSearchOpen: () => void;
}

function CartBadge() {
  const { open } = useAside();
  const {cart} = useCart();
  const total = getDisplayCartQuantity(cart);
  return (
    <button
      onClick={() => open('cart')}
      aria-label={`Cart with ${total} items`}
      className="relative cursor-pointer"
    >
      <ShoppingBag size={19} strokeWidth={1.6} />
      {total > 0 && (
        <span className="absolute -top-1.5 -right-1.5 min-w-[17px] h-[17px] px-1 bg-gold-500 text-navy-900 text-[0.6rem] font-bold rounded-full flex items-center justify-center font-sans leading-none animate-scale-in">
          {total > 9 ? '9+' : total}
        </span>
      )}
    </button>
  );
}

export function Header({ isLoggedIn, onSearchOpen }: HeaderProps) {
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaTimeout = useRef<ReturnType<typeof setTimeout>>(null!);
  const { open } = useAside();

  const isHomepage = location.pathname === '/';
  const isTransparent = isHomepage && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 70);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
  }, [location.pathname]);

  const openMega = () => {
    clearTimeout(megaTimeout.current);
    setMegaOpen(true);
  };
  const closeMega = () => {
    megaTimeout.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const menuItems = MOCK_HEADER.menu?.items ?? [];
  const collectionsItem = menuItems.find((i) => i.title === 'Collections');
  const otherItems = menuItems.filter((i) => i.title !== 'Collections');

  const textColor = isTransparent ? 'text-ivory/90' : 'text-ink';
  const iconColor = isTransparent ? 'text-ivory/85' : 'text-ink-soft';

  return (
    <header
      className={cn('sticky top-0 z-40 h-[72px] flex items-center transition-all duration-300 bg-transparent',
        scrolled && 'bg-ivory/90 backdrop-blur-xl border-pearl shadow-sm'
      )}

    >
      <div className="w-full max-w-[1440px] mx-auto px-2 lg:px-12 flex items-center gap-2">
        {/* Mobile menu button */}
        <button
          onClick={() => open('mobile')}
          aria-label="Open navigation"
          className={`lg:hidden w-9 h-9 flex items-center justify-center ${iconColor} hover:text-gold-500 transition-colors`}
        >
          <Menu size={22} strokeWidth={1.5} />
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-baseline gap-1 flex-shrink-0">
          <span
            className={`font-serif text-2xl font-light tracking-tight leading-none transition-colors ${isTransparent ? 'text-ivory' : 'text-navy-900'
              }`}
          >
            Bleu
          </span>
          <span
            className={`font-serif text-2xl font-light tracking-tight leading-none transition-colors ${isTransparent ? 'text-gold-300' : 'text-gold-500'
              }`}
          >
            Amoure
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex flex-1 items-center justify-center gap-0.5">
          {/* Collections with mega menu */}
          {collectionsItem && (
            <div className="relative" onMouseEnter={openMega} onMouseLeave={closeMega}>
              <button
                className={cn(
                  'flex items-center gap-1 px-3.5 py-2 rounded-lg transition-colors nav-underline',
                  textColor,
                  megaOpen
                    ? isTransparent
                      ? 'text-gold-300'
                      : 'text-gold-600'
                    : '',
                  isTransparent ? 'hover:text-gold-300' : 'hover:text-gold-600'
                )}
              >
                <span className="text-[0.75rem] font-sans font-medium tracking-[0.08em] uppercase">
                  Collections
                </span>
                <ChevronDown
                  size={14}
                  className={`transition-transform ${megaOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Mega Menu */}
              {megaOpen && collectionsItem.items.length > 0 && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[480px] bg-white rounded-2xl border border-pearl shadow-luxury p-6 animate-fade-up">
                  <div className="grid grid-cols-2 gap-2">
                    {collectionsItem.items
                      .filter((i) => i.title !== 'All Jewelry')
                      .map((item) => (
                        <Link
                          key={item.id}
                          to={item.url}
                          className="px-4 py-2.5 rounded-lg border border-transparent hover:border-gold-500/20 hover:bg-ivory-dark transition-all"
                        >
                          <span className="block text-sm font-sans font-medium text-ink">
                            {item.title}
                          </span>
                        </Link>
                      ))}
                  </div>
                  <div className="h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent my-4" />
                  <Link
                    to="/collections/all"
                    className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-gold-700 tracking-wider uppercase hover:text-gold-600 transition-colors"
                  >
                    View All Collections
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2 6h8M6 2l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* Other nav items */}
          {otherItems.map((item) => (
            <Link
              key={item.id}
              to={item.url}
              className={cn(
                'px-3.5 py-2 rounded-lg transition-colors nav-underline',
                textColor,
                isTransparent ? 'hover:text-gold-300' : 'hover:text-gold-600'
              )}
            >
              <span className="text-[0.75rem] font-sans font-medium tracking-[0.08em] uppercase">
                {item.title}
              </span>
            </Link>
          ))}
        </nav>

        {/* Right icons */}
        <div className={`flex items-center gap-1 ${iconColor} ml-auto`}>
          {/* Search */}
          <button
            onClick={onSearchOpen}
            aria-label="Search"
            className={cn('w-9 h-9 flex items-center justify-center rounded-lg transition-colors hover:text-gold-600 cursor-pointer')}
          >
            <Search size={18} strokeWidth={1.6} />
          </button>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors hover:text-gold-600`}
          >
            <Heart size={18} strokeWidth={1.6} />
          </Link>

          {/* Account (desktop only) */}
          <Suspense fallback={null}>
            <Await resolve={isLoggedIn} errorElement={null}>
              {(loggedIn) => {
                if (loggedIn) {
                  return (
                    <Link
                      to="/account"
                      aria-label="Account"
                      className="hidden lg:flex w-9 h-9 items-center justify-center rounded-lg transition-colors hover:text-gold-600"
                    >
                      <User size={18} strokeWidth={1.6} />
                    </Link>
                  );
                }

                // Using a standard <a> tag for the login link 
                // This is the "Nuclear Option" to fix Cross-domain redirect errors
                return (
                  <Link
                    to="/account/login"
                    aria-label="Sign in"
                    className="hidden lg:flex w-9 h-9 items-center justify-center rounded-lg transition-colors hover:text-gold-600"
                  >
                    <User size={18} strokeWidth={1.6} />
                  </Link>
                );
              }}
            </Await>
          </Suspense>
          {/* <Suspense fallback={null}>
            <Await resolve={isLoggedIn} errorElement={null}>
              {(loggedIn) => (
                <Link
                  to={loggedIn ? '/account' : '/account/login'}
                  reloadDocument={!loggedIn}
                  aria-label="Account"
                  className={cn('hidden lg:flex w-9 h-9 items-center justify-center rounded-lg transition-colors hover:text-gold-600')}
                    
                >
                  <User size={18} strokeWidth={1.6} />
                </Link>
              )}
            </Await>
          </Suspense> */}

          {/* Cart */}
          <div
            className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors hover:text-gold-600`}
          >
            {/* <Suspense fallback={<CartBadge count={0} />}>
              <Await resolve={cart} errorElement={<CartBadge count={0} />}>
                {(cartData) => ( */}
                  <CartBadge/>
                  {/* )}
              </Await>
            </Suspense> */}
          </div>
        </div>
      </div>
    </header>
  );
}