import {
  data,
  Form,
  useActionData,
  useNavigation,
  useOutletContext,
  redirect,
} from 'react-router';
import type {Route} from './+types/account.profile';

import {updateCustomerProfile} from '~/lib/customer/customer.service.server';
import {UnauthorizedError} from '~/lib/auth/auth.errors';
import {AlertCircle, CheckCircle} from 'lucide-react';
import {cn} from '~/lib/utils';
import {useEffect, useState} from 'react';
import {AuthInput} from '~/components/account/AuthInput';

type Customer = {
  id: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  phone?: string | null;
  acceptsMarketing?: boolean;
};

type AccountOutletContext = {
  customer: Customer;
};

type ActionResponse = {
  error: string | null;
  customer: Customer | null;
  success: boolean;
};

export const meta: Route.MetaFunction = () => {
  return [{title: 'Profile'}];
};

export async function action({request, context}: Route.ActionArgs) {
  if (request.method !== 'PUT') {
    return data(
      {
        error: 'Method not allowed',
        customer: null,
        success: false,
      },
      {
        status: 405,
      },
    );
  }

  const form = await request.formData();

  const payload = {
    firstName: form.get('firstName'),
    lastName: form.get('lastName'),
    phone: form.get('phone') || undefined,
    acceptsMarketing: form.get('acceptsMarketing') === 'true',
  };

  try {
    const updatedCustomer = (await updateCustomerProfile(
      context,
      payload,
    )) as Customer;

    return data<ActionResponse>(
      {
        error: null,
        customer: updatedCustomer,
        success: true,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      throw redirect('/account/login');
    }

    return data<ActionResponse>(
      {
        error: error instanceof Error ? error.message : 'Profile update failed',
        customer: null,
        success: false,
      },
      {
        status: 400,
      },
    );
  }
}

function SectionLabel({children}: {children: string}) {
  return (
    <p
      className="font-sans font-semibold text-navy-900 mb-5"
      style={{
        fontSize: '0.7rem',
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
      }}
    >
      {children}
    </p>
  );
}

export default function AccountProfile() {
  const {customer: contextCustomer} = useOutletContext<AccountOutletContext>();

  const actionData = useActionData<ActionResponse>();
  const navigation = useNavigation();
  const isSubmitting = navigation.state !== 'idle';

  // Merge live update if action returned updated customer
  const customer = actionData?.customer ?? contextCustomer;

  // Local controlled values so floating labels work
  const [firstName, setFirstName] = useState(customer?.firstName ?? '');
  const [lastName, setLastName] = useState(customer?.lastName ?? '');
  const [phone, setPhone] = useState(customer?.phone ?? '');
  const [acceptsMarketing, setAcceptsMarketing] = useState(
    customer?.acceptsMarketing ?? false,
  );

  // Sync if context customer changes (parent revalidates)
  useEffect(() => {
    if (actionData?.customer) {
      setFirstName(actionData.customer.firstName ?? '');
      setLastName(actionData.customer.lastName ?? '');
      setPhone(actionData.customer.phone ?? '');
      setAcceptsMarketing(actionData.customer.acceptsMarketing ?? false);
    }
  }, [actionData?.customer]);

  return (
    <div className="min-h-full">
      {/* ── Page header ──────────────────────────────────────────── */}
      {/* <div className="border-b border-pearl bg-white px-6 lg:px-10 py-6">
        <div className="flex items-center gap-4 max-w-2xl">
       
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center flex-shrink-0 shadow-md">
            <span className="font-serif text-navy-950 font-light" style={{fontSize: '1.25rem'}}>
              {initials}
            </span>
          </div>
          <div>
            <h1
              className="font-serif text-navy-900 font-light tracking-tight"
              style={{fontSize: 'clamp(1.375rem, 2.5vw, 1.75rem)', lineHeight: 1.1}}
            >
              {displayName || 'Your Profile'}
            </h1>
            <p className="font-sans text-ink-muted mt-1" style={{fontSize: '0.8rem'}}>
              {customer?.email}
            </p>
          </div>
        </div>
      </div> */}

      {/* ── Content ──────────────────────────────────────────────── */}
      <div className="px-6 lg:px-10 py-8 lg:py-10 max-w-3xl">
        {/* Success banner */}
        {actionData?.success && (
          <div
            role="status"
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-green-50 border border-green-100 mb-8"
            style={{animation: 'bannerEnter 0.3s ease both'}}
          >
            <CheckCircle
              size={17}
              className="text-green-500 flex-shrink-0"
              strokeWidth={1.5}
            />
            <p
              className="font-sans text-green-700"
              style={{fontSize: '0.875rem'}}
            >
              Profile updated successfully.
            </p>
          </div>
        )}

        {/* Error banner */}
        {actionData?.error && (
          <div
            role="alert"
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-red-50 border border-red-100 mb-8"
            style={{animation: 'bannerEnter 0.3s ease both'}}
          >
            <AlertCircle
              size={17}
              className="text-red-400 flex-shrink-0"
              strokeWidth={1.5}
            />
            <p
              className="font-sans text-red-600"
              style={{fontSize: '0.875rem'}}
            >
              {actionData.error}
            </p>
          </div>
        )}

        <Form method="PUT" noValidate className="space-y-6">
          {/* ── Personal information ─────────────────────────────── */}
          <div>
            <SectionLabel>Personal Information</SectionLabel>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <AuthInput
                  name="firstName"
                  type="text"
                  label="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  autoComplete="given-name"
                  minLength={2}
                />
                <AuthInput
                  name="lastName"
                  type="text"
                  label="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  autoComplete="family-name"
                  minLength={2}
                />
              </div>
              <AuthInput
                name="phone"
                type="tel"
                label="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                autoComplete="tel"
                hint="Optional. Used for order updates only."
              />
            </div>
          </div>

          {/* ── Email — read only ─────────────────────────────────── */}
          <div>
            <SectionLabel>Email Address</SectionLabel>
            <div className="relative">
              <div
                className="w-full rounded-xl border border-pearl bg-ivory-dark px-4 pb-3 pt-6"
                aria-label="Email address (cannot be changed here)"
              >
                <span
                  className="absolute top-2 left-4 font-sans text-gold-600"
                  style={{
                    fontSize: '0.625rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                  }}
                >
                  Email Address
                </span>
                <span
                  className="font-sans text-ink-soft"
                  style={{fontSize: '0.9375rem'}}
                >
                  {customer?.email}
                </span>
              </div>
              <p
                className="mt-2 font-sans text-ink-muted"
                style={{fontSize: '0.775rem'}}
              >
                To change your email address, please contact us directly.
              </p>
            </div>
          </div>
          <div>
            <SectionLabel>Communication Preferences</SectionLabel>

            <div className="rounded-2xl border border-pearl p-5">
              <label className="flex items-start gap-4 cursor-pointer">
                <input
                  type="checkbox"
                  name="acceptsMarketing"
                  value="true"
                  checked={acceptsMarketing}
                  onChange={(event) => setAcceptsMarketing(event.target.checked)}
                  className="mt-1 h-4 w-4"
                />

                <div>
                  <p className="font-medium">Receive marketing emails</p>

                  <p className="text-sm text-muted-foreground">
                    New collections, gifting inspiration, journal stories and
                    exclusive launches.
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* ── Divider ──────────────────────────────────────────── */}
          <div className="h-px bg-gradient-to-r from-transparent via-pearl to-transparent" />

          {/* ── Submit ───────────────────────────────────────────── */}
          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                'px-8 py-3.5 rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-300',
                isSubmitting
                  ? 'bg-navy-900/60 text-ivory cursor-wait'
                  : 'bg-navy-900 hover:bg-navy-800 text-ivory hover:-translate-y-0.5',
              )}
              style={{fontSize: '0.75rem', letterSpacing: '0.15em'}}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-ivory/30 border-t-ivory animate-spin" />
                  Saving
                </span>
              ) : (
                'Save Changes'
              )}
            </button>

            {actionData?.success && !isSubmitting && (
              <span
                className="flex items-center gap-1.5 font-sans text-green-600"
                style={{
                  fontSize: '0.8rem',
                  animation: 'bannerEnter 0.3s ease both',
                }}
              >
                <CheckCircle size={14} strokeWidth={2} />
                Saved
              </span>
            )}
          </div>
        </Form>
      </div>

      <style>{`
        @keyframes bannerEnter {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

// import type {CustomerFragment} from 'customer-accountapi.generated';
// import type {CustomerUpdateInput} from '@shopify/hydrogen/customer-account-api-types';
// import {CUSTOMER_UPDATE_MUTATION} from '~/graphql/customer-account/CustomerUpdateMutation';
// import {
//   data,
//   Form,
//   useActionData,
//   useNavigation,
//   useOutletContext,
// } from 'react-router';
// import type {Route} from './+types/account.profile';

// export type ActionResponse = {
//   error: string | null;
//   customer: CustomerFragment | null;
// };

// export const meta: Route.MetaFunction = () => {
//   return [{title: 'Profile'}];
// };

// export async function loader({context}: Route.LoaderArgs) {
//   await context.customerAccount.handleAuthStatus();

//   return {};
// }

// export async function action({request, context}: Route.ActionArgs) {
//   const {customerAccount} = context;

//   if (request.method !== 'PUT') {
//     return data({error: 'Method not allowed'}, {status: 405});
//   }

//   const form = await request.formData();

//   try {
//     const customer: CustomerUpdateInput = {};
//     const validInputKeys = ['firstName', 'lastName'] as const;
//     for (const [key, value] of form.entries()) {
//       if (!validInputKeys.includes(key as any)) {
//         continue;
//       }
//       if (typeof value === 'string' && value.length) {
//         customer[key as (typeof validInputKeys)[number]] = value;
//       }
//     }

//     // update customer and possibly password
//     const {data, errors} = await customerAccount.mutate(
//       CUSTOMER_UPDATE_MUTATION,
//       {
//         variables: {
//           customer,
//           language: customerAccount.i18n.language,
//         },
//       },
//     );

//     if (errors?.length) {
//       throw new Error(errors[0].message);
//     }

//     if (!data?.customerUpdate?.customer) {
//       throw new Error('Customer profile update failed.');
//     }

//     return {
//       error: null,
//       customer: data?.customerUpdate?.customer,
//     };
//   } catch (error: any) {
//     return data(
//       {error: error.message, customer: null},
//       {
//         status: 400,
//       },
//     );
//   }
// }

// export default function AccountProfile() {
//   const account = useOutletContext<{customer: CustomerFragment}>();
//   const {state} = useNavigation();
//   const action = useActionData<ActionResponse>();
//   const customer = action?.customer ?? account?.customer;

//   return (
//     <div className="account-profile">
//       <h2>My profile</h2>
//       <br />
//       <Form method="PUT">
//         <legend>Personal information</legend>
//         <fieldset>
//           <label htmlFor="firstName">First name</label>
//           <input
//             id="firstName"
//             name="firstName"
//             type="text"
//             autoComplete="given-name"
//             placeholder="First name"
//             aria-label="First name"
//             defaultValue={customer.firstName ?? ''}
//             minLength={2}
//           />
//           <label htmlFor="lastName">Last name</label>
//           <input
//             id="lastName"
//             name="lastName"
//             type="text"
//             autoComplete="family-name"
//             placeholder="Last name"
//             aria-label="Last name"
//             defaultValue={customer.lastName ?? ''}
//             minLength={2}
//           />
//         </fieldset>
//         {action?.error ? (
//           <p>
//             <mark>
//               <small>{action.error}</small>
//             </mark>
//           </p>
//         ) : (
//           <br />
//         )}
//         <button type="submit" disabled={state !== 'idle'}>
//           {state !== 'idle' ? 'Updating' : 'Update'}
//         </button>
//       </Form>
//     </div>
//   );
// }
