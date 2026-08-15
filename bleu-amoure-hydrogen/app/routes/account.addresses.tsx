import {
  data,
  Form,
  useActionData,
  useLoaderData,
  useNavigation,
} from 'react-router';
import type { Route } from './+types/account.addresses';
import { cn } from '~/lib/utils';
import { AlertCircle, CheckCircle, MapPin, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AddressCard } from '~/components/account/AddressCard';
import { AddressFormFields } from '~/components/account/AddressFormFields';

type Address = {
  id: string;
  firstName?: string | null;
  lastName?: string | null;
  address1?: string | null;
  address2?: string | null;
  city?: string | null;
  province?: string | null;
  country?: string | null;
  zip?: string | null;
  phone?: string | null;
};

type ActionResponse = {
  success: boolean;
  error: string | null;
  action?: 'create' | 'update' | 'delete' | 'default';
};

export const meta: Route.MetaFunction = () => {
  return [{ title: 'Addresses - Bleu Amoure' }];
};


export async function loader({
  context,
}: Route.LoaderArgs) {
  const { getCustomerAddresses } = await import(
    '~/lib/customer/customer.service.server'
  );

  const customer =
    await getCustomerAddresses(context);

  return data(
    customer,
    {
      headers: {
        'Cache-Control':
          'no-cache, no-store, must-revalidate',
      },
    },
  );
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function action({
  request,
  context,
}: Route.ActionArgs) {
  const {
    createCustomerAddress,
    updateCustomerAddress,
    deleteCustomerAddress,
    setDefaultCustomerAddress,
  } = await import(
    '~/lib/customer/customer.service.server'
  );

  try {
    const formData = await request.formData();

    const intent = String(
      formData.get('intent') ?? '',
    );

    switch (intent) {
      case 'create': {
        await createCustomerAddress(
          context,
          {
            firstName: formData.get('firstName'),
            lastName:
              formData.get('lastName'),
            address1:
              formData.get('address1'),
            address2:
              formData.get('address2'),
            city: formData.get('city'),
            province:
              formData.get('province'),
            country:
              formData.get('country'),
            zip: formData.get('zip'),
            phone:
              formData.get('phone'),
          },
        );

        await delay(800);

        return data<ActionResponse>({
          success: true,
          error: null,
          action: 'create',
        });
      }

      case 'update': {
        await updateCustomerAddress(
          context,
          {
            id: String(
              formData.get('id'),
            ),
            firstName:
              formData.get('firstName'),
            lastName:
              formData.get('lastName'),
            address1:
              formData.get('address1'),
            address2:
              formData.get('address2'),
            city: formData.get('city'),
            province:
              formData.get('province'),
            country:
              formData.get('country'),
            zip: formData.get('zip'),
            phone:
              formData.get('phone'),
          },
        );

        await delay(800);

        return data<ActionResponse>({
          success: true,
          error: null,
          action: 'update',
        });
      }

      case 'delete': {
        await deleteCustomerAddress(
          context,
          String(formData.get('id')),
        );

        await delay(800);

        return data<ActionResponse>({
          success: true,
          error: null,
          action: 'delete',
        });
      }

      case 'default': {
        await setDefaultCustomerAddress(
          context,
          String(formData.get('id')),
        );

        await delay(800);

        return data<ActionResponse>({
          success: true,
          error: null,
          action: 'default',
        });
      }

      default:
        return data<ActionResponse>(
          {
            success: false,
            error: 'Invalid action',
          },
          {
            status: 400,
          },
        );
    }
  } catch (error) {
    return data<ActionResponse>(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Address operation failed',
      },
      {
        status: 400,
      },
    );
  }
}

function AddAddressPanel({
  open,
  onClose,
  isSubmitting,
}: {
  open:         boolean;
  onClose:      () => void;
  isSubmitting: boolean;
}) {
  return (
    <div
      className={cn(
        'overflow-hidden transition-all',
        open ? 'max-h-[900px] opacity-100' : 'max-h-0 opacity-0',
      )}
      style={{
        transitionDuration:       '450ms',
        transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
      }}
    >
      <div className="bg-white rounded-2xl border border-gold-500/35 shadow-[0_0_0_3px_rgba(201,168,76,0.06)] mb-6 overflow-hidden">
        {/* Panel header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-pearl bg-ivory-dark">
          <p
            className="font-sans font-semibold text-navy-900"
            style={{fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase'}}
          >
            New Address
          </p>
          <button
            onClick={onClose}
            aria-label="Close add address form"
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-navy-900/8 text-ink-muted hover:text-navy-900 transition-colors"
          >
            <X size={14} />
          </button>
        </div>
 
        {/* Form */}
        <Form method="post" className="p-6 space-y-4">
          <input type="hidden" name="intent" value="create" />
 
          <AddressFormFields />
 
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                'flex-1 py-3.5 rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-300',
                isSubmitting
                  ? 'bg-navy-900/60 text-ivory cursor-wait'
                  : 'bg-navy-900 hover:bg-navy-800 text-ivory hover:-translate-y-0.5',
              )}
              style={{fontSize: '0.75rem', letterSpacing: '0.14em'}}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-ivory/30 border-t-ivory animate-spin" />
                  Saving
                </span>
              ) : (
                'Save Address'
              )}
            </button>
 
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3.5 rounded-xl border border-pearl hover:border-navy-900/25 font-sans text-ink-soft hover:text-navy-900 transition-all"
              style={{fontSize: '0.8rem'}}
            >
              Cancel
            </button>
          </div>
        </Form>
      </div>
    </div>
  );
}
 
// ── Empty state ───────────────────────────────────────────────────────────────
 
function EmptyAddresses({onAdd}: {onAdd: () => void}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div
        className="w-16 h-16 rounded-full bg-ivory-dark border border-pearl flex items-center justify-center mb-6"
        aria-hidden
      >
        <MapPin size={22} className="text-ink-muted/50" strokeWidth={1.5} />
      </div>
 
      <h3
        className="font-serif text-navy-900 font-light mb-2"
        style={{fontSize: '1.5rem'}}
      >
        No addresses saved.
      </h3>
 
      <p
        className="font-sans text-ink-muted font-light mb-8 max-w-xs"
        style={{fontSize: '0.9375rem', lineHeight: 1.75}}
      >
        Add a delivery address to make checkout faster.
      </p>
 
      <button
        onClick={onAdd}
        className="inline-flex items-center gap-2 px-6 py-3 bg-navy-900 hover:bg-navy-800 text-ivory rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5"
        style={{fontSize: '0.75rem', letterSpacing: '0.14em'}}
      >
        <Plus size={15} />
        Add First Address
      </button>
    </div>
  );
}

export default function AccountAddresses() {
  const customer       = useLoaderData<typeof loader>();
  const actionData     = useActionData<typeof action>();
  const navigation     = useNavigation();
  const isSubmitting   = navigation.state !== 'idle';
  const [showAddForm, setShowAddForm] = useState(false);
 
  const addresses    = customer?.addresses?.nodes ?? [];
  const defaultId    = customer?.defaultAddress?.id;
 
  // Close add form automatically on successful create
  useEffect(() => {
    if (actionData?.success) {
      // 1. Force the browser to hard-reload the current page
      setTimeout(() => window.location.reload(), 500);
      
      // 2. Fallback UI cleanup
      if (actionData.action === 'create') {
        setShowAddForm(false);
      }
    }
  }, [actionData]);
 
  // Auto-dismiss success banner after 4s
  const [showBanner, setShowBanner] = useState(false);
  useEffect(() => {
    if (actionData?.success) {
      setShowBanner(true);
      const t = setTimeout(() => setShowBanner(false), 4000);
      return () => clearTimeout(t);
    }
  }, [actionData]);
 
  const successMessage: Record<string, string> = {
    create:  'Address added successfully.',
    update:  'Address updated.',
    delete:  'Address removed.',
    default: 'Default address updated.',
  };
 
  return (
    <div className="min-h-full">
 
      {/* ── Page header ──────────────────────────────────────────── */}
      {/* <div className="border-b border-pearl bg-white px-6 lg:px-10 py-5 flex items-center justify-between gap-4">
        <div>
          <h1
            className="font-serif text-navy-900 font-light tracking-tight"
            style={{fontSize: 'clamp(1.375rem, 2.5vw, 1.75rem)', lineHeight: 1.1}}
          >
            Addresses
          </h1>
          {addresses.length > 0 && (
            <p className="font-sans text-ink-muted mt-0.5" style={{fontSize: '0.8rem'}}>
              {addresses.length}{' '}
              {addresses.length === 1 ? 'address' : 'addresses'} saved
            </p>
          )}
        </div>
      </div> */}
      <div className='flex items-center justify-end mt-4'>
      {addresses.length > 0 && (
          <button
            onClick={() => setShowAddForm((v) => !v)}
            className={cn(
              'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-sans font-semibold tracking-wider uppercase transition-all duration-300',
              showAddForm
                ? 'bg-ivory-dark border border-pearl text-ink-soft hover:border-navy-900/30 hover:text-navy-900'
                : 'bg-navy-900 hover:bg-navy-800 text-ivory hover:-translate-y-0.5',
            )}
            style={{fontSize: '0.7rem', letterSpacing: '0.12em'}}
          >
            {showAddForm ? (
              <>
                <X size={13} />
                Cancel
              </>
            ) : (
              <>
                <Plus size={13} />
                Add Address
              </>
            )}
          </button>
        )}
      </div>
 
      {/* ── Content ──────────────────────────────────────────────── */}
      <div className="px-6 lg:px-10 py-8 lg:py-10">
 
        {/* Success banner */}
        {showBanner && actionData?.success && actionData.action && (
          <div
            role="status"
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-green-50 border border-green-100 mb-6"
            style={{animation: 'bannerEnter 0.3s ease both'}}
          >
            <CheckCircle size={16} className="text-green-500 flex-shrink-0" strokeWidth={1.5} />
            <p className="font-sans text-green-700 flex-1" style={{fontSize: '0.875rem'}}>
              {successMessage[actionData.action] ?? 'Done.'}
            </p>
            <button
              onClick={() => setShowBanner(false)}
              className="text-green-500/50 hover:text-green-600 transition-colors"
            >
              <X size={13} />
            </button>
          </div>
        )}
 
        {/* Error banner */}
        {actionData?.error && (
          <div
            role="alert"
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-red-50 border border-red-100 mb-6"
            style={{animation: 'bannerEnter 0.3s ease both'}}
          >
            <AlertCircle size={16} className="text-red-400 flex-shrink-0" strokeWidth={1.5} />
            <p className="font-sans text-red-600 flex-1" style={{fontSize: '0.875rem'}}>
              {actionData.error}
            </p>
          </div>
        )}
 
        {/* Add form panel */}
        <AddAddressPanel
          open={showAddForm}
          onClose={() => setShowAddForm(false)}
          isSubmitting={isSubmitting}
        />
 
        {/* Empty state */}
        {addresses.length === 0 && (
          <EmptyAddresses onAdd={() => setShowAddForm(true)} />
        )}
 
        {/* Address cards grid */}
        {addresses.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {/* Default address first */}
            {[
              ...addresses.filter((a: Address) => a.id === defaultId),
              ...addresses.filter((a: Address) => a.id !== defaultId),
            ].map((address: Address, i: number) => (
              <AddressCard
                key={address.id}
                address={address}
                isDefault={address.id === defaultId}
                index={i}
              />
            ))}
          </div>
        )}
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



// import type {CustomerAddressInput} from '@shopify/hydrogen/customer-account-api-types';
// import type {
//   AddressFragment,
//   CustomerFragment,
// } from 'customer-accountapi.generated';
// import {
//   data,
//   Form,
//   useActionData,
//   useNavigation,
//   useOutletContext,
//   type Fetcher,
// } from 'react-router';
// import type {Route} from './+types/account.addresses';
// import {
//   UPDATE_ADDRESS_MUTATION,
//   DELETE_ADDRESS_MUTATION,
//   CREATE_ADDRESS_MUTATION,
// } from '~/graphql/customer-account/CustomerAddressMutations';

// export type ActionResponse = {
//   addressId?: string | null;
//   createdAddress?: AddressFragment;
//   defaultAddress?: string | null;
//   deletedAddress?: string | null;
//   error: Record<AddressFragment['id'], string> | null;
//   updatedAddress?: AddressFragment;
// };

// export const meta: Route.MetaFunction = () => {
//   return [{title: 'Addresses'}];
// };

// export async function loader({context}: Route.LoaderArgs) {
//   await context.customerAccount.handleAuthStatus();

//   return {};
// }

// export async function action({request, context}: Route.ActionArgs) {
//   const {customerAccount} = context;

//   try {
//     const form = await request.formData();

//     const addressId = form.has('addressId')
//       ? String(form.get('addressId'))
//       : null;
//     if (!addressId) {
//       throw new Error('You must provide an address id.');
//     }

//     // this will ensure redirecting to login never happen for mutatation
//     const isLoggedIn = await customerAccount.isLoggedIn();
//     if (!isLoggedIn) {
//       return data(
//         {error: {[addressId]: 'Unauthorized'}},
//         {
//           status: 401,
//         },
//       );
//     }

//     const defaultAddress = form.has('defaultAddress')
//       ? String(form.get('defaultAddress')) === 'on'
//       : false;
//     const address: CustomerAddressInput = {};
//     const keys: (keyof CustomerAddressInput)[] = [
//       'address1',
//       'address2',
//       'city',
//       'company',
//       'territoryCode',
//       'firstName',
//       'lastName',
//       'phoneNumber',
//       'zoneCode',
//       'zip',
//     ];

//     for (const key of keys) {
//       const value = form.get(key);
//       if (typeof value === 'string') {
//         address[key] = value;
//       }
//     }

//     switch (request.method) {
//       case 'POST': {
//         // handle new address creation
//         try {
//           const {data, errors} = await customerAccount.mutate(
//             CREATE_ADDRESS_MUTATION,
//             {
//               variables: {
//                 address,
//                 defaultAddress,
//                 language: customerAccount.i18n.language,
//               },
//             },
//           );

//           if (errors?.length) {
//             throw new Error(errors[0].message);
//           }

//           if (data?.customerAddressCreate?.userErrors?.length) {
//             throw new Error(data?.customerAddressCreate?.userErrors[0].message);
//           }

//           if (!data?.customerAddressCreate?.customerAddress) {
//             throw new Error('Customer address create failed.');
//           }

//           return {
//             error: null,
//             createdAddress: data?.customerAddressCreate?.customerAddress,
//             defaultAddress,
//           };
//         } catch (error: unknown) {
//           if (error instanceof Error) {
//             return data(
//               {error: {[addressId]: error.message}},
//               {
//                 status: 400,
//               },
//             );
//           }
//           return data(
//             {error: {[addressId]: error}},
//             {
//               status: 400,
//             },
//           );
//         }
//       }

//       case 'PUT': {
//         // handle address updates
//         try {
//           const {data, errors} = await customerAccount.mutate(
//             UPDATE_ADDRESS_MUTATION,
//             {
//               variables: {
//                 address,
//                 addressId: decodeURIComponent(addressId),
//                 defaultAddress,
//                 language: customerAccount.i18n.language,
//               },
//             },
//           );

//           if (errors?.length) {
//             throw new Error(errors[0].message);
//           }

//           if (data?.customerAddressUpdate?.userErrors?.length) {
//             throw new Error(data?.customerAddressUpdate?.userErrors[0].message);
//           }

//           if (!data?.customerAddressUpdate?.customerAddress) {
//             throw new Error('Customer address update failed.');
//           }

//           return {
//             error: null,
//             updatedAddress: address,
//             defaultAddress,
//           };
//         } catch (error: unknown) {
//           if (error instanceof Error) {
//             return data(
//               {error: {[addressId]: error.message}},
//               {
//                 status: 400,
//               },
//             );
//           }
//           return data(
//             {error: {[addressId]: error}},
//             {
//               status: 400,
//             },
//           );
//         }
//       }

//       case 'DELETE': {
//         // handles address deletion
//         try {
//           const {data, errors} = await customerAccount.mutate(
//             DELETE_ADDRESS_MUTATION,
//             {
//               variables: {
//                 addressId: decodeURIComponent(addressId),
//                 language: customerAccount.i18n.language,
//               },
//             },
//           );

//           if (errors?.length) {
//             throw new Error(errors[0].message);
//           }

//           if (data?.customerAddressDelete?.userErrors?.length) {
//             throw new Error(data?.customerAddressDelete?.userErrors[0].message);
//           }

//           if (!data?.customerAddressDelete?.deletedAddressId) {
//             throw new Error('Customer address delete failed.');
//           }

//           return {error: null, deletedAddress: addressId};
//         } catch (error: unknown) {
//           if (error instanceof Error) {
//             return data(
//               {error: {[addressId]: error.message}},
//               {
//                 status: 400,
//               },
//             );
//           }
//           return data(
//             {error: {[addressId]: error}},
//             {
//               status: 400,
//             },
//           );
//         }
//       }

//       default: {
//         return data(
//           {error: {[addressId]: 'Method not allowed'}},
//           {
//             status: 405,
//           },
//         );
//       }
//     }
//   } catch (error: unknown) {
//     if (error instanceof Error) {
//       return data(
//         {error: error.message},
//         {
//           status: 400,
//         },
//       );
//     }
//     return data(
//       {error},
//       {
//         status: 400,
//       },
//     );
//   }
// }

// export default function Addresses() {
//   const {customer} = useOutletContext<{customer: CustomerFragment}>();
//   const {defaultAddress, addresses} = customer;

//   return (
//     <div className="account-addresses">
//       <h2>Addresses</h2>
//       <br />
//       <div>
//         <div>
//           <legend>Create address</legend>
//           <NewAddressForm key={addresses.nodes.length} />
//         </div>
//         <br />
//         <hr />
//         <br />
//         {!addresses.nodes.length ? (
//           <p>You have no addresses saved.</p>
//         ) : (
//           <ExistingAddresses
//             addresses={addresses}
//             defaultAddress={defaultAddress}
//           />
//         )}
//       </div>
//     </div>
//   );
// }

// function NewAddressForm() {
//   const newAddress = {
//     address1: '',
//     address2: '',
//     city: '',
//     company: '',
//     territoryCode: '',
//     firstName: '',
//     id: 'new',
//     lastName: '',
//     phoneNumber: '',
//     zoneCode: '',
//     zip: '',
//   } as CustomerAddressInput;

//   return (
//     <AddressForm
//       addressId={'NEW_ADDRESS_ID'}
//       address={newAddress}
//       defaultAddress={null}
//     >
//       {({stateForMethod}) => (
//         <div>
//           <button
//             disabled={stateForMethod('POST') !== 'idle'}
//             formMethod="POST"
//             type="submit"
//           >
//             {stateForMethod('POST') !== 'idle' ? 'Creating' : 'Create'}
//           </button>
//         </div>
//       )}
//     </AddressForm>
//   );
// }

// function ExistingAddresses({
//   addresses,
//   defaultAddress,
// }: Pick<CustomerFragment, 'addresses' | 'defaultAddress'>) {
//   return (
//     <div>
//       <legend>Existing addresses</legend>
//       {addresses.nodes.map((address) => (
//         <AddressForm
//           key={address.id}
//           addressId={address.id}
//           address={address}
//           defaultAddress={defaultAddress}
//         >
//           {({stateForMethod}) => (
//             <div>
//               <button
//                 disabled={stateForMethod('PUT') !== 'idle'}
//                 formMethod="PUT"
//                 type="submit"
//               >
//                 {stateForMethod('PUT') !== 'idle' ? 'Saving' : 'Save'}
//               </button>
//               <button
//                 disabled={stateForMethod('DELETE') !== 'idle'}
//                 formMethod="DELETE"
//                 type="submit"
//               >
//                 {stateForMethod('DELETE') !== 'idle' ? 'Deleting' : 'Delete'}
//               </button>
//             </div>
//           )}
//         </AddressForm>
//       ))}
//     </div>
//   );
// }

// export function AddressForm({
//   addressId,
//   address,
//   defaultAddress,
//   children,
// }: {
//   addressId: AddressFragment['id'];
//   address: CustomerAddressInput;
//   defaultAddress: CustomerFragment['defaultAddress'];
//   children: (props: {
//     stateForMethod: (method: 'PUT' | 'POST' | 'DELETE') => Fetcher['state'];
//   }) => React.ReactNode;
// }) {
//   const {state, formMethod} = useNavigation();
//   const action = useActionData<ActionResponse>();
//   const error = action?.error?.[addressId];
//   const isDefaultAddress = defaultAddress?.id === addressId;
//   return (
//     <Form id={addressId}>
//       <fieldset>
//         <input type="hidden" name="addressId" defaultValue={addressId} />
//         <label htmlFor="firstName">First name*</label>
//         <input
//           aria-label="First name"
//           autoComplete="given-name"
//           defaultValue={address?.firstName ?? ''}
//           id="firstName"
//           name="firstName"
//           placeholder="First name"
//           required
//           type="text"
//         />
//         <label htmlFor="lastName">Last name*</label>
//         <input
//           aria-label="Last name"
//           autoComplete="family-name"
//           defaultValue={address?.lastName ?? ''}
//           id="lastName"
//           name="lastName"
//           placeholder="Last name"
//           required
//           type="text"
//         />
//         <label htmlFor="company">Company</label>
//         <input
//           aria-label="Company"
//           autoComplete="organization"
//           defaultValue={address?.company ?? ''}
//           id="company"
//           name="company"
//           placeholder="Company"
//           type="text"
//         />
//         <label htmlFor="address1">Address line*</label>
//         <input
//           aria-label="Address line 1"
//           autoComplete="address-line1"
//           defaultValue={address?.address1 ?? ''}
//           id="address1"
//           name="address1"
//           placeholder="Address line 1*"
//           required
//           type="text"
//         />
//         <label htmlFor="address2">Address line 2</label>
//         <input
//           aria-label="Address line 2"
//           autoComplete="address-line2"
//           defaultValue={address?.address2 ?? ''}
//           id="address2"
//           name="address2"
//           placeholder="Address line 2"
//           type="text"
//         />
//         <label htmlFor="city">City*</label>
//         <input
//           aria-label="City"
//           autoComplete="address-level2"
//           defaultValue={address?.city ?? ''}
//           id="city"
//           name="city"
//           placeholder="City"
//           required
//           type="text"
//         />
//         <label htmlFor="zoneCode">State / Province*</label>
//         <input
//           aria-label="State/Province"
//           autoComplete="address-level1"
//           defaultValue={address?.zoneCode ?? ''}
//           id="zoneCode"
//           name="zoneCode"
//           placeholder="State / Province"
//           required
//           type="text"
//         />
//         <label htmlFor="zip">Zip / Postal Code*</label>
//         <input
//           aria-label="Zip"
//           autoComplete="postal-code"
//           defaultValue={address?.zip ?? ''}
//           id="zip"
//           name="zip"
//           placeholder="Zip / Postal Code"
//           required
//           type="text"
//         />
//         <label htmlFor="territoryCode">Country Code*</label>
//         <input
//           aria-label="Country code"
//           autoComplete="country"
//           defaultValue={address?.territoryCode ?? ''}
//           id="territoryCode"
//           name="territoryCode"
//           placeholder="Country"
//           required
//           type="text"
//           maxLength={2}
//         />
//         <label htmlFor="phoneNumber">Phone</label>
//         <input
//           aria-label="Phone Number"
//           autoComplete="tel"
//           defaultValue={address?.phoneNumber ?? ''}
//           id="phoneNumber"
//           name="phoneNumber"
//           placeholder="+16135551111"
//           pattern="^\+?[1-9]\d{3,14}$"
//           type="tel"
//         />
//         <div>
//           <input
//             defaultChecked={isDefaultAddress}
//             id="defaultAddress"
//             name="defaultAddress"
//             type="checkbox"
//           />
//           <label htmlFor="defaultAddress">Set as default address</label>
//         </div>
//         {error ? (
//           <p>
//             <mark>
//               <small>{error}</small>
//             </mark>
//           </p>
//         ) : (
//           <br />
//         )}
//         {children({
//           stateForMethod: (method) => (formMethod === method ? state : 'idle'),
//         })}
//       </fieldset>
//     </Form>
//   );
// }
