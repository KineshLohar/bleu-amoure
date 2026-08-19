export type CustomerAddress = {
    id: string;
    firstName: string | null;
    lastName: string | null;
    company: string | null;
    address1: string | null;
    address2: string | null;
    city: string | null;
    zoneCode: string | null;
    territoryCode: string | null;
    zip: string | null;
    phoneNumber: string | null;
  };
  
  export type AddressInput = {
    firstName: string;
    lastName: string;
    company?: string;
    address1: string;
    address2?: string;
    city: string;
    zoneCode?: string;
    territoryCode: string;
    zip: string;
    phoneNumber?: string;
    defaultAddress?: boolean;
  };
  
  export type CustomerAddresses = {
    addresses: CustomerAddress[];
    defaultAddressId: string | null;
  };