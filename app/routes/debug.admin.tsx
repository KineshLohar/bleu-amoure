import { getActiveCustomerCart, saveActiveCustomerCart } from '~/lib/customer-cart/customer-cart.service.server';
import type { Route } from './+types/debug.admin';

export async function loader({
    context,
}: Route.LoaderArgs) {


  await saveActiveCustomerCart(
    context,
    "gid://shopify/Cart/hWNCrZzlGIEoo2q1lOdv95ro?key=142dfec15b193aab6ad5982ab1d3f49b",
  );
  
  const result =
    await getActiveCustomerCart(
      context,
    );
  
    return Response.json(result);

    // const response = await fetch(
    //     `${context.env.PUBLIC_STORE_DOMAIN}/admin/api/2025-07/graphql.json`,
    //     {
    //         method: 'POST',
    //         headers: {
    //             'Content-Type': 'application/json',
    //             'X-Shopify-Access-Token':
    //                 context.env.SHOPIFY_ADMIN_API_ACCESS_TOKEN,
    //         },
    //         body: JSON.stringify({
    //             query: `
    //     mutation {
    //       metafieldsSet(
    //         metafields: [
    //           {
    //             ownerId: "gid://shopify/Customer/8376211505337"
    //             namespace: "custom"
    //             key: "test"
    //             type: "single_line_text_field"
    //             value: "hello"
    //           }
    //         ]
    //       ) {
    //         metafields {
    //           id
    //           namespace
    //           key
    //           value
    //         }

    //         userErrors {
    //           field
    //           message
    //           code
    //         }
    //       }
    //     }
    //   `,
    //         }),
    //     },
    // );

    // const text =
    //     await response.text();

    // return Response.json({
    //     status: response.status,
    //     ok: response.ok,
    //     body: text,
    // });
}