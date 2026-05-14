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
import {
  UnauthorizedError,
} from '~/lib/auth/auth.errors';

type Customer = {
  id: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  phone?: string | null;
};

type AccountOutletContext = {
  customer: Customer;
};

type ActionResponse = {
  error: string | null;
  customer: Customer | null;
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
  };

  try {
    const updatedCustomer =
      (await updateCustomerProfile(
        context,
        payload,
      )) as Customer;

    return data<ActionResponse>(
      {
        error: null,
        customer: updatedCustomer,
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
        error:
          error instanceof Error
            ? error.message
            : 'Profile update failed',
        customer: null,
      },
      {
        status: 400,
      },
    );
  }
}

export default function AccountProfile() {
  const account =
    useOutletContext<AccountOutletContext>();

  const actionData =
    useActionData<typeof action>();

  const navigation = useNavigation();

  const customer =
    actionData?.customer ??
    account.customer;

  const isSubmitting =
    navigation.state !== 'idle';

  return (
    <div className="account-profile">
      <h2>My Profile</h2>

      <Form method="PUT">
        <fieldset disabled={isSubmitting}>
          <legend>Personal Information</legend>

          <label htmlFor="firstName">
            First name
          </label>

          <input
            id="firstName"
            name="firstName"
            type="text"
            autoComplete="given-name"
            placeholder="First name"
            aria-label="First name"
            defaultValue={
              customer.firstName ?? ''
            }
            minLength={2}
          />

          <label htmlFor="lastName">
            Last name
          </label>

          <input
            id="lastName"
            name="lastName"
            type="text"
            autoComplete="family-name"
            placeholder="Last name"
            aria-label="Last name"
            defaultValue={
              customer.lastName ?? ''
            }
            minLength={2}
          />
        </fieldset>

        {actionData?.error ? (
          <p>
            <mark>
              <small>
                {actionData.error}
              </small>
            </mark>
          </p>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? 'Updating...'
            : 'Update Profile'}
        </button>
      </Form>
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
