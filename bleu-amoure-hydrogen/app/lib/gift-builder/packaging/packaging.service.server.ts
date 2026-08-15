
  
  import {
    fetchGiftPackaging,
  } from './packaging.repository';
  
  import {
    mapGiftPackaging,
  } from './packaging.mapper';
import type { RouteContext } from '~/lib/types/route-context';
  
  export async function getGiftPackaging(
    context: RouteContext,
  ) {
    const data =
      await fetchGiftPackaging(
        context,
      );
  
    return mapGiftPackaging(
      data,
    );
  }