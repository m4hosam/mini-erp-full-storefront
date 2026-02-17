export interface CustomerAddress {
  id: number;
  address: string;
  addressDetails?: string;
  area?: string;
  isDefault: boolean;
  createdAt?: string;
}

export interface UpsertAddressInput {
  address: string;
  addressDetails?: string;
  area?: string;
  isDefault?: boolean;
}
