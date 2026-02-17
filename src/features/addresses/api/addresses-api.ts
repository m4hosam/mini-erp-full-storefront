import axiosInstance from '@/lib/api/axios-instance';
import type { CustomerAddress, UpsertAddressInput } from '@/features/addresses/types/address.types';

export const addressesApi = {
  list: async (): Promise<CustomerAddress[]> => {
    const response = await axiosInstance.get<CustomerAddress[], CustomerAddress[]>('/me/addresses');
    return response;
  },

  create: async (payload: UpsertAddressInput): Promise<CustomerAddress> => {
    const response = await axiosInstance.post<CustomerAddress, CustomerAddress>('/me/addresses', payload);
    return response;
  },

  update: async (id: number, payload: Partial<UpsertAddressInput>): Promise<CustomerAddress> => {
    const response = await axiosInstance.patch<CustomerAddress, CustomerAddress>(`/me/addresses/${id}`, payload);
    return response;
  },

  remove: async (id: number): Promise<{ message: string }> => {
    const response = await axiosInstance.delete<{ message: string }, { message: string }>(`/me/addresses/${id}`);
    return response;
  },

  setDefault: async (id: number): Promise<CustomerAddress> => {
    const response = await axiosInstance.post<CustomerAddress, CustomerAddress>(`/me/addresses/${id}/set-default`);
    return response;
  },
};
