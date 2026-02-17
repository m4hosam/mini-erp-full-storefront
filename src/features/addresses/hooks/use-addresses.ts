import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addressesApi } from '@/features/addresses/api/addresses-api';
import { queryKeys } from '@/lib/query/query-keys';
import type { UpsertAddressInput } from '@/features/addresses/types/address.types';

interface UseAddressesOptions {
  enabled?: boolean;
}

export function useAddresses(options: UseAddressesOptions = {}) {
  return useQuery({
    queryKey: queryKeys.addresses.list(),
    queryFn: addressesApi.list,
    enabled: options.enabled ?? true,
  });
}

export function useCreateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpsertAddressInput) => addressesApi.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.addresses.all });
    },
  });
}

export function useDeleteAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => addressesApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.addresses.all });
    },
  });
}

export function useUpdateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: Partial<UpsertAddressInput> }) =>
      addressesApi.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.addresses.all });
    },
  });
}

export function useSetDefaultAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => addressesApi.setDefault(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.addresses.all });
    },
  });
}
