import { adminGraphQL } from "../shopify/admin.server";
import type { RouteContext } from "../types/route-context";
import { CUSTOMER_WISHLIST_QUERY, SAVE_WISHLIST_MUTATION } from "../../graphql/wishlist.mutations";
interface CustomerWishlistResponse {
    customer: {
        id: string;

        metafield: {
            value: string;
        } | null;
    } | null;
}

interface SaveWishlistResponse {
    metafieldsSet: {
        metafields: Array<{
            id: string;
            value: string;
        }>;

        userErrors: Array<{
            field?: string[];
            message: string;
            code?: string;
        }>;
    };
}

export async function getWishlistMetafield(
    context: RouteContext,
    customerId: string,
) {
    return adminGraphQL<
        CustomerWishlistResponse
    >(
        context,
        CUSTOMER_WISHLIST_QUERY,
        {
            customerId,
        },
    );
}

export async function saveWishlistMetafield(
    context: RouteContext,
    customerId: string,
    wishlist: string,
) {
    return adminGraphQL<
        SaveWishlistResponse
    >(
        context,
        SAVE_WISHLIST_MUTATION,
        {
            customerId,
            wishlist,
        },
    );
}