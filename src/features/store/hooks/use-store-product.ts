import { useQuery } from '@tanstack/react-query';
import { storeApi } from '@/features/store/api/store-api';
import { queryKeys } from '@/lib/query/query-keys';

export function useStoreProduct(id?: string) {
  return useQuery({
    queryKey: queryKeys.storeProducts.detail(id || ''),
    queryFn: () => storeApi.getProductById(id || ''),
    enabled: !!id,
  });
}
