
import {
    addCuratedGiftToCart,
} from '~/lib/cart/services/add-curated-gift.server';

export async function action({
    request,
    context,
}: any) {
    // const formData = await request.formData();
    const payload = await request.json();

    // const payload = {
    //     giftMetaobjectId:
    //         String(
    //             formData.get(
    //                 'giftMetaobjectId',
    //             ),
    //         ),
    // };

    const result =
        await addCuratedGiftToCart(
            context,
            payload,
        );

    return Response.json(result);
}