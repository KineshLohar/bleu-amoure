/**
 * AUTH VALIDATION — Bleu Amoure
 *
 * Centralized auth validation contracts.
 * Shared between routes/services.
 */

import {z} from 'zod';

import type {
  LoginInput,
  RegisterInput,
  ForgotPasswordInput,
  AuthValidationResult,
} from './auth.types';

import {AuthValidationError} from './auth.errors';

/**
 * Shared validators
 */

const emailSchema = z
  .string()
  .trim()
  .min(1, 'Email is required')
  .email('Enter a valid email address')
  .max(254, 'Email is too long');

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(128, 'Password is too long');

const firstNameSchema = z
  .string()
  .trim()
  .min(2, 'First name is required')
  .max(50, 'First name is too long');

const lastNameSchema = z
  .string()
  .trim()
  .min(2, 'Last name is required')
  .max(50, 'Last name is too long');

/**
 * Login
 */

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

/**
 * Register
 */

export const registerSchema = z
  .object({
    firstName: firstNameSchema,
    lastName: lastNameSchema,
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: passwordSchema,
    acceptsMarketing:
      z.boolean().optional(),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      path: ['confirmPassword'],
      message: 'Passwords do not match',
    },
  );

/**
 * Forgot password
 */

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

/**
 * Error formatter
 */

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

/**
 * Safe validation helper
 */

function validate<T>(
  schema: z.ZodSchema<T>,
  input: unknown,
): AuthValidationResult<T> {
  const result = schema.safeParse(input);

  if (!result.success) {
    return {
      success: false,
      errors: formatZodErrors(result.error),
    };
  }

  return {
    success: true,
    data: result.data,
  };
}

/**
 * Login validation
 */

export function validateLoginInput(
  input: unknown,
): AuthValidationResult<LoginInput> {
  return validate(loginSchema, input);
}

/**
 * Register validation
 */

export function validateRegisterInput(
  input: unknown,
): AuthValidationResult<RegisterInput> {
  return validate(registerSchema, input);
}

/**
 * Forgot password validation
 */

export function validateForgotPasswordInput(
  input: unknown,
): AuthValidationResult<ForgotPasswordInput> {
  return validate(forgotPasswordSchema, input);
}

/**
 * Strict validation (throws)
 * Useful for service layer
 */

export function parseLoginInput(
  input: unknown,
): LoginInput {
  const result = loginSchema.safeParse(input);

  if (!result.success) {
    throw new AuthValidationError(
      'Invalid login input',
      {
        details: formatZodErrors(result.error),
      },
    );
  }

  return result.data;
}

export function parseRegisterInput(
  input: unknown,
): RegisterInput {
  const result = registerSchema.safeParse(input);

  if (!result.success) {
    throw new AuthValidationError(
      'Invalid registration input',
      {
        details: formatZodErrors(result.error),
      },
    );
  }

  return result.data;
}

export function parseForgotPasswordInput(
  input: unknown,
): ForgotPasswordInput {
  const result = forgotPasswordSchema.safeParse(input);

  if (!result.success) {
    throw new AuthValidationError(
      'Invalid password recovery input',
      {
        details: formatZodErrors(result.error),
      },
    );
  }

  return result.data;
}