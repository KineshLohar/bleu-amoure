/**
 * /account/register — Bleu Amoure
 *
 * New customer registration.
 * No hosted Shopify pages. Complete UI control.
 *
 * Loader  → redirects to /account if already authenticated
 * Action  → validates → calls registerCustomer → auto-login → redirect
 * UI      → split-panel, floating labels, password strength, inline errors
 */

import {useState, useEffect} from 'react';
import {
  Form,
  Link,
  useActionData,
  useNavigation,
  redirect,
  data,
} from 'react-router';
import type {Route} from './+types/account_.register';
import {AlertCircle, Check} from 'lucide-react';

import {AuthCard}  from '~/components/account/AuthCard';
import {AuthInput} from '~/components/account/AuthInput';

import {
  redirectIfAuthenticated,
  commitCustomerSession,
} from '~/lib/auth/customer-session.server';

import {registerCustomer, loginCustomer} from '~/lib/auth/auth.service.server';
import {createCsrfToken}                 from '~/lib/security/csrf.server';
import {validateRegisterInput}           from '~/lib/auth/auth.validation';

import {
  RegistrationError,
  AuthValidationError,
  AuthenticationError,
} from '~/lib/auth/auth.errors';

import {cn} from '~/lib/utils';

// ── Types ─────────────────────────────────────────────────────────────────────

interface ActionData {
  fieldErrors?: {
    firstName?:      string;
    lastName?:       string;
    email?:          string;
    password?:       string;
    confirmPassword?: string;
  };
  formError?: string;
}

// ── Password strength ─────────────────────────────────────────────────────────

interface StrengthRule {
  label: string;
  test:  (pw: string) => boolean;
}

const RULES: StrengthRule[] = [
  {label: 'At least 8 characters',     test: (pw) => pw.length >= 8},
  {label: 'One uppercase letter',       test: (pw) => /[A-Z]/.test(pw)},
  {label: 'One number',                 test: (pw) => /\d/.test(pw)},
  {label: 'One special character',      test: (pw) => /[!@#$%^&*]/.test(pw)},
];

function getStrength(password: string): number {
  if (!password) return 0;
  return RULES.filter((r) => r.test(password)).length;
}

const STRENGTH_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong'];
const STRENGTH_COLORS = [
  '',
  'bg-red-400',
  'bg-amber-400',
  'bg-yellow-400',
  'bg-green-500',
];
const STRENGTH_TEXT = [
  '',
  'text-red-500',
  'text-amber-600',
  'text-yellow-600',
  'text-green-600',
];

function PasswordStrength({password}: {password: string}) {
  const score = getStrength(password);
  if (!password) return null;

  return (
    <div
      className="mt-3 space-y-2.5"
      style={{animation: 'fadeIn 0.2s ease both'}}
    >
      {/* Bar */}
      <div className="flex items-center gap-2">
        <div className="flex gap-1 flex-1">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className={cn(
                'h-1 flex-1 rounded-full transition-all duration-300',
                n <= score ? STRENGTH_COLORS[score] : 'bg-pearl',
              )}
            />
          ))}
        </div>
        <span
          className={cn('font-sans font-medium transition-colors', STRENGTH_TEXT[score])}
          style={{fontSize: '0.725rem', minWidth: '3rem', textAlign: 'right'}}
        >
          {STRENGTH_LABELS[score]}
        </span>
      </div>

      {/* Rules checklist */}
      <div className="grid grid-cols-2 gap-y-1.5 gap-x-3">
        {RULES.map((rule) => {
          const passed = rule.test(password);
          return (
            <div key={rule.label} className="flex items-center gap-1.5">
              <div
                className={cn(
                  'w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200',
                  passed ? 'bg-green-500' : 'bg-pearl',
                )}
              >
                {passed && <Check size={8} className="text-white" strokeWidth={2.5} />}
              </div>
              <span
                className={cn(
                  'font-sans transition-colors',
                  passed ? 'text-ink-soft' : 'text-ink-muted',
                )}
                style={{fontSize: '0.725rem'}}
              >
                {rule.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Loader ────────────────────────────────────────────────────────────────────

export async function loader({context}: Route.LoaderArgs) {
  redirectIfAuthenticated(context);

  const csrfToken = createCsrfToken(context.session);
  const headers   = new Headers({
    'Set-Cookie': await context.session.commit(),
  });

  return data({csrfToken}, {headers});
}

// ── Action ────────────────────────────────────────────────────────────────────

export async function action({
  request,
  context,
}: Route.ActionArgs): Promise<Response | ActionData> {
  const formData = await request.formData();
  const csrfToken = formData.get('csrfToken');

  const payload = {
    firstName:       formData.get('firstName'),
    lastName:        formData.get('lastName'),
    email:           formData.get('email'),
    password:        formData.get('password'),
    confirmPassword: formData.get('confirmPassword'),
  };

  console.log("Payload", payload);
  
  // 1. Client-safe validation
  const validation = validateRegisterInput(payload);

  console.log("VALIDATION DONE");
  

  if (!validation.success) {
    return {fieldErrors: validation.errors} satisfies ActionData;
  }

  try {
    // 2. Register via auth service
    await registerCustomer(context, request, payload, csrfToken);

    // 3. Auto-login after registration — seamless experience
    await loginCustomer(context, request, {
      email:    payload.email,
      password: payload.password,
    }, csrfToken);

    // 4. Commit session + redirect to account
    const headers = await commitCustomerSession(context);
    return redirect('/account?welcome=true', {headers});
  } catch (error) {
    if (error instanceof RegistrationError) {
      // Handle common Shopify registration errors
      const msg = (error.metadata?.details as Record<string, string[]>
        )?.shopifyErrors?.[0] ?? error.message;

      // Email already taken is the most common case
      if (
        typeof msg === 'string' &&
        msg.toLowerCase().includes('already')
      ) {
        return {
          fieldErrors: {
            email:
              'An account with this email already exists. Try signing in.',
          },
        } satisfies ActionData;
      }

      return {formError: msg} satisfies ActionData;
    }

    if (error instanceof AuthValidationError) {
      return {formError: 'Please check your details and try again.'} satisfies ActionData;
    }

    if (error instanceof AuthenticationError) {
      return {formError: error.message} satisfies ActionData;
    }

    return {
      formError: 'Registration failed. Please try again in a moment.',
    } satisfies ActionData;
  }
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function AccountRegister({
  loaderData,
}: Route.ComponentProps) {
  const actionData   = useActionData<ActionData>();
  const navigation   = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  const [firstName,       setFirstName]       = useState('');
  const [lastName,        setLastName]        = useState('');
  const [email,           setEmail]           = useState('');
  const [password,        setPassword]        = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    if (actionData?.formError) {
      document
        .getElementById('register-error')
        ?.scrollIntoView({behavior: 'smooth', block: 'center'});
    }
  }, [actionData?.formError]);

  return (
    <AuthCard
      heading="Create your account."
      subheading="Join to track orders, save addresses, and enjoy a seamless experience every time."
      variant="register"
    >
      {/* Form error */}
      {actionData?.formError && (
        <div
          id="register-error"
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

      <Form method="post" noValidate className="space-y-4">
        <input type="hidden" name="csrfToken" value={loaderData?.csrfToken ?? ''} />

        {/* Name row */}
        <div className="grid grid-cols-2 gap-3">
          <AuthInput
            name="firstName"
            type="text"
            label="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            error={actionData?.fieldErrors?.firstName}
            autoComplete="given-name"
            required
          />
          <AuthInput
            name="lastName"
            type="text"
            label="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            error={actionData?.fieldErrors?.lastName}
            autoComplete="family-name"
            required
          />
        </div>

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

        {/* Password with strength meter */}
        <div>
          <AuthInput
            name="password"
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={actionData?.fieldErrors?.password}
            autoComplete="new-password"
            required
          />
          <PasswordStrength password={password} />
        </div>

        {/* Confirm password */}
        <AuthInput
          name="confirmPassword"
          type="password"
          label="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={actionData?.fieldErrors?.confirmPassword}
          autoComplete="new-password"
          required
        />

        {/* Marketing opt-in — quiet, not a dark pattern */}
        <label className="flex items-start gap-3 cursor-pointer group">
          <div className="relative mt-0.5 flex-shrink-0">
            <input
              type="checkbox"
              name="acceptsMarketing"
              value="true"
              className="sr-only peer"
            />
            <div
              className={cn(
                'w-4 h-4 rounded border-2 transition-all duration-200',
                'peer-checked:bg-navy-900 peer-checked:border-navy-900',
                'border-pearl group-hover:border-navy-900/40',
              )}
            />
            <Check
              size={10}
              className="absolute inset-0 m-auto text-ivory opacity-0 peer-checked:opacity-100 transition-opacity"
              strokeWidth={2.5}
            />
          </div>
          <span
            className="font-sans text-ink-soft group-hover:text-navy-900 transition-colors"
            style={{fontSize: '0.8125rem', lineHeight: 1.6}}
          >
            Send me updates about new collections and journal entries.
            Not often. Only when it matters.
          </span>
        </label>

        {/* Terms */}
        <p className="font-sans text-ink-muted" style={{fontSize: '0.775rem', lineHeight: 1.65}}>
          By creating an account you agree to our{' '}
          <Link
            to="/policies/privacy"
            className="text-gold-700 hover:text-gold-600 transition-colors underline underline-offset-2"
          >
            Privacy Policy
          </Link>{' '}
          and{' '}
          <Link
            to="/policies/terms"
            className="text-gold-700 hover:text-gold-600 transition-colors underline underline-offset-2"
          >
            Terms of Service
          </Link>
          .
        </p>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            'w-full py-4 rounded-xl font-sans font-semibold tracking-wider uppercase',
            'transition-all duration-300',
            isSubmitting
              ? 'bg-navy-900/70 text-ivory cursor-wait'
              : 'bg-navy-900 hover:bg-navy-800 text-ivory hover:-translate-y-0.5',
          )}
          style={{fontSize: '0.75rem', letterSpacing: '0.15em'}}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 rounded-full border-2 border-ivory/30 border-t-ivory animate-spin" />
              Creating Account
            </span>
          ) : (
            'Create Account'
          )}
        </button>
      </Form>

      {/* Sign in link */}
      <div className="flex items-center gap-4 my-7">
        <div className="h-px flex-1 bg-pearl" />
        <span className="font-sans text-ink-muted" style={{fontSize: '0.75rem'}}>or</span>
        <div className="h-px flex-1 bg-pearl" />
      </div>

      <p className="text-center font-sans text-ink-soft mb-12" style={{fontSize: '0.875rem'}}>
        Already have an account?{' '}
        <Link
          to="/account/login"
          className="text-gold-700 hover:text-gold-600 font-medium border-b border-gold-500/40 hover:border-gold-500 pb-px transition-all"
        >
          Sign in
        </Link>
      </p>

      <style>{`
        @keyframes errorEnter {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </AuthCard>
  );
}