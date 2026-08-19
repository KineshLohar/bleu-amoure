"use client";

import { useState } from "react";
import {
  Check,
  Edit3,
  MapPin,
  Plus,
  Star,
  Trash2,
} from "lucide-react";

import { cn } from "@/lib/utils";

import type { CustomerAddress } from "../address.types";
import { AddressForm } from "./AddressForm";

type AddressListProps = {
  initialAddresses: CustomerAddress[];
  initialDefaultAddressId: string | null;
};

type AddressesResponse = {
  success: boolean;
  error?: string | null;
  addresses: CustomerAddress[];
  defaultAddressId: string | null;
};

export function AddressList({
  initialAddresses,
  initialDefaultAddressId,
}: AddressListProps) {
  const [addresses, setAddresses] = useState(initialAddresses);
  const [defaultAddressId, setDefaultAddressId] = useState(
    initialDefaultAddressId,
  );

  const [formOpen, setFormOpen] = useState(false);
  const [editingAddress, setEditingAddress] =
    useState<CustomerAddress | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  function openCreateForm() {
    setError(null);
    setEditingAddress(null);
    setFormOpen(true);
  }

  function openEditForm(address: CustomerAddress) {
    setError(null);
    setEditingAddress(address);
    setFormOpen(true);
  }

  function closeForm() {
    if (loadingId) {
      return;
    }

    setFormOpen(false);
    setEditingAddress(null);
  }

  async function refreshAddresses() {
    const response = await fetch("/api/customer/addresses", {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      credentials: "include",
      cache: "no-store",
    });

    const data = (await response.json()) as AddressesResponse;

    if (response.status === 401) {
      window.location.assign("/api/customer/login");
      return;
    }

    if (!response.ok || !data.success) {
      throw new Error(
        data.error ?? "Failed to load addresses.",
      );
    }

    setAddresses(data.addresses);
    setDefaultAddressId(data.defaultAddressId);
  }

  async function handleSaved() {
    try {
      await refreshAddresses();

      setFormOpen(false);
      setEditingAddress(null);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to refresh addresses.",
      );
    }
  }

  async function handleSetDefault(id: string) {
    if (loadingId) {
      return;
    }

    setError(null);
    setLoadingId(id);

    try {
      const response = await fetch(
        `/api/customer/addresses/${encodeURIComponent(id)}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            defaultAddress: true,
          }),
        },
      );

      const data = await response.json();

      if (response.status === 401) {
        window.location.assign("/api/customer/login");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.error ?? "Failed to set default address.",
        );
      }

      await refreshAddresses();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to set default address.",
      );
    } finally {
      setLoadingId(null);
    }
  }

  async function handleDelete(id: string) {
    if (loadingId) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this address?",
    );

    if (!confirmed) {
      return;
    }

    setError(null);
    setLoadingId(id);

    try {
      const response = await fetch(
        `/api/customer/addresses/${encodeURIComponent(id)}`,
        {
          method: "DELETE",
          headers: {
            Accept: "application/json",
          },
          credentials: "include",
        },
      );

      const data = await response.json();

      if (response.status === 401) {
        window.location.assign("/api/customer/login");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.error ?? "Failed to delete address.",
        );
      }

      await refreshAddresses();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to delete address.",
      );
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <>
      <div className="px-6 py-6 lg:px-10 lg:py-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-gold-600">
              Delivery
            </p>

            <h1 className="mt-1 font-serif text-3xl font-light text-navy-900">
              Your Addresses
            </h1>

            <p className="mt-2 text-sm text-ink-muted">
              Manage your saved delivery addresses.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateForm}
            className="relative z-10 flex flex-shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-navy-800"
          >
            <Plus size={16} strokeWidth={1.5} />

            <span className="hidden sm:inline">
              Add Address
            </span>

            <span className="sm:hidden">
              Add
            </span>
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {addresses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-pearl bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ivory-dark">
              <MapPin
                size={20}
                className="text-gold-600"
                strokeWidth={1.5}
              />
            </div>

            <h2 className="mt-5 font-serif text-2xl font-light text-navy-900">
              No saved addresses
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
              Add a delivery address to make your future orders faster.
            </p>

            <button
              type="button"
              onClick={openCreateForm}
              className="relative z-10 mt-6 cursor-pointer rounded-xl bg-navy-900 px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-navy-800"
            >
              Add Your First Address
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {addresses.map((address) => {
              const isDefault =
                address.id === defaultAddressId;

              const isLoading =
                loadingId === address.id;

              return (
                <div
                  key={address.id}
                  className={cn(
                    "rounded-2xl border bg-white p-5",
                    isDefault
                      ? "border-gold-500/40"
                      : "border-pearl",
                  )}
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0">
                      {isDefault && (
                        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-gold-500/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                          <Star
                            size={11}
                            fill="currentColor"
                          />
                          Default
                        </div>
                      )}

                      <div className="font-medium text-navy-900">
                        {[
                          address.firstName,
                          address.lastName,
                        ]
                          .filter(Boolean)
                          .join(" ")}
                      </div>

                      {address.company && (
                        <div className="mt-1 text-sm text-ink-soft">
                          {address.company}
                        </div>
                      )}

                      <div className="mt-2 space-y-0.5 text-sm leading-relaxed text-ink-soft">
                        {address.address1 && (
                          <div>{address.address1}</div>
                        )}

                        {address.address2 && (
                          <div>{address.address2}</div>
                        )}

                        <div>
                          {[
                            address.city,
                            address.zoneCode,
                            address.zip,
                          ]
                            .filter(Boolean)
                            .join(", ")}
                        </div>

                        {address.territoryCode && (
                          <div>
                            {address.territoryCode}
                          </div>
                        )}

                        {address.phoneNumber && (
                          <div className="pt-2 text-xs text-ink-muted">
                            {address.phoneNumber}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          openEditForm(address)
                        }
                        className="relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-pearl px-3 py-2 text-xs text-ink-soft transition-colors hover:border-navy-900/20 hover:text-navy-900"
                      >
                        <Edit3
                          size={14}
                          strokeWidth={1.5}
                        />
                        Edit
                      </button>

                      {!isDefault && (
                        <button
                          type="button"
                          onClick={() =>
                            handleSetDefault(
                              address.id,
                            )
                          }
                          disabled={Boolean(
                            loadingId,
                          )}
                          className="relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-pearl px-3 py-2 text-xs text-ink-soft hover:border-gold-500/40 hover:text-gold-700 disabled:cursor-wait disabled:opacity-50"
                        >
                          <Check
                            size={14}
                            strokeWidth={1.5}
                          />

                          {isLoading
                            ? "Saving"
                            : "Set Default"}
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          handleDelete(
                            address.id,
                          )
                        }
                        disabled={Boolean(
                          loadingId,
                        )}
                        className="relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-pearl px-3 py-2 text-xs text-ink-soft hover:border-red-200 hover:text-red-500 disabled:cursor-wait disabled:opacity-50"
                      >
                        <Trash2
                          size={14}
                          strokeWidth={1.5}
                        />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {formOpen ? (
        <AddressForm
          address={editingAddress}
          defaultAddressId={defaultAddressId}
          onClose={closeForm}
          onSaved={handleSaved}
        />
      ) : null}
    </>
  );
}