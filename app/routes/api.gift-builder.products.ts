
import type {Route} from './+types/api.gift-builder.products';

import {
  getGiftBuilderProducts,
} from '~/lib/gift-builder/gift-builder.service.server';

export async function loader({
  context,
  request,
}: Route.LoaderArgs) {
  const url =
    new URL(
      request.url,
    );

  const search =
    url.searchParams.get(
      'search',
    );

  const after =
    url.searchParams.get(
      'after',
    );

  const queryParts: string[] =
    [
      'status:active',
    ];

  if (
    search &&
    search.trim()
  ) {
    queryParts.push(
      `title:*${search.trim()}*`,
    );
  }

  const query =
    queryParts.join(
      ' AND ',
    );

  const data =
    await getGiftBuilderProducts(
      context,
      {
        first: 24,
        after,
        query,
      },
    );

  return Response.json(data);
}