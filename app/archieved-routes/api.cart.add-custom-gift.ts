
import {
    addCustomGiftToCart,
} from '~/lib/cart/services/add-custom-gift.server';

export async function action({
    request,
    context,
}: any) {
    const payload =
        await request.json();

    // const selectedVariantIdsRaw =
    //     JSON.parse(
    //         String(
    //             formData.get(
    //                 'selectedVariantIds',
    //             ),
    //         ),
    //     );

    // const payload = {
    //     selectedVariantIds:
    //         Array.isArray(
    //             selectedVariantIdsRaw,
    //         )
    //             ? selectedVariantIdsRaw.filter(
    //                 (
    //                     id,
    //                 ): id is string =>
    //                     typeof id ===
    //                     'string',
    //             )
    //             : [],

    //     packagingId:
    //         String(
    //             formData.get(
    //                 'packagingId',
    //             ) ?? '',
    //         ),

    //     recipientName:
    //         String(
    //             formData.get(
    //                 'recipientName',
    //             ) ?? '',
    //         ),

    //     senderName:
    //         String(
    //             formData.get(
    //                 'senderName',
    //             ) ?? '',
    //         ),

    //     message:
    //         String(
    //             formData.get(
    //                 'message',
    //             ) ?? '',
    //         ),

    //     occasionId:
    //         String(
    //             formData.get(
    //                 'occasionId',
    //             ) ?? '',
    //         ),
    // };

    const result =
        await addCustomGiftToCart(
            context,
            payload,
        );

    return Response.json(result);
}