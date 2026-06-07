import {
  data,
} from 'react-router';

import {
  ZodError,
} from 'zod';

import {
  newsletterSchema,
} from '~/lib/newsletter/newsletter.validation';

import {
  subscribeToNewsletter,
} from '~/lib/newsletter/newsletter.service.server';
import type { Route } from './+types/$';

export async function action({
  request,
  context
}: Route.ActionArgs) {
  try {
    const body =
      await request.json();

    const input =
      newsletterSchema.parse(
        body,
      );

    const result =
      await subscribeToNewsletter(
        context,
        input,
      );

    return data(
      result,
      {
        status: 200,
      },
    );
  } catch (
    error
  ) {
    if (
      error instanceof
      ZodError
    ) {
      return data(
        {
          success: false,
          message:
            'Please enter a valid email address.',
        },
        {
          status: 400,
        },
      );
    }

    console.error(
      'NEWSLETTER_ERROR',
      error,
    );

    return data(
      {
        success: false,
        message:
          'Unable to subscribe at this time.',
      },
      {
        status: 500,
      },
    );
  }
}