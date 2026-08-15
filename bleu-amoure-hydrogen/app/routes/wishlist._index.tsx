import { useEffect } from 'react';
import {
  Link,
  useFetcher,
} from 'react-router';

import { Money } from '@shopify/hydrogen';

import { useWishlist } from '~/components/wishlist/WishlistContext';

import { getWishlistProducts } from '~/lib/wishlist/wishlist.service.server';
import type { Route } from './+types/wishlist._index';

export async function action({
  request,
  context,
}: Route.ActionArgs) {
  const formData =
    await request.formData();

  const variantIds =
    JSON.parse(
      String(
        formData.get(
          'variantIds',
        ) ?? '[]',
      ),
    ) as string[];

  const products =
    await getWishlistProducts(
      context,
      variantIds,
    );

  return Response.json({
    products,
  });
}

export default function WishlistPage() {
  const {
    items,
    toggle
  } = useWishlist();

  const fetcher =
    useFetcher<{
      products: Awaited<
        ReturnType<
          typeof getWishlistProducts
        >
      >;
    }>();

  useEffect(() => {
    const variantIds =
      items
        .filter(
          (
            item,
          ) =>
            item.type ===
            'variant',
        )
        .map(
          (
            item,
          ) =>
            item.variantId,
        );

    const formData =
      new FormData();

    formData.append(
      'variantIds',
      JSON.stringify(
        variantIds,
      ),
    );

    fetcher.submit(
      formData,
      {
        method: 'post',
      },
    );
  }, [
    items,
  ]);

  if (
    items.length === 0
  ) {
    return (
      <div className="min-h-screen bg-ivory">
        <div className="container-bleu py-32 text-center">
          <h1 className="font-serif text-4xl text-navy-900">
            Your Collection Awaits
          </h1>

          <p className="mt-5 text-ink-muted max-w-xl mx-auto">
            Save meaningful pieces and curated gifts here
            to revisit when the moment feels right.
          </p>

          <Link
            to="/collections/all"
            className="inline-flex mt-8 px-8 py-4 rounded-full bg-navy-900 text-ivory"
          >
            Explore Collections
          </Link>
        </div>
      </div>
    );
  }

  const loading =
    fetcher.state !==
    'idle' &&
    !fetcher.data;

  const products =
    fetcher.data
      ?.products ??
    [];

  return (
    <div className="min-h-screen bg-ivory">
      <div className="container-bleu py-14">
        <div className="mb-12">
          <h1 className="font-serif text-5xl text-navy-900">
            Your Collection
          </h1>

          <p className="mt-3 text-ink-muted">
            Pieces you've chosen to keep close.
          </p>
        </div>

        {loading ? (
          <div className="py-20 text-center">
            Loading...
          </div>
        ) : (
          <div
            className="
              grid
              grid-cols-2
              lg:grid-cols-4
              gap-x-5
              gap-y-12
            "
          >
            {products.map(
              (
                product,
              ) => (
                <Link
                  key={
                    product.variantId
                  }
                  to={`/products/${product.handle}`}
                  className="block"
                >
                  <div className="aspect-square rounded-2xl overflow-hidden bg-pearl">
                    {product.image && (
                      <img
                        src={
                          product.image.url
                        }
                        alt={
                          product.image.altText ??
                          product.title
                        }
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>

                  <div className="mt-4">
                    <h3 className="font-serif text-navy-900">
                      {product.title}
                    </h3>

                    <p className="text-sm text-ink-muted mt-1">
                      {
                        product.variantTitle
                      }
                    </p>

                    <div className="mt-2">
                      <Money
                        data={
                          product.price
                        }
                      />
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();

                        toggle({
                          type: 'variant',
                          variantId:
                            product.variantId,
                        });
                      }}
                      className="mt-4 text-sm text-ink-muted hover:text-navy-900 transition-colors">
                      Remove from Collection
                    </button>
                  </div>
                </Link>
              ),
            )}
          </div>
        )}
      </div>
    </div>
  );
}