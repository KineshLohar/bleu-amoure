"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle, X } from "lucide-react";

import { cn } from "@/lib/utils";

import type { AddressInput, CustomerAddress } from "../address.types";

type AddressFormProps = {
  address?: CustomerAddress | null;
  defaultAddressId?: string | null;
  onClose: () => void;
  onSaved: () => void;
};

type FormState = {
  firstName: string;
  lastName: string;
  address1: string;
  address2: string;
  city: string;
  zoneCode: string;
  territoryCode: string;
  zip: string;
  phoneNumber: string;
  defaultAddress: boolean;
};

function getInitialState(
  address: CustomerAddress | null | undefined,
  defaultAddressId: string | null | undefined,
): FormState {
  return {
    firstName: address?.firstName ?? "",
    lastName: address?.lastName ?? "",
    address1: address?.address1 ?? "",
    address2: address?.address2 ?? "",
    city: address?.city ?? "",
    zoneCode: address?.zoneCode ?? "",
    territoryCode: address?.territoryCode ?? "IN",
    zip: address?.zip ?? "",
    phoneNumber: address?.phoneNumber ?? "",
    defaultAddress: address?.id === defaultAddressId,
  };
}

export function AddressForm({
  address,
  defaultAddressId,
  onClose,
  onSaved,
}: AddressFormProps) {
  const isEditing = Boolean(address);

  const firstNameRef = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  const addressRef = useRef<HTMLInputElement>(null);
  const cityRef = useRef<HTMLInputElement>(null);
  const stateRef = useRef<HTMLInputElement>(null);
  const countryRef = useRef<HTMLSelectElement>(null);
  const zipRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<FormState>(
    getInitialState(address, defaultAddressId),
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setForm(getInitialState(address, defaultAddressId));
  }, [address, defaultAddressId]);

  function focusField(
    ref:
      | React.RefObject<HTMLInputElement | null>
      | React.RefObject<HTMLSelectElement | null>,
  ) {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    ref.current?.focus();
  }

  function updateField(field: keyof FormState, value: string | boolean) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setError(null);
    setSuccess(false);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setError(null);
    setSuccess(false);

    if (form.firstName.trim().length < 2) {
      setError("First name must be at least 2 characters.");
      focusField(firstNameRef);
      return;
    }

    if (form.lastName.trim().length < 2) {
      setError("Last name must be at least 2 characters.");
      focusField(lastNameRef);
      return;
    }

    if (!form.address1.trim()) {
      setError("Address is required.");
      focusField(addressRef);
      return;
    }

    if (!form.city.trim()) {
      setError("City is required.");
      focusField(cityRef);
      return;
    }

    if (!form.territoryCode.trim()) {
      setError("Country is required.");
      focusField(countryRef);
      return;
    }

    if (!form.zoneCode) {
      setError("State is required.");
      focusField(stateRef);
      return;
    }

    if (!form.zip.trim()) {
      setError("Postal code is required.");
      focusField(zipRef);
      return;
    }

    setIsSubmitting(true);

    try {
      const payload: AddressInput = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        address1: form.address1.trim(),
        address2: form.address2.trim(),
        city: form.city.trim(),
        zoneCode: form.zoneCode.trim(),
        territoryCode: form.territoryCode.trim().toUpperCase(),
        zip: form.zip.trim(),
        phoneNumber: form.phoneNumber.trim(),
        defaultAddress: form.defaultAddress,
      };

      const response = await fetch(
        isEditing
          ? `/api/customer/addresses/${encodeURIComponent(address!.id)}`
          : "/api/customer/addresses",
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          credentials: "include",
          body: JSON.stringify(payload),
        },
      );

      const data = await response.json();

      if (response.status === 401) {
        window.location.assign("/api/customer/login");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.error ?? "Failed to save address.");
      }

      setSuccess(true);

      await onSaved();
    } catch (error) {
      console.error("[AddressForm] Save failed:", error);

      setError(
        error instanceof Error ? error.message : "Failed to save address.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[9999]">
      <div
        className="absolute inset-0 bg-navy-950/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="absolute inset-y-0 right-0 flex w-full max-w-xl flex-col bg-ivory shadow-2xl">
        <div className="flex flex-shrink-0 items-center justify-between border-b border-pearl px-6 py-5">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-gold-600">
              {isEditing ? "Edit Address" : "New Address"}
            </p>

            <h2 className="mt-1 font-serif text-2xl font-light text-navy-900">
              {isEditing ? "Update your address" : "Add an address"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close"
            className="relative z-10 cursor-pointer rounded-lg p-2 text-ink-soft transition-colors hover:text-navy-900 disabled:cursor-wait disabled:opacity-50"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6">
          {success && (
            <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-100 bg-green-50 px-4 py-3">
              <CheckCircle size={17} className="text-green-500" />

              <p className="text-sm text-green-700">
                Address saved successfully.
              </p>
            </div>
          )}

          {error && (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3">
              <AlertCircle
                size={17}
                className="mt-0.5 flex-shrink-0 text-red-400"
              />

              <p className="whitespace-pre-line text-sm text-red-600">
                {error}
              </p>
            </div>
          )}

          <form
            id="customer-address-form"
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                ref={firstNameRef}
                label="First Name"
                value={form.firstName}
                onChange={(value) => updateField("firstName", value)}
                autoComplete="given-name"
                placeholder="John"
              />

              <Input
                ref={lastNameRef}
                label="Last Name"
                value={form.lastName}
                onChange={(value) => updateField("lastName", value)}
                autoComplete="family-name"
                placeholder="Doe"
              />
            </div>

            <Input
              ref={addressRef}
              label="Address"
              value={form.address1}
              onChange={(value) => updateField("address1", value)}
              autoComplete="address-line1"
            />

            <Input
              label="Apartment, Suite, etc."
              value={form.address2}
              onChange={(value) => updateField("address2", value)}
              autoComplete="address-line2"
              optional
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                ref={cityRef}
                label="City"
                value={form.city}
                onChange={(value) => updateField("city", value)}
                autoComplete="address-level2"
              />

              <Input
                ref={stateRef}
                label="State / Province"
                value={form.zoneCode}
                onChange={(value) => updateField("zoneCode", value)}
                autoComplete="address-level1"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                ref={zipRef}
                label="Postal Code"
                value={form.zip}
                onChange={(value) => updateField("zip", value)}
                autoComplete="postal-code"
              />

              <div className="relative">
                <select
                  ref={countryRef}
                  value={form.territoryCode}
                  onChange={(event) =>
                    updateField("territoryCode", event.target.value)
                  }
                  autoComplete="country"
                  className="w-full appearance-none rounded-xl border border-pearl bg-white px-4 pb-3 pt-6 font-sans text-sm text-ink-soft outline-none transition-colors focus:border-navy-900/30"
                >
                  <option value="IN">India</option>
                  <option value="US">United States</option>
                  <option value="GB">United Kingdom</option>
                  <option value="AE">United Arab Emirates</option>
                  <option value="AU">Australia</option>
                  <option value="CA">Canada</option>
                  <option value="SG">Singapore</option>
                </select>

                <label className="pointer-events-none absolute left-4 top-2 font-sans text-[10px] uppercase tracking-[0.18em] text-gold-600">
                  Country
                </label>
              </div>
            </div>

            <Input
              label="Phone Number"
              value={form.phoneNumber}
              onChange={(value) => updateField("phoneNumber", value)}
              autoComplete="tel"
              optional
            />

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-pearl bg-white p-4">
              <input
                type="checkbox"
                checked={form.defaultAddress}
                onChange={(event) =>
                  updateField("defaultAddress", event.target.checked)
                }
                className="mt-1 h-4 w-4"
              />

              <span>
                <span className="block font-medium text-navy-900">
                  Use as default address
                </span>

                <span className="mt-1 block text-sm text-ink-muted">
                  This address will be used as your default customer address.
                </span>
              </span>
            </label>
          </form>
        </div>

        <div className="flex flex-shrink-0 items-center justify-end gap-3 border-t border-pearl bg-ivory px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="relative z-10 cursor-pointer rounded-xl px-5 py-3 text-sm text-ink-soft hover:text-navy-900 disabled:cursor-wait"
          >
            Cancel
          </button>

          <button
            type="submit"
            form="customer-address-form"
            disabled={isSubmitting}
            className={cn(
              "relative z-10 cursor-pointer rounded-xl px-7 py-3 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-ivory",
              isSubmitting
                ? "cursor-wait bg-navy-900/60"
                : "bg-navy-900 hover:bg-navy-800",
            )}
          >
            {isSubmitting
              ? "Saving"
              : isEditing
                ? "Save Changes"
                : "Add Address"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  autoComplete,
  optional = false,
  placeholder,
  ref,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  optional?: boolean;
  placeholder?: string;
  ref?: React.RefObject<HTMLInputElement | null>;
}) {
  return (
    <div className="relative">
      <input
        ref={ref}
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder ?? label}
        className="peer w-full rounded-xl border border-pearl bg-white px-4 pb-3 pt-6 font-sans text-sm text-ink-soft outline-none transition-colors focus:border-navy-900/30"
      />

      <label className="pointer-events-none absolute left-4 top-2 font-sans text-[10px] uppercase tracking-[0.18em] text-gold-600">
        {label}
        {optional ? " · Optional" : ""}
      </label>
    </div>
  );
}
