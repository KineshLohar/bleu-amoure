/**
 * FOOTER — Bleu Amoure
 * Minimal luxury · Navy background · Responsive
 */

import { useState, Suspense } from 'react';
import { Link, Await } from 'react-router';
import { Heart, ArrowRight, Mail, Square, SquareActivityIcon } from 'lucide-react';
import type { FooterData } from '~/data/mock-nav';
import { subscribeToNewsletter } from '~/lib/newsletter/newsletter.client';

// Pinterest SVG (not in lucide)
function PinterestIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
    </svg>
  );
}

// interface FooterProps {
//   footer: Promise<FooterData | null>;
// }

function NewsletterForm() {
  const [email, setEmail] =
    useState('');

  const [status, setStatus] =
    useState<
      | 'idle'
      | 'loading'
      | 'success'
      | 'error'
    >('idle');

  const [message, setMessage] =
    useState('');

  const handleSubmit =
    async (
      e: React.FormEvent,
    ) => {
      e.preventDefault();

      if (
        !email ||
        status ===
          'loading'
      ) {
        return;
      }

      try {
        setStatus(
          'loading',
        );

        setMessage('');

        const result =
          await subscribeToNewsletter(
            email,
            'FOOTER',
          );

        if (
          !result.success
        ) {
          setStatus(
            'error',
          );

          setMessage(
            result.message,
          );

          return;
        }

        setStatus(
          'success',
        );

        setMessage(
          result.message,
        );

        setEmail('');

        setTimeout(
          () => {
            setStatus(
              'idle',
            );

            setMessage(
              '',
            );
          },
          5000,
        );
      } catch (
        error
      ) {
        console.error(
          'NEWSLETTER_ERROR',
          error,
        );

        setStatus(
          'error',
        );

        setMessage(
          'Unable to subscribe right now.',
        );
      }
    };

  return (
    <div>
      <form
        onSubmit={
          handleSubmit
        }
        className="space-y-3"
      >
        {status ===
        'success' ? (
          <div className="px-4 py-3 bg-gold-500/10 border border-gold-500/25 rounded-xl flex items-center gap-2">
            <Heart
              size={14}
              className="text-gold-400 flex-shrink-0"
            />

            <span className="text-gold-300 text-sm font-sans">
              {message}
            </span>
          </div>
        ) : (
          <>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(
                  e,
                ) =>
                  setEmail(
                    e.target
                      .value,
                  )
                }
                placeholder="your@email.com"
                required
                disabled={
                  status ===
                  'loading'
                }
                className="flex-1 px-4 py-2.5 bg-white/5 border border-gold-500/20 rounded-xl text-ivory text-sm font-sans placeholder:text-ivory/30 focus:border-gold-500/50 focus:outline-none transition-colors disabled:opacity-50"
              />

              <button
                type="submit"
                disabled={
                  status ===
                    'loading' ||
                  !email
                }
                aria-label="Subscribe"
                className="w-11 h-11 flex items-center justify-center bg-gold-500 hover:bg-gold-400 rounded-xl text-navy-900 transition-colors disabled:opacity-70"
              >
                {status ===
                'loading' ? (
                  <div className="w-4 h-4 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin" />
                ) : (
                  <ArrowRight
                    size={
                      16
                    }
                  />
                )}
              </button>
            </div>

            {status ===
              'error' && (
              <p className="text-red-400 text-xs">
                {
                  message
                }
              </p>
            )}

            <p className="text-ivory/45 text-xs font-sans tracking-wide">
              No spam. Just blue love notes and new arrivals.
            </p>
          </>
        )}
      </form>
    </div>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { title: string; url: string }[];
}) {
  return (
    <div>
      <h4 className="text-[0.625rem] font-sans font-semibold tracking-[0.2em] uppercase text-gold-500 mb-4">
        {title}
      </h4>
      <div className="space-y-2.5">
        {links.map((link) => (
          <Link
            key={link.url + link.title}
            to={link.url}
            className="block text-ivory/50 hover:text-ivory/85 text-sm font-sans transition-colors"
          >
            {link.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  const footerLinks = {
    collections: [
      { title: 'All Jewelry', url: '/collections/all' },
      { title: 'Kundan', url: '/collections/kundan' },
      { title: 'Polki', url: '/collections/polki' },
      { title: 'Temple', url: '/collections/temple' },
      { title: 'Silver', url: '/collections/silver' },
      { title: 'Ethnic Bridal', url: '/collections/ethnic-bridal' },
    ],
    help: [
      // {title: 'FAQ', url: '/faq'},
      { title: 'Contact Us', url: '/contact' },
      { title: 'Shipping Policy', url: '/policies/shipping' },
      { title: 'Returns', url: '/policies/returns' },
      { title: 'Privacy Policy', url: '/policies/privacy' },
    ],
    company: [
      { title: 'About Us', url: '/about' },
      { title: 'Journal', url: '/journal' },
      { title: 'Gifting', url: '/gifting' },
    ],
  };

  const social = [
    { href: 'https://instagram.com/bleuamoure', label: 'Instagram', icon: Square },
    { href: 'https://pinterest.com/bleuamoure', label: 'Pinterest', icon: PinterestIcon },
    { href: 'https://youtube.com/@bleuamoure', label: 'YouTube', icon: SquareActivityIcon },
  ];

  return (
    <footer className="bg-navy-950 text-ivory">
      {/* Gold divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      {/* Main content */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-10 lg:gap-4">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <span className="font-serif text-2xl text-ivory">Bleu</span>
              <span className="font-serif text-2xl text-gold-400 ml-1">Amoure</span>
            </Link>
            <p className="text-ivory/60 text-sm font-sans italic leading-relaxed mb-6 max-w-[220px]">
              Where Every Gem Tells a Blue Love Story.
            </p>

            {/* Social */}
            <div className="flex gap-2 mb-6">
              {social.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-gold-500/35 text-gold-500/45 hover:border-gold-500/40 hover:text-gold-400 hover:bg-gold-500/5 transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>

            {/* Contact */}
            <a
              href="mailto:hello@bleuamoure.com"
              className="flex items-center gap-2 text-ivory/60 hover:text-ivory/60 text-sm transition-colors"
            >
              <Mail size={13} />
              hello@bleuamoure.com
            </a>
          </div>

          {/* Nav columns */}
          <FooterCol title="Collections" links={footerLinks.collections} />
          <FooterCol title="Help" links={footerLinks.help} />
          <FooterCol title="Company" links={footerLinks.company} />

          {/* Newsletter */}
          <div className='sm:col-span-2'>
            <h4 className="text-[0.625rem] font-sans font-semibold tracking-[0.2em] uppercase text-gold-500 mb-3">
              Join the Circle
            </h4>
            <p className="text-ivory/40 text-sm font-sans leading-relaxed mb-4">
              Early access, love notes, and quiet luxury.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gold-500/30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-ivory/55">
          <p className="font-sans">
            © {new Date().getFullYear()} Bleu Amoure. All rights reserved.
          </p>

          {/* Policy links */}
          <div className="flex gap-4 flex-wrap">
            {[
              { title: 'Privacy', url: '/policies/privacy' },
              { title: 'Terms', url: '/policies/terms' },
              { title: 'Refunds', url: '/policies/returns' },
            ].map((link) => (
              <Link
                key={link.url}
                to={link.url}
                className="hover:text-ivory/50 transition-colors"
              >
                {link.title}
              </Link>
            ))}
          </div>

          {/* Payment badges */}
          <div className="flex gap-2 flex-wrap">
            {['Visa', 'Mastercard', 'UPI', 'PayPal'].map((method) => (
              <span
                key={method}
                className="px-2 py-0.5 border border-ivory/10 rounded text-[0.625rem] font-sans"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}








// import {Suspense} from 'react';
// import {Await, NavLink} from 'react-router';
// import type {FooterQuery, HeaderQuery} from 'storefrontapi.generated';

// interface FooterProps {
//   footer: Promise<FooterQuery | null>;
//   header: HeaderQuery;
//   publicStoreDomain: string;
// }

// export function Footer({
//   footer: footerPromise,
//   header,
//   publicStoreDomain,
// }: FooterProps) {
//   return (
//     <Suspense>
//       <Await resolve={footerPromise}>
//         {(footer) => (
//           <footer className="footer">
//             {footer?.menu && header.shop.primaryDomain?.url && (
//               <FooterMenu
//                 menu={footer.menu}
//                 primaryDomainUrl={header.shop.primaryDomain.url}
//                 publicStoreDomain={publicStoreDomain}
//               />
//             )}
//           </footer>
//         )}
//       </Await>
//     </Suspense>
//   );
// }

// function FooterMenu({
//   menu,
//   primaryDomainUrl,
//   publicStoreDomain,
// }: {
//   menu: FooterQuery['menu'];
//   primaryDomainUrl: FooterProps['header']['shop']['primaryDomain']['url'];
//   publicStoreDomain: string;
// }) {
//   return (
//     <nav className="footer-menu" role="navigation">
//       {(menu || FALLBACK_FOOTER_MENU).items.map((item) => {
//         if (!item.url) return null;
//         // if the url is internal, we strip the domain
//         const url =
//           item.url.includes('myshopify.com') ||
//           item.url.includes(publicStoreDomain) ||
//           item.url.includes(primaryDomainUrl)
//             ? new URL(item.url).pathname
//             : item.url;
//         const isExternal = !url.startsWith('/');
//         return isExternal ? (
//           <a href={url} key={item.id} rel="noopener noreferrer" target="_blank">
//             {item.title}
//           </a>
//         ) : (
//           <NavLink
//             end
//             key={item.id}
//             prefetch="intent"
//             style={activeLinkStyle}
//             to={url}
//           >
//             {item.title}
//           </NavLink>
//         );
//       })}
//     </nav>
//   );
// }

// const FALLBACK_FOOTER_MENU = {
//   id: 'gid://shopify/Menu/199655620664',
//   items: [
//     {
//       id: 'gid://shopify/MenuItem/461633060920',
//       resourceId: 'gid://shopify/ShopPolicy/23358046264',
//       tags: [],
//       title: 'Privacy Policy',
//       type: 'SHOP_POLICY',
//       url: '/policies/privacy-policy',
//       items: [],
//     },
//     {
//       id: 'gid://shopify/MenuItem/461633093688',
//       resourceId: 'gid://shopify/ShopPolicy/23358013496',
//       tags: [],
//       title: 'Refund Policy',
//       type: 'SHOP_POLICY',
//       url: '/policies/refund-policy',
//       items: [],
//     },
//     {
//       id: 'gid://shopify/MenuItem/461633126456',
//       resourceId: 'gid://shopify/ShopPolicy/23358111800',
//       tags: [],
//       title: 'Shipping Policy',
//       type: 'SHOP_POLICY',
//       url: '/policies/shipping-policy',
//       items: [],
//     },
//     {
//       id: 'gid://shopify/MenuItem/461633159224',
//       resourceId: 'gid://shopify/ShopPolicy/23358079032',
//       tags: [],
//       title: 'Terms of Service',
//       type: 'SHOP_POLICY',
//       url: '/policies/terms-of-service',
//       items: [],
//     },
//   ],
// };

// function activeLinkStyle({
//   isActive,
//   isPending,
// }: {
//   isActive: boolean;
//   isPending: boolean;
// }) {
//   return {
//     fontWeight: isActive ? 'bold' : undefined,
//     color: isPending ? 'grey' : 'white',
//   };
// }
