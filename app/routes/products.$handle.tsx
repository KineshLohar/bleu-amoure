/**
 * /products/$handle — Bleu Amoure
 *
 * The product page. Purposeful layout.
 *
 * Sections:
 *   1. Breadcrumb
 *   2. Gallery (left) + Product Info (right) — sticky info panel
 *   3. Craft note — a short brand voice section mid-page
 *   4. Related products from same collection
 *
 * When connecting Shopify:
 *   Replace getProductDetail(handle) with storefront.query(PRODUCT_QUERY, {variables: {handle}})
 *   Replace ProductDetail type with Shopify generated type
 *   Replace handleAddToCart with useFetcher pointing to cart action
 */

import { data, Link, useLoaderData } from 'react-router';
import { ProductGallery } from '~/components/product/ProductGallery';
import { ProductInfo } from '~/components/product/ProductInfo';
import { getProductDetail, getRelatedProducts } from '~/lib/product/detail/product.detail.service.server';
import type { Route } from './+types/products.$handle';

export const meta: Route.MetaFunction = ({
  data,
}) => {
  if (!data) {
    return [
      {
        title:
          'Product Not Found | Bleu Amoure',
      },
    ];
  }

  const {
    product,
  } = data;

  return [
    {
      title:
        product.seo
          .title ??
        product.title,
    },
    {
      name:
        'description',
      content:
        product.seo
          .description ??
        product.description,
    },
  ];
};

export async function loader({
  context,
  request,
  params,
}: Route.LoaderArgs) {
  console.log("PRODUCT STOREFRONT I18N", context.storefront.i18n);
  const handle =
    params.handle;

  if (!handle) {
    throw new Response(
      null,
      {
        status: 404,
      },
    );
  }

  const product =
    await getProductDetail(
      context,
      request,
      handle,
    );

  const primaryCollection =
    product.collections[0];

  const relatedProducts =
    primaryCollection
      ? await getRelatedProducts(
        context,
        primaryCollection.handle,
        product.handle,
      )
      : [];

  return data({
    product,
    relatedProducts,
  });
}

// ── 404 state ─────────────────────────────────────────────────────────────────

// function ProductNotFound({ handle }: { handle: string }) {
//   return (
//     <div className="min-h-screen bg-ivory flex flex-col items-center justify-center text-center px-6 py-24">
//       <div className="mb-8 opacity-10">
//         <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
//           <path d="M28 4L33 20H50L36.5 30L42 46L28 37L14 46L19.5 30L6 20H23L28 4Z"
//             stroke="#0A1628" strokeWidth="1" fill="none" />
//         </svg>
//       </div>
//       <h1 className="font-serif text-navy-900 font-light mb-4" style={{ fontSize: '2.5rem' }}>
//         This piece doesn't exist.
//       </h1>
//       <p className="text-ink-muted font-sans mb-10" style={{ fontSize: '0.9rem' }}>
//         The handle <code className="text-ink-soft">/{handle}</code> returned no product.
//       </p>
//       <Link
//         to="/collections/all"
//         className="font-sans text-gold-700 hover:text-gold-600 border-b border-gold-500/40 hover:border-gold-500 pb-px transition-all"
//         style={{ fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}
//       >
//         Browse All Pieces
//       </Link>
//     </div>
//   );
// }

// ── Craft note ────────────────────────────────────────────────────────────────

function CraftNote({ origin, craftTime }: { origin: string | null; craftTime: string | null }) {
  if (!origin && !craftTime) return null;

  return (
    <div className="bg-navy-950 py-16 lg:py-20">
      <div className="container-bleu">
        <div className="max-w-2xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-10 bg-gold-500/40" />
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1L8.5 5.5H13L9.5 8.5L11 13L7 10L3 13L4.5 8.5L1 5.5H5.5L7 1Z"
                stroke="#C9A84C" strokeWidth="0.75" fill="rgba(201,168,76,0.1)" />
            </svg>
            <div className="h-px w-10 bg-gold-500/40" />
          </div>

          <p
            className="font-serif text-ivory/65 font-light italic leading-relaxed"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.375rem)' }}
          >
            {origin && craftTime
              ? `Handcrafted in ${origin}. Made to order in ${craftTime}.`
              : origin
                ? `Handcrafted in ${origin}.`
                : `Made to order in ${craftTime}.`}
          </p>

          <p
            className="mt-4 font-sans text-ivory/25"
            style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}
          >
            Every piece is made after your order is placed. Not before.
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function ProductHandle() {

  const {
    product,
    relatedProducts,
  } =
    useLoaderData<
      typeof loader
    >();

  console.log("PRODUCT ", product);

  // Primary collection for related products
  const primaryCollection = product.collections[0];

  return (
    <div className="min-h-screen bg-ivory">

      {/* ── Breadcrumb ──────────────────────────────────────────── */}
      <div className="border-b border-pearl bg-ivory">
        <div className="container-bleu py-4">
          <nav className="flex items-center gap-2 flex-wrap" aria-label="Breadcrumb">
            <Link
              to="/"
              className="font-sans text-ink-muted hover:text-navy-900 transition-colors"
              style={{ fontSize: '0.75rem' }}
            >
              Home
            </Link>
            <span className="text-pearl" style={{ fontSize: '0.75rem' }}>/</span>

            {primaryCollection ? (
              <>
                <Link
                  to={`/collections/${primaryCollection.handle}`}
                  className="font-sans text-ink-muted hover:text-navy-900 transition-colors"
                  style={{
                    fontSize:
                      '0.75rem',
                  }}
                >
                  {
                    primaryCollection.title
                  }
                </Link>

                <span
                  className="text-pearl"
                  style={{
                    fontSize:
                      '0.75rem',
                  }}
                >
                  /
                </span>
              </>
            ) : (
              <>
                <Link
                  to="/collections/all"
                  className="font-sans text-ink-muted hover:text-navy-900 transition-colors"
                  style={{
                    fontSize:
                      '0.75rem',
                  }}
                >
                  Collections
                </Link>

                <span
                  className="text-pearl"
                  style={{
                    fontSize:
                      '0.75rem',
                  }}
                >
                  /
                </span>
              </>
            )}

            <span
              className="font-sans text-navy-900"
              style={{ fontSize: '0.75rem' }}
            >
              {product.title}
            </span>
          </nav>
        </div>
      </div>

      {/* ── Main: gallery + info ─────────────────────────────────── */}
      <div className="container-bleu py-10 lg:py-14-">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16- xl:gap-24-">

          {/* Gallery — left column */}
          <div>
            <ProductGallery
              images={product.images}
              title={product.title}
              selectedImageUrl={
                product.selectedVariant
                  ?.image?.url ?? null
              }
            />
          </div>

          {/* Info — right column, sticky */}
          <div className="lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto scrollbar-hide">
            <ProductInfo product={product} />
          </div>
        </div>
      </div>

      {/* ── Craft note ──────────────────────────────────────────── */}
      <CraftNote
        origin={product.metafields.origin}
        craftTime={product.metafields.craftTime}
      />

      {/* {primaryCollection && (
        <RelatedProducts
          currentHandle={handle}
          collectionHandle={primaryCollection.handle}
          collectionTitle={primaryCollection.title}
          limit={4}
        />
      )} */}
    </div>
  );
}

export function ErrorBoundary({
  error,
}: Route.ErrorBoundaryProps) {
  let title =
    'Something went wrong.';

  let description =
    'Please try again later.';

  if (
    error instanceof Response &&
    error.status === 404
  ) {
    title =
      "This piece doesn't exist.";

    description =
      'The product you requested could not be found.';
  }

  return (
    <div className="min-h-screen bg-ivory flex flex-col items-center justify-center text-center px-6 py-24">
      <div className="mb-8 opacity-10">
        <svg
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
        >
          <path
            d="M28 4L33 20H50L36.5 30L42 46L28 37L14 46L19.5 30L6 20H23L28 4Z"
            stroke="#0A1628"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </div>

      <h1
        className="font-serif text-navy-900 font-light mb-4"
        style={{
          fontSize:
            '2.5rem',
        }}
      >
        {title}
      </h1>

      <p
        className="text-ink-muted font-sans mb-10"
        style={{
          fontSize:
            '0.9rem',
        }}
      >
        {description}
      </p>

      <Link
        to="/collections/all"
        className="font-sans text-gold-700 hover:text-gold-600 border-b border-gold-500/40 hover:border-gold-500 pb-px transition-all"
        style={{
          fontSize:
            '0.75rem',
          letterSpacing:
            '0.12em',
          textTransform:
            'uppercase',
        }}
      >
        Browse All Pieces
      </Link>
    </div>
  );
}


// import {redirect, useLoaderData} from 'react-router';
// import type {Route} from './+types/products.$handle';
// import {
//   getSelectedProductOptions,
//   Analytics,
//   useOptimisticVariant,
//   getProductOptions,
//   getAdjacentAndFirstAvailableVariants,
//   useSelectedOptionInUrlParam,
// } from '@shopify/hydrogen';
// import {ProductPrice} from '~/components/ProductPrice';
// import {ProductImage} from '~/components/ProductImage';
// import {ProductForm} from '~/components/ProductForm';
// import {redirectIfHandleIsLocalized} from '~/lib/redirect';

// export const meta: Route.MetaFunction = ({data}) => {
//   return [
//     {title: `Hydrogen | ${data?.product.title ?? ''}`},
//     {
//       rel: 'canonical',
//       href: `/products/${data?.product.handle}`,
//     },
//   ];
// };

// export async function loader(args: Route.LoaderArgs) {
//   // Start fetching non-critical data without blocking time to first byte
//   const deferredData = loadDeferredData(args);

//   // Await the critical data required to render initial state of the page
//   const criticalData = await loadCriticalData(args);

//   return {...deferredData, ...criticalData};
// }

// /**
//  * Load data necessary for rendering content above the fold. This is the critical data
//  * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
//  */
// async function loadCriticalData({context, params, request}: Route.LoaderArgs) {
//   const {handle} = params;
//   const {storefront} = context;

//   if (!handle) {
//     throw new Error('Expected product handle to be defined');
//   }

//   const [{product}] = await Promise.all([
//     storefront.query(PRODUCT_QUERY, {
//       variables: {handle, selectedOptions: getSelectedProductOptions(request)},
//     }),
//     // Add other queries here, so that they are loaded in parallel
//   ]);

//   if (!product?.id) {
//     throw new Response(null, {status: 404});
//   }

//   // The API handle might be localized, so redirect to the localized handle
//   redirectIfHandleIsLocalized(request, {handle, data: product});

//   return {
//     product,
//   };
// }

// /**
//  * Load data for rendering content below the fold. This data is deferred and will be
//  * fetched after the initial page load. If it's unavailable, the page should still 200.
//  * Make sure to not throw any errors here, as it will cause the page to 500.
//  */
// function loadDeferredData({context, params}: Route.LoaderArgs) {
//   // Put any API calls that is not critical to be available on first page render
//   // For example: product reviews, product recommendations, social feeds.

//   return {};
// }

// export default function Product() {
//   const {product} = useLoaderData<typeof loader>();

//   // Optimistically selects a variant with given available variant information
//   const selectedVariant = useOptimisticVariant(
//     product.selectedOrFirstAvailableVariant,
//     getAdjacentAndFirstAvailableVariants(product),
//   );

//   // Sets the search param to the selected variant without navigation
//   // only when no search params are set in the url
//   useSelectedOptionInUrlParam(selectedVariant.selectedOptions);

//   // Get the product options array
//   const productOptions = getProductOptions({
//     ...product,
//     selectedOrFirstAvailableVariant: selectedVariant,
//   });

//   const {title, descriptionHtml} = product;

//   return (
//     <div className="product">
//       <ProductImage image={selectedVariant?.image} />
//       <div className="product-main">
//         <h1>{title}</h1>
//         <ProductPrice
//           price={selectedVariant?.price}
//           compareAtPrice={selectedVariant?.compareAtPrice}
//         />
//         <br />
//         <ProductForm
//           productOptions={productOptions}
//           selectedVariant={selectedVariant}
//         />
//         <br />
//         <br />
//         <p>
//           <strong>Description</strong>
//         </p>
//         <br />
//         <div dangerouslySetInnerHTML={{__html: descriptionHtml}} />
//         <br />
//       </div>
//       <Analytics.ProductView
//         data={{
//           products: [
//             {
//               id: product.id,
//               title: product.title,
//               price: selectedVariant?.price.amount || '0',
//               vendor: product.vendor,
//               variantId: selectedVariant?.id || '',
//               variantTitle: selectedVariant?.title || '',
//               quantity: 1,
//             },
//           ],
//         }}
//       />
//     </div>
//   );
// }

// const PRODUCT_VARIANT_FRAGMENT = `#graphql
//   fragment ProductVariant on ProductVariant {
//     availableForSale
//     compareAtPrice {
//       amount
//       currencyCode
//     }
//     id
//     image {
//       __typename
//       id
//       url
//       altText
//       width
//       height
//     }
//     price {
//       amount
//       currencyCode
//     }
//     product {
//       title
//       handle
//     }
//     selectedOptions {
//       name
//       value
//     }
//     sku
//     title
//     unitPrice {
//       amount
//       currencyCode
//     }
//   }
// ` as const;

// const PRODUCT_FRAGMENT = `#graphql
//   fragment Product on Product {
//     id
//     title
//     vendor
//     handle
//     descriptionHtml
//     description
//     encodedVariantExistence
//     encodedVariantAvailability
//     options {
//       name
//       optionValues {
//         name
//         firstSelectableVariant {
//           ...ProductVariant
//         }
//         swatch {
//           color
//           image {
//             previewImage {
//               url
//             }
//           }
//         }
//       }
//     }
//     selectedOrFirstAvailableVariant(selectedOptions: $selectedOptions, ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
//       ...ProductVariant
//     }
//     adjacentVariants (selectedOptions: $selectedOptions) {
//       ...ProductVariant
//     }
//     seo {
//       description
//       title
//     }
//   }
//   ${PRODUCT_VARIANT_FRAGMENT}
// ` as const;

// const PRODUCT_QUERY = `#graphql
//   query Product(
//     $country: CountryCode
//     $handle: String!
//     $language: LanguageCode
//     $selectedOptions: [SelectedOptionInput!]!
//   ) @inContext(country: $country, language: $language) {
//     product(handle: $handle) {
//       ...Product
//     }
//   }
//   ${PRODUCT_FRAGMENT}
// ` as const;
