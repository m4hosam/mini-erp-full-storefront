import { useQuery } from '@tanstack/react-query';
import { storeApi } from '@/features/store/api/store-api';
import { queryKeys } from '@/lib/query/query-keys';
import type { StoreProductsParams } from '@/features/store/types/store.types';

export function useStoreProducts(params: StoreProductsParams) {
  return useQuery({
    queryKey: queryKeys.storeProducts.list(params),
    queryFn: () => storeApi.getProducts(params),
    placeholderData: (previousData) => previousData,
  });
}
