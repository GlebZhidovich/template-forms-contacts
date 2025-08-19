export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: Date | null;
  favoritesRanking: number | null;
  phone: Phone;
  address: Address;
}

export function createContact(): Contact {
  return {
    id: '',
    firstName: '',
    lastName: '',
    dateOfBirth: null,
    favoritesRanking: 0,
    phone: createPhone(),
    address: createAddress(),
  };
}

export interface Phone {
  phoneNumber: string;
  phoneType: string;
}

export function createPhone(): Phone {
  return {
    phoneNumber: '',
    phoneType: '',
  };
}

export interface Address {
  streetAddress: string;
  city: string;
  state: string;
  postalCode: string;
  addressType: string;
}

export function createAddress(): Address {
  return {
    streetAddress: '',
    city: '',
    state: '',
    postalCode: '',
    addressType: '',
  };
}
