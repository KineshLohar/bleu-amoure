import type {
    GiftPackagingQuery,
  } from 'storefrontapi.generated';
  
  import type {
    GiftPackaging,
  } from './packaging.types';
  
  function getField(
    fields: any[],
    key: string,
  ) {
    return fields.find(
      (f) => f.key === key,
    );
  }
  
  function getString(
    fields: any[],
    key: string,
    fallback = '',
  ) {
    return (
      getField(
        fields,
        key,
      )?.value ??
      fallback
    );
  }
  
  function getBoolean(
    fields: any[],
    key: string,
  ) {
    return (
      getString(
        fields,
        key,
      ) === 'true'
    );
  }
  
  function getNumber(
    fields: any[],
    key: string,
  ) {
    const value =
      Number(
        getString(
          fields,
          key,
          '0',
        ),
      );
  
    return Number.isNaN(
      value,
    )
      ? 0
      : value;
  }
  
  function getImage(
    fields: any[],
    key: string,
  ) {
    const field =
      getField(
        fields,
        key,
      );
  
    const media =
      field?.reference;
  
    if (
      !media ||
      !('image' in media)
    ) {
      return null;
    }
  
    return {
      id:
        media.id ?? '',
  
      url:
        media.image?.url ??
        '',
  
      altText:
        media.image
          ?.altText ??
        null,
  
      width:
        media.image
          ?.width ??
        null,
  
      height:
        media.image
          ?.height ??
        null,
    };
  }
  
  function mapPackaging(
    node: GiftPackagingQuery['metaobjects']['nodes'][number],
  ): GiftPackaging {
    const fields =
      node.fields ?? [];
  
    return {
      id:
        node.id,
  
      handle:
        node.handle,
  
      name:
        getString(
          fields,
          'name',
        ),
  
      slug:
        getString(
          fields,
          'slug',
        ),
  
      description:
        getString(
          fields,
          'description',
        ),
  
      price:
        getNumber(
          fields,
          'price',
        ),
  
      featured:
        getBoolean(
          fields,
          'featured',
        ),
  
      available:
        getBoolean(
          fields,
          'available',
        ),
  
      material:
        getString(
          fields,
          'material',
        ) || null,
  
      includes:
        getString(
          fields,
          'includes',
        )
          .split('\n')
          .filter(Boolean),
  
      image:
        getImage(
          fields,
          'image',
        ),
  
      sortOrder:
        getNumber(
          fields,
          'sort_order',
        ),
    };
  }
  
  export function mapGiftPackaging(
    data: GiftPackagingQuery,
  ) {
    return data.metaobjects.nodes
      .map(
        mapPackaging,
      )
      .filter(
        (
          packaging,
        ) =>
          packaging.available,
      )
      .sort(
        (
          a,
          b,
        ) =>
          a.sortOrder -
          b.sortOrder,
      );
  }