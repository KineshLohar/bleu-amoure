import { getCustomerAddresses } from "@/features/addresses/addresses.service";
import { AddressList } from "@/features/addresses/components/AddressList";

export default async function AddressesPage() {
  const {
    addresses,
    defaultAddressId,
  } = await getCustomerAddresses();

  return (
    <main className="min-h-full bg-ivory">
      <AddressList
        initialAddresses={addresses}
        initialDefaultAddressId={
          defaultAddressId
        }
      />
    </main>
  );
}