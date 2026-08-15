import { getGiftPackaging } from '~/lib/gift-builder/packaging/packaging.service.server';
import type {
    Route,
  } from './+types/api.gift-builder.packaging';
  
  export async function loader({
    context,
  }: Route.LoaderArgs) {
    const data =
      await getGiftPackaging(
        context,
      );
  
    return Response.json(
      data,
    );
  }