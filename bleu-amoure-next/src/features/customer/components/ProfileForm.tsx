"use client";

import {
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  AlertCircle,
  CheckCircle,
} from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  CustomerProfile,
} from "../customer.types";

type ProfileFormProps = {
  customer: CustomerProfile;
};

type ProfileUpdateResponse = {
  success: boolean;
  error: string | null;
  customer: CustomerProfile | null;
};

export function ProfileForm({
  customer,
}: ProfileFormProps) {
  const [
    firstName,
    setFirstName,
  ] = useState(
    customer.firstName ?? "",
  );

  const [
    lastName,
    setLastName,
  ] = useState(
    customer.lastName ?? "",
  );

  const [
    acceptsMarketing,
    setAcceptsMarketing,
  ] = useState(
    customer.emailAddress
      ?.marketingState ===
      "SUBSCRIBED",
  );

  const [
    isSubmitting,
    setIsSubmitting,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState<string | null>(
    null,
  );

  const [
    success,
    setSuccess,
  ] = useState(false);

  /* ------------------------------------------------------------------------ */
  /* Sync server customer                                                     */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    setFirstName(
      customer.firstName ?? "",
    );

    setLastName(
      customer.lastName ?? "",
    );

    setAcceptsMarketing(
      customer.emailAddress
        ?.marketingState ===
        "SUBSCRIBED",
    );
  }, [customer]);

  /* ------------------------------------------------------------------------ */
  /* Submit                                                                   */
  /* ------------------------------------------------------------------------ */

  async function handleSave() {
    if (isSubmitting) {
      return;
    }

    setError(null);
    setSuccess(false);

    const normalizedFirstName =
      firstName.trim();

    const normalizedLastName =
      lastName.trim();

    if (
      normalizedFirstName.length < 2
    ) {
      setError(
        "First name must be at least 2 characters.",
      );
      return;
    }

    if (
      normalizedLastName.length < 2
    ) {
      setError(
        "Last name must be at least 2 characters.",
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const response =
        await fetch(
          "/api/customer/profile",
          {
            method: "PUT",

            headers: {
              "Content-Type":
                "application/json",

              Accept:
                "application/json",
            },

            credentials: "include",

            body: JSON.stringify({
              firstName:
                normalizedFirstName,

              lastName:
                normalizedLastName,

              acceptsMarketing,
            }),
          },
        );

      const data =
        (await response.json()) as ProfileUpdateResponse;

      /* -------------------------------------------------------------------- */
      /* Session expired                                                      */
      /* -------------------------------------------------------------------- */

      if (
        response.status === 401
      ) {
        window.location.assign(
          "/api/customer/login",
        );

        return;
      }

      /* -------------------------------------------------------------------- */
      /* Shopify/API error                                                    */
      /* -------------------------------------------------------------------- */

      if (
        !response.ok ||
        !data.success
      ) {
        throw new Error(
          data.error ??
            "Profile update failed.",
        );
      }

      /* -------------------------------------------------------------------- */
      /* Update local state                                                   */
      /* -------------------------------------------------------------------- */

      if (data.customer) {
        setFirstName(
          data.customer.firstName ??
            "",
        );

        setLastName(
          data.customer.lastName ??
            "",
        );

        setAcceptsMarketing(
          data.customer
            .emailAddress
            ?.marketingState ===
            "SUBSCRIBED",
        );
      }

      setSuccess(true);
    } catch (error) {
      console.error(
        "[ProfileForm] Update failed:",
        error,
      );

      setError(
        error instanceof Error
          ? error.message
          : "Profile update failed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-full">
      <div className="max-w-3xl px-6 py-8 lg:px-10 lg:py-10">

        {/* ---------------------------------------------------------------- */}
        {/* Success                                                           */}
        {/* ---------------------------------------------------------------- */}

        {success && (
          <div
            role="status"
            aria-live="polite"
            className="mb-8 flex items-center gap-3 rounded-xl border border-green-100 bg-green-50 px-4 py-3.5"
          >
            <CheckCircle
              size={17}
              className="flex-shrink-0 text-green-500"
              strokeWidth={1.5}
            />

            <p className="font-sans text-sm text-green-700">
              Profile updated
              successfully.
            </p>
          </div>
        )}

        {/* ---------------------------------------------------------------- */}
        {/* Error                                                             */}
        {/* ---------------------------------------------------------------- */}

        {error && (
          <div
            role="alert"
            aria-live="assertive"
            className="mb-8 flex items-center gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3.5"
          >
            <AlertCircle
              size={17}
              className="flex-shrink-0 text-red-400"
              strokeWidth={1.5}
            />

            <p className="font-sans text-sm text-red-600">
              {error}
            </p>
          </div>
        )}

        {/* ---------------------------------------------------------------- */}
        {/* Personal information                                              */}
        {/* ---------------------------------------------------------------- */}

        <section>
          <SectionLabel>
            Personal Information
          </SectionLabel>

          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <ProfileInput
                name="firstName"
                label="First Name"
                value={firstName}
                onChange={
                  setFirstName
                }
                autoComplete="given-name"
              />

              <ProfileInput
                name="lastName"
                label="Last Name"
                value={lastName}
                onChange={
                  setLastName
                }
                autoComplete="family-name"
              />

            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Phone                                                             */}
        {/* ---------------------------------------------------------------- */}

        <section className="mt-8">
          <SectionLabel>
            Phone Number
          </SectionLabel>

          <div className="relative">
            <div
              className="w-full rounded-xl border border-pearl bg-ivory-dark px-4 pb-3 pt-6"
              aria-label="Phone number"
            >
              <span
                className="absolute left-4 top-2 font-sans text-gold-600"
                style={{
                  fontSize:
                    "0.625rem",

                  letterSpacing:
                    "0.2em",

                  textTransform:
                    "uppercase",
                }}
              >
                Phone Number
              </span>

              <span className="font-sans text-ink-soft">
                {customer.phoneNumber
                  ?.phoneNumber ??
                  "Not provided"}
              </span>
            </div>

            <p className="mt-2 font-sans text-xs text-ink-muted">
              Phone number management is
              not currently supported by
              the Customer Account API.
            </p>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Email                                                             */}
        {/* ---------------------------------------------------------------- */}

        <section className="mt-8">
          <SectionLabel>
            Email Address
          </SectionLabel>

          <div className="relative">
            <div
              className="w-full rounded-xl border border-pearl bg-ivory-dark px-4 pb-3 pt-6"
              aria-label="Email address"
            >
              <span
                className="absolute left-4 top-2 font-sans text-gold-600"
                style={{
                  fontSize:
                    "0.625rem",

                  letterSpacing:
                    "0.2em",

                  textTransform:
                    "uppercase",
                }}
              >
                Email Address
              </span>

              <span className="font-sans text-ink-soft">
                {
                  customer
                    .emailAddress
                    ?.emailAddress
                }
              </span>
            </div>

            <p className="mt-2 font-sans text-xs text-ink-muted">
              To change your email
              address, please contact us
              directly.
            </p>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Marketing                                                         */}
        {/* ---------------------------------------------------------------- */}

        <section className="mt-8">
          <SectionLabel>
            Communication Preferences
          </SectionLabel>

          <div className="rounded-2xl border border-pearl p-5">
            <label className="flex cursor-pointer items-start gap-4">

              <input
                type="checkbox"
                checked={
                  acceptsMarketing
                }
                onChange={(event) => {
                  setAcceptsMarketing(
                    event.target.checked,
                  );

                  setSuccess(false);
                }}
                className="mt-1 h-4 w-4"
              />

              <div>
                <p className="font-medium text-navy-900">
                  Receive marketing
                  emails
                </p>

                <p className="text-sm text-ink-muted">
                  New collections,
                  gifting inspiration,
                  journal stories and
                  exclusive launches.
                </p>
              </div>

            </label>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* Divider                                                           */}
        {/* ---------------------------------------------------------------- */}

        <div className="my-8 h-px bg-gradient-to-r from-transparent via-pearl to-transparent" />

        {/* ---------------------------------------------------------------- */}
        {/* Save                                                              */}
        {/* ---------------------------------------------------------------- */}

        <div className="flex items-center gap-4">

          <button
            type="button"
            onClick={
              handleSave
            }
            disabled={
              isSubmitting
            }
            className={cn(
              "relative z-10 rounded-xl px-8 py-3.5 font-sans font-semibold uppercase tracking-wider transition-all duration-300",

              isSubmitting
                ? "cursor-wait bg-navy-900/60 text-ivory"
                : "cursor-pointer bg-navy-900 text-ivory hover:-translate-y-0.5 hover:bg-navy-800",
            )}
            style={{
              fontSize:
                "0.75rem",

              letterSpacing:
                "0.15em",
            }}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">

                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ivory/30 border-t-ivory" />

                Saving

              </span>
            ) : (
              "Save Changes"
            )}
          </button>

          {success &&
            !isSubmitting && (
              <span className="flex items-center gap-1.5 font-sans text-sm text-green-600">

                <CheckCircle
                  size={14}
                  strokeWidth={2}
                />

                Saved

              </span>
            )}

        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Section Label                                                              */
/* -------------------------------------------------------------------------- */

function SectionLabel({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <p
      className="mb-5 font-sans font-semibold text-navy-900"
      style={{
        fontSize:
          "0.7rem",

        letterSpacing:
          "0.16em",

        textTransform:
          "uppercase",
      }}
    >
      {children}
    </p>
  );
}

/* -------------------------------------------------------------------------- */
/* Input                                                                      */
/* -------------------------------------------------------------------------- */

function ProfileInput({
  name,
  label,
  value,
  onChange,
  autoComplete,
}: {
  name: string;
  label: string;
  value: string;
  onChange: (
    value: string,
  ) => void;
  autoComplete?: string;
}) {
  return (
    <div className="relative">

      <input
        id={name}
        name={name}
        type="text"
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value,
          )
        }
        autoComplete={
          autoComplete
        }
        placeholder=" "
        className="peer w-full rounded-xl border border-pearl bg-white px-4 pb-3 pt-6 font-sans text-ink-soft outline-none transition-colors focus:border-navy-900/30"
      />

      <label
        htmlFor={name}
        className="pointer-events-none absolute left-4 top-2 font-sans text-gold-600"
        style={{
          fontSize:
            "0.625rem",

          letterSpacing:
            "0.2em",

          textTransform:
            "uppercase",
        }}
      >
        {label}
      </label>

    </div>
  );
}