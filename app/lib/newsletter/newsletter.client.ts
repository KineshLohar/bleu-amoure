export interface NewsletterResponse {
    success: boolean;
    message: string;
    created?: boolean;
    alreadySubscribed?: boolean;
}

export type NewsletterSource =
    | 'FOOTER'
    | 'BLUE_CIRCLE'
    | 'BLOG'
    | 'POPUP'
    | 'ACCOUNT'
    | 'CHECKOUT'
    | 'MANUAL';

export async function subscribeToNewsletter(
    email: string,
    source: NewsletterSource,
): Promise<NewsletterResponse> {
    const response =
        await fetch(
            '/api/newsletter',
            {
                method: 'POST',

                headers: {
                    'Content-Type':
                        'application/json',
                },

                body: JSON.stringify({
                    email,
                    source,
                }),
            },
        );

    const result =
        (await response.json()) as NewsletterResponse;

    return result;
}