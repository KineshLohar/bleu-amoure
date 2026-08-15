/**
 * CUSTOMER VALIDATION — Bleu Amoure
 *
 * Customer domain validation contracts.
 * Shared across services/routes.
 */

import {z} from 'zod';

import type {
  CustomerProfileUpdateInput,
  AddressCreateInput,
  AddressUpdateInput,
} from './customer.types';

import {CustomerUpdateError} from './customer.errors';

/* -------------------------------------------------------------------------- */
/* Shared validators                                                          */
/* -------------------------------------------------------------------------- */

const optionalNameSchema = z
  .string()
  .trim()
  .min(2, 'Must be at least 2 characters')
  .max(50, 'Must be less than 50 characters')
  .optional();

const phoneSchema = z
  .string()
  .trim()
  .min(6, 'Invalid phone number')
  .max(20, 'Phone number too long')
  .optional();

const addressLineSchema = z
  .string()
  .trim()
  .min(2, 'Address is required')
  .max(120, 'Address is too long');

const citySchema = z
  .string()
  .trim()
  .min(2, 'City is required')
  .max(80, 'City is too long');

const provinceSchema = z
  .string()
  .trim()
  .max(80, 'State/Province too long')
  .optional();

const countrySchema = z
  .string()
  .trim()
  .min(2, 'Country is required')
  .max(80, 'Country is too long');

const zipSchema = z
  .string()
  .trim()
  .min(3, 'Postal code is required')
  .max(20, 'Postal code too long');

/* -------------------------------------------------------------------------- */
/* Profile                                                                    */
/* -------------------------------------------------------------------------- */

export const customerProfileSchema = z.object({
  firstName: optionalNameSchema,
  lastName: optionalNameSchema,
  phone: phoneSchema,
  acceptsMarketing: z.boolean().optional(),
});

/* -------------------------------------------------------------------------- */
/* Address                                                                    */
/* -------------------------------------------------------------------------- */

export const addressCreateSchema = z.object({
  firstName: optionalNameSchema,
  lastName: optionalNameSchema,
  address1: addressLineSchema,
  address2: z
    .string()
    .trim()
    .max(120, 'Address line too long')
    .optional(),
  city: citySchema,
  province: provinceSchema,
  country: countrySchema,
  zip: zipSchema,
  phone: phoneSchema,
});

export const addressUpdateSchema =
  addressCreateSchema.extend({
    id: z
      .string()
      .trim()
      .min(1, 'Address id is required'),
  });

/* -------------------------------------------------------------------------- */
/* Error formatter                                                            */
/* -------------------------------------------------------------------------- */

function formatZodErrors(
  error: z.ZodError,
): Record<string, string> {
  const formatted: Record<string, string> = {};

  for (const issue of error.issues) {
    const path = issue.path.join('.');

    if (!formatted[path]) {
      formatted[path] = issue.message;
    }
  }

  return formatted;
}

/* -------------------------------------------------------------------------- */
/* Safe validation                                                            */
/* -------------------------------------------------------------------------- */

export function validateCustomerProfileInput(
  input: unknown,
) {
  return customerProfileSchema.safeParse(input);
}

export function validateAddressCreateInput(
  input: unknown,
) {
  return addressCreateSchema.safeParse(input);
}

export function validateAddressUpdateInput(
  input: unknown,
) {
  return addressUpdateSchema.safeParse(input);
}

/* -------------------------------------------------------------------------- */
/* Strict parsing                                                             */
/* -------------------------------------------------------------------------- */

export function parseCustomerProfileInput(
  input: unknown,
): CustomerProfileUpdateInput {
  const result =
    customerProfileSchema.safeParse(input);

  if (!result.success) {
    throw new CustomerUpdateError(
      'Invalid customer profile input',
      {
        details: formatZodErrors(result.error),
      },
    );
  }

  return result.data;
}

export function parseAddressCreateInput(
  input: unknown,
): AddressCreateInput {
  const result =
    addressCreateSchema.safeParse(input);

  if (!result.success) {
    throw new CustomerUpdateError(
      'Invalid address input',
      {
        details: formatZodErrors(result.error),
      },
    );
  }

  return result.data;
}

export function parseAddressUpdateInput(
  input: unknown,
): AddressUpdateInput {
  const result =
    addressUpdateSchema.safeParse(input);

  if (!result.success) {
    throw new CustomerUpdateError(
      'Invalid address update input',
      {
        details: formatZodErrors(result.error),
      },
    );
  }

  return result.data;
}