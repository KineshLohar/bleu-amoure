import type {
    CartApiQueryFragment,
  } from 'storefrontapi.generated';
  
  function getAttribute(
    line:
      CartApiQueryFragment['lines']['nodes'][number],
    key: string,
  ) {
    return (
      line.attributes?.find(
        (attr) =>
          attr.key === key,
      )?.value ?? null
    );
  }
  
  export function getDisplayCartQuantity(
    cart:
      CartApiQueryFragment | null,
  ) {
  
    if (!cart) {
      return 0;
    }
  
    const countedBundles =
      new Set<string>();
  
    let total = 0;
  
    for (const line of cart.lines
      ?.nodes ?? []) {
  
      const bundleType =
        getAttribute(
          line,
          '_bundle_type',
        );
  
      if (
        bundleType ===
          'curated_gift' ||
        bundleType ===
          'custom_gift'
      ) {
  
        const bundleId =
          getAttribute(
            line,
            '_bundle_id',
          );
  
        if (
          bundleId &&
          !countedBundles.has(
            bundleId,
          )
        ) {
  
          countedBundles.add(
            bundleId,
          );
  
          total +=
            line.quantity;
        }
  
        continue;
      }
  
      total += line.quantity;
    }
  
    return total;
  }