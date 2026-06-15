import { data } from 'react-router';

import type {
  Route,
} from './+types/marketing.subscribe';

import {
  subscribeToMarketing,
} from '~/lib/marketing/marketing.service.server';

export async function action({
  request,
  context,
}: Route.ActionArgs) {
  const formData =
    await request.formData();

  const email =
    String(
      formData.get(
        'email',
      ) ?? '',
    )
      .trim()
      .toLowerCase();

  if (!email) {
    return data(
      {
        success: false,
        message:
          'Email is required',
      },
      {
        status: 400,
      },
    );
  }

  return data(
    await subscribeToMarketing(
      context,
      email,
    ),
  );
}