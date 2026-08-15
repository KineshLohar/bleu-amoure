'use server';

import { subscribeToNewsletter } from "./newsletter.server";


export async function subscribeNewsletterAction(
  prevState: Parameters<
    typeof subscribeToNewsletter
  >[0],
  formData: FormData,
) {
  return subscribeToNewsletter(
    prevState,
    formData,
  );
}