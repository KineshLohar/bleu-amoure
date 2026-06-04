/**
 * MOBILE NAV — Bleu Amoure
 * Minimal luxury mobile navigation (shown in Aside)
 */

import {useState} from 'react';
import {Link} from 'react-router';
import {ChevronDown, ChevronRight, User, Package, Heart} from 'lucide-react';
import {useAside} from '../Aside';
import {MOCK_HEADER, type MenuItem} from '~/data/mock-nav';

interface MobileNavProps {
  isLoggedIn: boolean;
}

export function MobileNav({ isLoggedIn}: MobileNavProps) {
  
  const menuItems = MOCK_HEADER?.menu?.items ?? []
  const {close} = useAside();
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const collectionsItem = menuItems.find((i) => i.title === 'Collections');
  const otherItems = menuItems.filter((i) => i.title !== 'Collections');

  return (
    <nav className="py-2">
      {/* Collections accordion */}
      {collectionsItem && (
        <div className="border-b border-pearl/50">
          <button
            onClick={() => setOpenGroup(openGroup === 'collections' ? null : 'collections')}
            className="w-full flex items-center justify-between px-6 py-3.5 text-left hover:bg-navy-900/3 transition-colors"
          >
            <span className="text-sm font-sans font-medium tracking-wider uppercase text-navy-900">
              Collections
            </span>
            <ChevronDown
              size={16}
              className={`text-gold-600 transition-transform ${
                openGroup === 'collections' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <div
            className={`overflow-hidden transition-all ${
              openGroup === 'collections' ? 'max-h-[500px]' : 'max-h-0'
            }`}
            style={{transitionDuration: '400ms', transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'}}
          >
            <div className="pb-2">
              <Link
                to="/collections"
                onClick={close}
                className="flex items-center justify-between px-6 py-2.5 pl-8 text-gold-700 hover:bg-ivory-dark transition-colors"
              >
                <span className="text-sm font-sans font-medium">View All Collections</span>
                <ChevronRight size={14} />
              </Link>

              {collectionsItem.items
                .filter((c) => c.title !== 'All Jewelry')
                .map((item) => (
                  <Link
                    key={item.id}
                    to={item.url}
                    onClick={close}
                    className="block px-6 py-2 pl-8 text-sm text-ink-soft hover:text-navy-900 hover:bg-ivory-dark transition-colors"
                  >
                    {item.title}
                  </Link>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Other nav links */}
      {otherItems.map((item) => (
        <Link
          key={item.id}
          to={item.url}
          onClick={close}
          className="block px-6 py-3.5 border-b border-pearl/50 text-sm font-sans font-medium tracking-wider uppercase text-navy-900 hover:bg-navy-900/3 transition-colors"
        >
          {item.title}
        </Link>
      ))}

      {/* Account section */}
      <div className="mt-6 px-6 space-y-1 border-t border-pearl/50 pt-4">
        <Link
          to={isLoggedIn ? '/account' : '/account/login'}
          onClick={close}
          className="flex items-center gap-2.5 px-4 py-2.5 text-ink-soft hover:text-navy-900 hover:bg-ivory-dark rounded-lg transition-colors"
        >
          <User size={16} />
          <span className="text-sm font-sans">{isLoggedIn ? 'My Account' : 'Sign In'}</span>
        </Link>
        <Link
          to="/account/orders"
          onClick={close}
          className="flex items-center gap-2.5 px-4 py-2.5 text-ink-soft hover:text-navy-900 hover:bg-ivory-dark rounded-lg transition-colors"
        >
          <Package size={16} />
          <span className="text-sm font-sans">Orders</span>
        </Link>
        <Link
          to="/wishlist"
          onClick={close}
          className="flex items-center gap-2.5 px-4 py-2.5 text-ink-soft hover:text-navy-900 hover:bg-ivory-dark rounded-lg transition-colors"
        >
          <Heart size={16} />
          <span className="text-sm font-sans">Wishlist</span>
        </Link>
      </div>
    </nav>
  );
}