import { useQuery } from '@tanstack/react-query';
import { storeApi } from '@/features/store/api/store-api';
import { queryKeys } from '@/lib/query/query-keys';

export function useStoreCategories() {
  return useQuery({
    queryKey: queryKeys.storeCategories.list(),
    queryFn: storeApi.getCategories,
  });
}
