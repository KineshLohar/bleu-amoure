import type {
    GiftBox,
    GiftMedia,
    GiftMoney,
    GiftVariant,
  } from "./gift.types";
  
  function getField(
    fields: any[],
    key: string,
  ) {
    return fields.find(
      (field) => field.key === key,
    );
  }
  
  function getString(
    fields: any[],
    key: string,
  ) {
    return getField(fields, key)?.value ?? "";
  }
  
  function getBoolean(
    fields: any[],
    key: string,
  ) {
    return getField(fields, key)?.value === "true";
  }
  
  function getReference(
    fields: any[],
    key: string,
  ) {
    return getField(fields, key)?.reference ?? null;
  }
  
  function getReferences(
    fields: any[],
    key: string,
  ) {
    return (
      getField(fields, key)?.references
        ?.nodes ?? []
    );
  }
  
  function mapMedia(
    reference: any,
  ): GiftMedia | null {
    const image = reference?.image;
  
    if (!image?.id) {
      return null;
    }
  
    return {
      id: image.id,
      url: image.url,
      altText: image.altText ?? null,
      width: image.width ?? null,
      height: image.height ?? null,
    };
  }
  
  function mapVariant(
    variant: any,
  ): GiftVariant {
    return {
      id: variant.id,
      title: variant.title,
      availableForSale:
        variant.availableForSale,
      quantityAvailable:
        variant.quantityAvailable ?? 0,
      currentlyNotInStock:
        variant.currentlyNotInStock ?? false,
      requiresShipping:
        variant.requiresShipping ?? true,
      image: variant.image
        ? {
            id: variant.image.id,
            url: variant.image.url,
            altText:
              variant.image.altText ?? null,
            width:
              variant.image.width ?? null,
            height:
              variant.image.height ?? null,
          }
        : null,
      price: variant.price,
      compareAtPrice:
        variant.compareAtPrice ?? null,
      selectedOptions:
        variant.selectedOptions ?? [],
      product: {
        id: variant.product.id,
        handle: variant.product.handle,
        title: variant.product.title,
        vendor: variant.product.vendor,
        availableForSale:
          variant.product.availableForSale,
      },
    };
  }
  
  function parseRichText(
    value: string,
  ) {
    if (!value) {
      return "";
    }
  
    try {
      const parsed = JSON.parse(value);
  
      function extract(node: any): string {
        if (!node) {
          return "";
        }
  
        if (node.type === "text") {
          return node.value ?? "";
        }
  
        if (
          Array.isArray(node.children)
        ) {
          return node.children
            .map(extract)
            .join(" ");
        }
  
        return "";
      }
  
      return extract(parsed).trim();
    } catch {
      return value;
    }
  }
  
  function isAvailable(
    variant: GiftVariant,
  ) {
    return (
      variant.availableForSale &&
      !variant.currentlyNotInStock &&
      variant.quantityAvailable > 0
    );
  }
  
  function calculateSubtotal(
    includedVariants: GiftVariant[],
    packagingVariant:
      | GiftVariant
      | null,
  ): GiftMoney {
    const amount =
      includedVariants.reduce(
        (total, variant) =>
          total +
          Number(variant.price.amount),
        0,
      ) +
      (packagingVariant
        ? Number(
            packagingVariant.price.amount,
          )
        : 0);
  
    const currencyCode =
      includedVariants[0]?.price
        .currencyCode ??
      packagingVariant?.price
        .currencyCode ??
      "INR";
  
    return {
      amount: String(amount),
      currencyCode,
    };
  }
  
  export function mapGiftBox(
    node: any,
  ): GiftBox {
    const fields = node.fields ?? [];
  
    const includedVariants =
      getReferences(
        fields,
        "included_variants",
      ).map(mapVariant);
  
    const packagingReference =
      getReference(
        fields,
        "packaging_variant",
      );
  
    const packagingVariant =
      packagingReference
        ? mapVariant(packagingReference)
        : null;
  
    const subtotal =
      calculateSubtotal(
        includedVariants,
        packagingVariant,
      );
  
    const availableForSale =
      includedVariants.length > 0 &&
      includedVariants.every(isAvailable) &&
      (!packagingVariant ||
        isAvailable(packagingVariant));
  
    return {
      id: node.id,
      handle: node.handle,
      title: getString(
        fields,
        "title",
      ),
      slug: getString(
        fields,
        "slug",
      ),
      tagline: getString(
        fields,
        "tagline",
      ),
      description: parseRichText(
        getString(
          fields,
          "description",
        ),
      ),
      mood: getString(
        fields,
        "mood",
      ),
      occasion: getString(
        fields,
        "occasion",
      ),
      packagingType: getString(
        fields,
        "packaging_type",
      ),
      allowNote: getBoolean(
        fields,
        "allow_note",
      ),
      featured: getBoolean(
        fields,
        "featured",
      ),
      heroImage: mapMedia(
        getReference(
          fields,
          "hero_image",
        ),
      ),
      openImage: mapMedia(
        getReference(
          fields,
          "open_image",
        ),
      ),
      includedVariants,
      packagingVariant,
      availableForSale,
      subtotal,
      totalPrice:
        Number(subtotal.amount),
    };
  }
  
  export function mapGiftBoxes(
    result: any,
  ): GiftBox[] {
    return result.metaobjects.nodes.map(
      mapGiftBox,
    );
  }