
/**
 * POLICY PAGES — Bleu Amoure
 *
 * /policies/shipping
 * /policies/returns
 * /policies/privacy
 * /policies/terms
 *
 * Policy pages written like a brand that respects the reader.
 * Not legalese. Not bullet points of exclusions.
 * Honest prose that actually answers the question.
 *
 * Implementation: one component, content driven by route param.
 * In Hydrogen: replace POLICY_CONTENT with storefront.query(POLICY_QUERY)
 */

import {useParams, Link} from 'react-router';

// ── Policy content ────────────────────────────────────────────────────────────

interface PolicySection {
  heading: string;
  body: string;
}

interface Policy {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: PolicySection[];
}

const POLICIES: Record<string, Policy> = {
  shipping: {
    title: 'Shipping Policy',
    lastUpdated: 'March 2025',
    intro:
      'Every piece at Bleu Amoure is made to order. This means nothing sits in a warehouse waiting — your piece is made after you place the order. That takes time, and we think the time is worth it.',
    sections: [
      {
        heading: 'How long does it take?',
        body: 'After your order is confirmed, your piece is crafted within 5–14 business days depending on the piece. Kundan and Polki sets take longer (10–14 days). Silver and Modern pieces are typically ready in 5–7 days. You will receive a dispatch notification with tracking as soon as it ships.',
      },
      {
        heading: 'Delivery after dispatch',
        body: 'Standard delivery takes 3–5 business days within India after dispatch. Expedited delivery (1–2 business days) is available at checkout for an additional charge. We ship via insured courier with live tracking.',
      },
      {
        heading: 'Shipping charges',
        body: 'Free shipping on all orders above ₹999. Orders below ₹999 are charged ₹99 flat for standard shipping. Expedited shipping is charged at cost and shown at checkout.',
      },
      {
        heading: 'Packaging',
        body: 'Every order is shipped in our navy gift box with velvet pouch, care card, and tissue. No plastic packaging. The box is designed to be reused. If you need gift packaging with a personal note, you can add it at checkout at no extra charge.',
      },
      {
        heading: 'International shipping',
        body: 'We currently ship within India only. International shipping to select countries is in progress. If you are ordering from outside India, please write to us at hello@bleuamoure.com — we will do our best to accommodate.',
      },
    ],
  },

  returns: {
    title: 'Returns & Exchanges',
    lastUpdated: 'March 2025',
    intro:
      'We want you to love what you receive. If for any reason you do not, we make it easy to return or exchange.',
    sections: [
      {
        heading: 'Return window',
        body: 'You have 30 days from the date of delivery to initiate a return. The piece must be unused, in its original packaging, with the care card intact. We do not accept returns on pieces that have been worn or altered.',
      },
      {
        heading: 'How to return',
        body: 'Email us at hello@bleuamoure.com with your order number and reason for return. We will send you a prepaid return label within 24 hours. Once we receive the piece and verify its condition, your refund is processed within 5–7 business days to your original payment method.',
      },
      {
        heading: 'Exchanges',
        body: 'If you would like a different size — a ring in a larger band, a bangle with a wider diameter — we will exchange it once at no charge. The same 30-day window applies.',
      },
      {
        heading: 'Custom-sized pieces',
        body: 'Pieces that were custom-sized at your request are not eligible for return, unless they arrive with a manufacturing defect. If your custom piece arrives incorrectly made, we will remake it immediately at no charge.',
      },
      {
        heading: 'Damaged or incorrect orders',
        body: 'If your order arrives damaged or incorrect, please photograph it within 48 hours of delivery and email us. We will send a replacement or issue a full refund — your choice. We cover all shipping costs.',
      },
    ],
  },

  privacy: {
    title: 'Privacy Policy',
    lastUpdated: 'March 2025',
    intro:
      'We collect only what we need. We never sell your data. We treat your information the way we treat the jewelry we make — with care and intention.',
    sections: [
      {
        heading: 'What we collect',
        body: 'When you place an order, we collect your name, email, phone number, and shipping address — the information needed to complete your order. When you visit our website, we collect standard analytics data (pages visited, device type, location at city level) to understand how our site is used.',
      },
      {
        heading: 'How we use it',
        body: 'Your order information is used exclusively to fulfil and communicate about your order. Your email is used to send order updates and, if you opt in, our journal newsletter. We do not send promotional emails to people who have not opted in.',
      },
      {
        heading: 'Who we share it with',
        body: 'We share your shipping address with our courier partner (Blue Dart / Delhivery) for delivery. We share payment information with our payment processor (Razorpay). We do not share your information with any other third parties for marketing or advertising purposes.',
      },
      {
        heading: 'Cookies',
        body: 'We use cookies for session management (keeping you logged in), cart persistence, and basic analytics. We do not use advertising cookies or third-party tracking pixels. You can disable cookies in your browser, though some site features may not work correctly.',
      },
      {
        heading: 'Your rights',
        body: 'You can request a copy of your data, ask us to delete it, or update it at any time by emailing hello@bleuamoure.com. We will respond within 5 business days.',
      },
    ],
  },

  terms: {
    title: 'Terms of Service',
    lastUpdated: 'March 2025',
    intro:
      'These terms exist to set clear expectations. We have written them to be readable.',
    sections: [
      {
        heading: 'Orders and payment',
        body: 'By placing an order you confirm that the information provided is accurate and that you are authorised to use the payment method. Orders are confirmed once payment is successfully processed. We reserve the right to cancel orders that appear fraudulent.',
      },
      {
        heading: 'Pricing',
        body: 'All prices are in Indian Rupees (INR) and include applicable taxes. Prices are subject to change without notice, but the price at the time of your order is the price you pay. We do not retroactively change prices on placed orders.',
      },
      {
        heading: 'Product descriptions',
        body: 'We describe our products as accurately as possible. Colours may vary slightly between screens. Handmade pieces may have minor variations in finish — this is a feature of craft, not a defect. If you have specific questions about a piece before ordering, please contact us.',
      },
      {
        heading: 'Intellectual property',
        body: 'All content on this website — photography, copy, design, the Bleu Amoure name and mark — is our property. You may not reproduce it without written permission.',
      },
      {
        heading: 'Governing law',
        body: 'These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts of Jaipur, Rajasthan.',
      },
    ],
  },
};

// ── Page ──────────────────────────────────────────────────────────────────────

export default function PolicyPage() {
  const {handle = 'shipping'} = useParams<{handle: string}>();
  const policy = POLICIES[handle];

  if (!policy) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center text-center px-6">
        <div>
          <h1 className="font-serif text-navy-900 font-light mb-4" style={{fontSize: '2.5rem'}}>
            Policy not found.
          </h1>
          <Link
            to="/"
            className="font-sans text-gold-700 border-b border-gold-500/40 pb-px text-sm tracking-widest uppercase"
          >
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  const policyLinks = [
    {handle: 'shipping', label: 'Shipping'},
    {handle: 'returns',  label: 'Returns'},
    {handle: 'privacy',  label: 'Privacy'},
    {handle: 'terms',    label: 'Terms'},
  ];

  return (
    <div className="min-h-screen bg-ivory">

      {/* ── Header ───────────────────────────────────────────────── */}
      <div className="bg-ivory-dark border-b border-pearl">
        <div className="container-bleu py-14 lg:py-16">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-8 bg-gold-500/50" />
            <span
              className="font-sans text-gold-600"
              style={{fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase'}}
            >
              Policies
            </span>
          </div>
          <h1
            className="font-serif text-navy-900 font-light tracking-tight"
            style={{fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.1}}
          >
            {policy.title}
          </h1>
          <p
            className="mt-3 font-sans text-ink-muted"
            style={{fontSize: '0.8rem'}}
          >
            Last updated: {policy.lastUpdated}
          </p>
        </div>
      </div>

      <div className="container-bleu py-14 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-12">

          {/* ── Left: policy nav ───────────────────────────────── */}
          <nav className="lg:col-span-2 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 lg:sticky lg:top-28 lg:self-start">
            {policyLinks.map((pl) => (
              <Link
                key={pl.handle}
                to={`/policies/${pl.handle}`}
                className={`flex-shrink-0 px-4 py-2.5 rounded-xl font-sans transition-all duration-200 ${
                  pl.handle === handle
                    ? 'bg-navy-900 text-ivory'
                    : 'text-ink-soft hover:text-navy-900 hover:bg-navy-900/5'
                }`}
                style={{fontSize: '0.8125rem'}}
              >
                {pl.label}
              </Link>
            ))}
          </nav>

          {/* ── Right: policy content ──────────────────────────── */}
          <div className="lg:col-span-8">
            {/* Intro */}
            <p
              className="font-serif text-navy-900/70 font-light italic leading-relaxed mb-12"
              style={{fontSize: 'clamp(1.0625rem, 1.8vw, 1.25rem)', lineHeight: 1.65}}
            >
              {policy.intro}
            </p>

            {/* Gold rule */}
            <div className="h-px w-16 bg-gradient-to-r from-gold-500 to-transparent mb-12" />

            {/* Sections */}
            <div className="space-y-10">
              {policy.sections.map((section, i) => (
                <div key={i}>
                  <h2
                    className="font-sans font-semibold text-navy-900 mb-4"
                    style={{fontSize: '0.875rem', letterSpacing: '0.06em'}}
                  >
                    {section.heading}
                  </h2>
                  <p
                    className="font-sans text-ink-soft font-light leading-relaxed"
                    style={{fontSize: '0.9375rem', lineHeight: 1.8}}
                  >
                    {section.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Questions */}
            <div className="mt-14 pt-10 border-t border-pearl">
              <p className="font-sans text-ink-soft" style={{fontSize: '0.9rem'}}>
                Questions about this policy?{' '}
                <Link
                  to="/contact"
                  className="text-gold-700 hover:text-gold-600 border-b border-gold-500/40 hover:border-gold-500 pb-px transition-colors"
                >
                  Write to us.
                </Link>{' '}
                We will answer in plain language.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}










// import {Link, useLoaderData} from 'react-router';
// import type {Route} from './+types/policies.$handle';
// import {type Shop} from '@shopify/hydrogen/storefront-api-types';

// type SelectedPolicies = keyof Pick<
//   Shop,
//   'privacyPolicy' | 'shippingPolicy' | 'termsOfService' | 'refundPolicy'
// >;

// export const meta: Route.MetaFunction = ({data}) => {
//   return [{title: `Hydrogen | ${data?.policy.title ?? ''}`}];
// };

// export async function loader({params, context}: Route.LoaderArgs) {
//   if (!params.handle) {
//     throw new Response('No handle was passed in', {status: 404});
//   }

//   const policyName = params.handle.replace(
//     /-([a-z])/g,
//     (_: unknown, m1: string) => m1.toUpperCase(),
//   ) as SelectedPolicies;

//   const data = await context.storefront.query(POLICY_CONTENT_QUERY, {
//     variables: {
//       privacyPolicy: false,
//       shippingPolicy: false,
//       termsOfService: false,
//       refundPolicy: false,
//       [policyName]: true,
//       language: context.storefront.i18n?.language,
//     },
//   });

//   const policy = data.shop?.[policyName];

//   if (!policy) {
//     throw new Response('Could not find the policy', {status: 404});
//   }

//   return {policy};
// }

// export default function Policy() {
//   const {policy} = useLoaderData<typeof loader>();

//   return (
//     <div className="policy">
//       <br />
//       <br />
//       <div>
//         <Link to="/policies">← Back to Policies</Link>
//       </div>
//       <br />
//       <h1>{policy.title}</h1>
//       <div dangerouslySetInnerHTML={{__html: policy.body}} />
//     </div>
//   );
// }

// // NOTE: https://shopify.dev/docs/api/storefront/latest/objects/Shop
// const POLICY_CONTENT_QUERY = `#graphql
//   fragment Policy on ShopPolicy {
//     body
//     handle
//     id
//     title
//     url
//   }
//   query Policy(
//     $country: CountryCode
//     $language: LanguageCode
//     $privacyPolicy: Boolean!
//     $refundPolicy: Boolean!
//     $shippingPolicy: Boolean!
//     $termsOfService: Boolean!
//   ) @inContext(language: $language, country: $country) {
//     shop {
//       privacyPolicy @include(if: $privacyPolicy) {
//         ...Policy
//       }
//       shippingPolicy @include(if: $shippingPolicy) {
//         ...Policy
//       }
//       termsOfService @include(if: $termsOfService) {
//         ...Policy
//       }
//       refundPolicy @include(if: $refundPolicy) {
//         ...Policy
//       }
//     }
//   }
// ` as const;
