/**
 * /account/forgot-password — Bleu Amoure
 */

import {useState} from 'react';
import {data, Form, Link, useActionData, useNavigation} from 'react-router';
import type {Route} from './+types/account_.forgot-password';
import {CheckCircle, AlertCircle} from 'lucide-react';

import {AuthCard}  from '~/components/account/AuthCard';
import {AuthInput} from '~/components/account/AuthInput';

import {redirectIfAuthenticated} from '~/lib/auth/customer-session.server';
import {recoverCustomerPassword} from '~/lib/auth/auth.service.server';
import {createCsrfToken}         from '~/lib/security/csrf.server';
import {validateForgotPasswordInput} from '~/lib/auth/auth.validation';
import {AuthenticationError}     from '~/lib/auth/auth.errors';
import {cn} from '~/lib/utils';

interface ActionData {
  fieldErrors?: {email?: string};
  formError?:   string;
  success?:     boolean;
}

export async function loader({context}: Route.LoaderArgs) {
  redirectIfAuthenticated(context);

  const csrfToken = createCsrfToken(context.session);
  const headers   = new Headers({'Set-Cookie': await context.session.commit()});

  return data({csrfToken}, {headers});
}

export async function action({
  request,
  context,
}: Route.ActionArgs): Promise<ActionData> {
  const formData = await request.formData();
  const csrfToken = formData.get("csrdToken")
  const payload  = {email: formData.get('email')};

  const validation = validateForgotPasswordInput(payload);
  if (!validation.success) return {fieldErrors: validation.errors};

  try {
    await recoverCustomerPassword(context, request, payload, csrfToken);
    return {success: true};
  } catch (error) {
    if (error instanceof AuthenticationError) {
      return {formError: error.message};
    }
    // Never reveal whether the email exists
    return {success: true};
  }
}

export default function ForgotPassword({loaderData}: Route.ComponentProps) {
  const actionData   = useActionData<ActionData>();
  const navigation   = useNavigation();
  const isSubmitting = navigation.state === 'submitting';
  const [email, setEmail] = useState('');

  return (
    <AuthCard
      heading="Reset your password."
      subheading="Enter your email address and we will send a recovery link if an account exists."
      variant="recovery"
    >
      {/* Success state */}
      {actionData?.success && (
        <div
          className="flex flex-col items-center text-center py-8"
          style={{animation: 'fadeIn 0.4s ease both'}}
        >
          <div className="w-14 h-14 rounded-full bg-gold-500/10 border border-gold-500/25 flex items-center justify-center mb-5">
            <CheckCircle size={24} className="text-gold-500" strokeWidth={1.5} />
          </div>
          <h2
            className="font-serif text-navy-900 font-light mb-3"
            style={{fontSize: '1.5rem'}}
          >
            Check your inbox.
          </h2>
          <p
            className="font-sans text-ink-soft font-light mb-8"
            style={{fontSize: '0.9375rem', lineHeight: 1.75, maxWidth: '34ch'}}
          >
            If an account exists for{' '}
            <span className="text-navy-900 font-medium">{email}</span>,
            a recovery link has been sent.
          </p>
          <Link
            to="/account/login"
            className="font-sans text-gold-700 hover:text-gold-600 border-b border-gold-500/40 hover:border-gold-500 pb-px transition-all"
            style={{fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase'}}
          >
            Back to Sign In
          </Link>
        </div>
      )}

      {/* Form state */}
      {!actionData?.success && (
        <>
          {actionData?.formError && (
            <div
              role="alert"
              className="flex items-start gap-3 px-4 py-4 rounded-xl bg-red-50 border border-red-100 mb-7"
              style={{animation: 'errorEnter 0.3s ease both'}}
            >
              <AlertCircle size={17} className="text-red-400 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
              <p className="font-sans text-red-600" style={{fontSize: '0.875rem', lineHeight: 1.6}}>
                {actionData.formError}
              </p>
            </div>
          )}

          <Form method="post" noValidate className="space-y-5">
            <input type="hidden" name="csrfToken" value={loaderData?.csrfToken ?? ''} />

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

            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                'w-full py-4 rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer',
                isSubmitting
                  ? 'bg-navy-900/70 text-ivory cursor-wait'
                  : 'bg-navy-900 hover:bg-navy-800 text-ivory hover:-translate-y-0.5',
              )}
              style={{fontSize: '0.75rem', letterSpacing: '0.15em'}}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-ivory/30 border-t-ivory animate-spin" />
                  Sending Link
                </span>
              ) : (
                'Send Recovery Link'
              )}
            </button>
          </Form>

          <p className="text-center mt-7 font-sans text-ink-soft" style={{fontSize: '0.875rem'}}>
            Remember your password?{' '}
            <Link
              to="/account/login"
              className="text-gold-700 hover:text-gold-600 font-medium border-b border-gold-500/40 hover:border-gold-500 pb-px transition-all"
            >
              Sign in
            </Link>
          </p>
        </>
      )}

      <style>{`
        @keyframes errorEnter { from { opacity:0; transform:translateY(-4px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
      `}</style>
    </AuthCard>
  );
}