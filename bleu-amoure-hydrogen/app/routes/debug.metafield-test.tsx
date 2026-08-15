import type {Route} from './+types/debug.metafield-test';

export async function loader({
  context,
}: Route.LoaderArgs) {
  try {
    const result =
      await context.storefront.mutate(
        `#graphql
          mutation {
            metafieldsSet(
              metafields: [
                {
                  namespace: "custom"
                  key: "test"
                  type: "single_line_text_field"
                  value: "hello"
                  ownerId: "gid://shopify/Customer/8404744077497"
                }
              ]
            ) {
              metafields {
                id
                key
                value
              }

              userErrors {
                field
                message
                code
              }
            }
          }
        `,
      );

    return Response.json(result);
  } catch (error) {
    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : String(error),
      },
      {
        status: 500,
      },
    );
  }
}