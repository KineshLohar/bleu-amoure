/**
 * ADDRESS FORM FIELDS — Bleu Amoure
 *
 * Shared field set used by both:
 *   - AddressCard (inline edit)
 *   - AddAddressForm (new address)
 *
 * Styled inputs consistent with AuthInput aesthetic.
 * No AuthInput import — these are simpler (no floating label needed here).
 */

import {cn} from '~/lib/utils';
import type {Address} from './AddressCard';

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label:    string;
  error?:   string;
}

function Field({label, error, className, ...props}: FieldProps) {
  return (
    <div className="w-full">
      <label
        htmlFor={props.id ?? props.name}
        className="block font-sans text-navy-900 mb-2"
        style={{fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase'}}
      >
        {label}
        {props.required && (
          <span className="text-gold-600 ml-1">*</span>
        )}
      </label>
      <input
        id={props.name}
        className={cn(
          'w-full px-4 py-3.5 rounded-xl border bg-white font-sans text-navy-900',
          'placeholder:text-ink-muted/40 focus:outline-none transition-all duration-200',
          error
            ? 'border-red-400 focus:border-red-400'
            : 'border-pearl hover:border-navy-900/20 focus:border-gold-500 focus:shadow-[0_0_0_3px_rgba(201,168,76,0.07)]',
          className,
        )}
        style={{fontSize: '0.9375rem'}}
        {...props}
      />
      {error && (
        <p className="mt-1.5 font-sans text-red-500" style={{fontSize: '0.775rem'}}>
          {error}
        </p>
      )}
    </div>
  );
}

interface AddressFormFieldsProps {
  defaultValues?: Partial<Address>;
  errors?:        Partial<Record<keyof Address, string>>;
}

export function AddressFormFields({
  defaultValues = {},
  errors        = {},
}: AddressFormFieldsProps) {
  return (
    <div className="space-y-3">
      {/* Name row */}
      <div className="grid grid-cols-2 gap-3">
        <Field
          name="firstName"
          label="First Name"
          autoComplete="given-name"
          defaultValue={defaultValues.firstName ?? ''}
          error={errors.firstName}
          placeholder="Priya"
        />
        <Field
          name="lastName"
          label="Last Name"
          autoComplete="family-name"
          defaultValue={defaultValues.lastName ?? ''}
          error={errors.lastName}
          placeholder="Mehta"
        />
      </div>

      {/* Address 1 */}
      <Field
        name="address1"
        label="Address Line 1"
        autoComplete="address-line1"
        defaultValue={defaultValues.address1 ?? ''}
        error={errors.address1}
        placeholder="House / Flat no., Street"
        required
      />

      {/* Address 2 */}
      <Field
        name="address2"
        label="Address Line 2"
        autoComplete="address-line2"
        defaultValue={defaultValues.address2 ?? ''}
        error={errors.address2}
        placeholder="Landmark, Area (optional)"
      />

      {/* City / Province */}
      <div className="grid grid-cols-2 gap-3">
        <Field
          name="city"
          label="City"
          autoComplete="address-level2"
          defaultValue={defaultValues.city ?? ''}
          error={errors.city}
          placeholder="Mumbai"
          required
        />
        <Field
          name="province"
          label="State"
          autoComplete="address-level1"
          defaultValue={defaultValues.province ?? ''}
          error={errors.province}
          placeholder="Maharashtra"
        />
      </div>

      {/* Country / ZIP */}
      <div className="grid grid-cols-2 gap-3">
        <Field
          name="country"
          label="Country"
          autoComplete="country-name"
          defaultValue={defaultValues.country ?? 'India'}
          error={errors.country}
          placeholder="India"
          required
        />
        <Field
          name="zip"
          label="PIN / ZIP Code"
          autoComplete="postal-code"
          inputMode="numeric"
          defaultValue={defaultValues.zip ?? ''}
          error={errors.zip}
          placeholder="400001"
          required
        />
      </div>

      {/* Phone */}
      <Field
        name="phone"
        label="Phone Number"
        type="tel"
        autoComplete="tel"
        defaultValue={defaultValues.phone ?? ''}
        error={errors.phone}
        placeholder="+91 98765 43210"
      />
    </div>
  );
}