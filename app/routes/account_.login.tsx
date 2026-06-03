/**
 * /account/login — Bleu Amoure
 *
 * Custom Storefront API authentication.
 * No Shopify OAuth. No redirects to hosted pages.
 * Complete UI/UX control.
 *
 * Loader  → redirects to /account if already authenticated
 * Action  → validates form → calls auth service → sets session → redirects
 * UI      → split-panel, floating label inputs, premium error states
 */

import { useState, useEffect } from 'react';
import {
  Form,
  Link,
  useActionData,
  useNavigation,
  redirect,
  data,
} from 'react-router';
import type { Route } from './+types/account_.login';

import { AuthCard } from '~/components/account/AuthCard';
import { AuthInput } from '~/components/account/AuthInput';

import { redirectIfAuthenticated } from '~/lib/auth/customer-session.server';
import { loginCustomer } from '~/lib/auth/auth.service.server';
import { commitCustomerSession } from '~/lib/auth/customer-session.server';
import { createCsrfToken } from '~/lib/security/csrf.server';

import {
  validateLoginInput,
} from '~/lib/auth/auth.validation';

import {
  InvalidCredentialsError,
  AuthValidationError,
  AuthenticationError,
} from '~/lib/auth/auth.errors';

import { cn } from '~/lib/utils';
import { AlertCircle } from 'lucide-react';

// ── Types ─────────────────────────────────────────────────────────────────────

interface ActionData {
  fieldErrors?: {
    email?: string;
    password?: string;
  };
  formError?: string;
}

// ── Loader ────────────────────────────────────────────────────────────────────

export async function loader({ context }: Route.LoaderArgs) {
  // Kick authenticated users back to their account
  redirectIfAuthenticated(context);

  // Generate CSRF token for this session
  const csrfToken = createCsrfToken(context.session);
  const headers = new Headers({
    'Set-Cookie': await context.session.commit(),
  });

  return data({ csrfToken }, { headers });
}

// ── Action ────────────────────────────────────────────────────────────────────

export async function action({
  request,
  context,
}: Route.ActionArgs): Promise<Response | ActionData> {
  const formData = await request.formData();
  const csrfToken = formData.get("csrfToken")
  const payload = {
    email: formData.get('email'),
    password: formData.get('password'),
  };

  // 1. Client-safe validation first — return field errors to UI
  const validation = validateLoginInput(payload);

  if (!validation.success) {
    return { fieldErrors: validation.errors } satisfies ActionData;
  }

  try {
    const result =
      await loginCustomer(
        context,
        request,
        payload,
        csrfToken,
      );

    const sessionHeaders =
      await commitCustomerSession(
        context,
      );

    const headers =
      new Headers(
        sessionHeaders,
      );

    if (
      result.cartHeaders
    ) {
      result.cartHeaders.forEach(
        (value, key) => {
          headers.append(
            key,
            value,
          );
        },
      );
    }

    return redirect(
      '/account',
      { headers },
    );
  } catch (error) {
    // 4. Map domain errors → user-friendly messages

    if (error instanceof InvalidCredentialsError) {
      return {
        formError:
          'The email or password you entered is incorrect. Please try again.',
      } satisfies ActionData;
    }

    if (error instanceof AuthValidationError) {
      return {
        formError: 'Please check your details and try again.',
      } satisfies ActionData;
    }

    if (error instanceof AuthenticationError) {
      // Rate limiting, CSRF, etc.
      return {
        formError: error.message,
      } satisfies ActionData;
    }

    // Unexpected — don't expose internals
    return {
      formError:
        'Something went wrong. Please try again in a moment.',
    } satisfies ActionData;
  }
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function AccountLogin({
  loaderData,
}: Route.ComponentProps) {
  const actionData = useActionData<ActionData>();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  // Field values controlled — so floating label works
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Scroll to error on mount
  useEffect(() => {
    if (actionData?.formError) {
      document
        .getElementById('form-error')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [actionData?.formError]);

  return (
    <AuthCard
      heading="Welcome back."
      subheading="Sign in to your account to view orders, manage addresses, and continue where you left off."
      variant="login"
    >
      {/* Form error banner */}
      {actionData?.formError && (
        <div
          id="form-error"
          role="alert"
          className="flex items-start gap-3 px-4 py-4 rounded-xl bg-red-50 border border-red-100 mb-7"
          style={{ animation: 'errorEnter 0.3s ease both' }}
        >
          <AlertCircle
            size={17}
            className="text-red-400 flex-shrink-0 mt-0.5"
            strokeWidth={1.5}
          />
          <p className="font-sans text-red-600" style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>
            {actionData.formError}
          </p>
        </div>
      )}

      {/* Login form */}
      <Form method="post" noValidate className="space-y-4">
        {/* CSRF hidden field */}
        <input type="hidden" name="csrfToken" value={loaderData?.csrfToken ?? ''} />

        {/* Email */}
        <AuthInput
          name="email"
          type="email"
          label="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={actionData?.fieldErrors?.email}
          autoComplete="email"
          autoCapitalize="none"
          inputMode="email"
          required
        />

        {/* Password */}
        <AuthInput
          name="password"
          type="password"
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={actionData?.fieldErrors?.password}
          autoComplete="current-password"
          required
        />

        {/* Forgot password */}
        <div className="flex justify-end -mt-1">
          <Link
            to="/account/forgot-password"
            className="font-sans text-gold-700 hover:text-gold-600 transition-colors"
            style={{ fontSize: '0.8rem' }}
          >
            Forgot your password?
          </Link>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            'w-full py-4 rounded-xl font-sans font-semibold tracking-wider uppercase cursor-pointer',
            'transition-all duration-300',
            isSubmitting
              ? 'bg-navy-900/70 text-ivory cursor-wait'
              : 'bg-navy-900 hover:bg-navy-800 text-ivory hover:-translate-y-0.5 active:translate-y-0',
          )}
          style={{ fontSize: '0.75rem', letterSpacing: '0.15em' }}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <span
                className="inline-block w-4 h-4 rounded-full border-2 border-ivory/30 border-t-ivory animate-spin"
              />
              Signing In
            </span>
          ) : (
            'Sign In'
          )}
        </button>
      </Form>

      {/* Divider */}
      <div className="flex items-center gap-4 my-7">
        <div className="h-px flex-1 bg-pearl" />
        <span
          className="font-sans text-ink-muted"
          style={{ fontSize: '0.75rem', letterSpacing: '0.08em' }}
        >
          or
        </span>
        <div className="h-px flex-1 bg-pearl" />
      </div>

      {/* Register link */}
      <p
        className="text-center font-sans text-ink-soft"
        style={{ fontSize: '0.875rem' }}
      >
        Don&rsquo;t have an account?{' '}
        <Link
          to="/account/register"
          className="text-gold-700 hover:text-gold-600 font-medium border-b border-gold-500/40 hover:border-gold-500 pb-px transition-all"
        >
          Create one
        </Link>
      </p>

      <style>{`
        @keyframes errorEnter {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </AuthCard>
  );
}











// import type {Route} from './+types/account_.login';

// export async function loader({request, context}: Route.LoaderArgs) {
//   const url = new URL(request.url);
//   const acrValues = url.searchParams.get('acr_values') || undefined;
//   const loginHint = url.searchParams.get('login_hint') || undefined;
//   const loginHintMode = url.searchParams.get('login_hint_mode') || undefined;
//   const locale = url.searchParams.get('locale') || undefined;

//   return context.customerAccount.login({
//     countryCode: context.storefront.i18n.country,
//     acrValues,
//     loginHint,
//     loginHintMode,
//     locale,
//   });
// }
