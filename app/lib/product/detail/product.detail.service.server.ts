/**
 * PRODUCT DETAIL SERVICE — Bleu Amoure
 *
 * Business orchestration layer.
 */

import type {RouteContext} from '~/lib/types/route-context';

import {
  fetchProductDetail,
  fetchRelatedProducts,
} from './product.detail.repository';

import {
  mapProductDetail,
  mapRelatedProducts,
} from './product.detail.mapper';

import type {
  SelectedOptionInput,
} from './product.detail.types';

import {captureException} from '~/lib/infrastructure/monitoring.server';

// ─────────────────────────────────────────────────────────────
// URL selected options parser
// ─────────────────────────────────────────────────────────────

function parseSelectedOptions(
  url: URL,
): SelectedOptionInput[] {
  const ignoredKeys =
    new Set([
      '_data',
      'index',
    ]);

  const selectedOptions:
    SelectedOptionInput[] =
      [];

  for (const [
    key,
    value,
  ] of url.searchParams.entries()) {
    if (
      ignoredKeys.has(key)
    ) {
      continue;
    }

    if (!value) {
      continue;
    }

    selectedOptions.push({
      name: key,
      value,
    });
  }

  return selectedOptions;
}

// ─────────────────────────────────────────────────────────────
// Product detail
// ─────────────────────────────────────────────────────────────

export async function getProductDetail(
  context: RouteContext,
  request: Request,
  handle: string,
) {
  try {
    const url =
      new URL(
        request.url,
      );

    const selectedOptions =
      parseSelectedOptions(
        url,
      );

    const result =
      await fetchProductDetail(
        context,
        handle,
      );

    if (!result?.product) {
      throw new Response(
        null,
        {
          status: 404,
        },
      );
    }

    return mapProductDetail(
      result,
      selectedOptions,
    );
  } catch (error) {
    if (
      error instanceof
      Response
    ) {
      throw error;
    }

    captureException(
      error,
      {
        metadata: {
          operation:
            'product_detail',
          handle,
        },
      },
    );

    throw new Response(
      null,
      {
        status: 500,
      },
    );
  }
}

// ─────────────────────────────────────────────────────────────
// Related products
// ─────────────────────────────────────────────────────────────

export async function getRelatedProducts(
  context: RouteContext,
  collectionHandle: string,
  excludeHandle: string,
) {
  try {
    const result =
      await fetchRelatedProducts(
        context,
        {
          collectionHandle,
          excludeHandle,
          first: 4,
        },
      );

    return mapRelatedProducts(
      result,
      excludeHandle,
    );
  } catch (error) {
    captureException(
      error,
      {
        metadata: {
          operation:
            'related_products',
          collectionHandle,
          excludeHandle,
        },
      },
    );

    return [];
  }
}