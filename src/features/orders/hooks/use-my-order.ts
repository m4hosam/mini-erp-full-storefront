import { useQuery } from '@tanstack/react-query';
import { ordersApi } from '@/features/orders/api/orders-api';
import { queryKeys } from '@/lib/query/query-keys';

export function useMyOrder(orderNumber?: string) {
  return useQuery({
    queryKey: queryKeys.orders.detail(orderNumber || ''),
    queryFn: () => ordersApi.getMyOrderByNumber(orderNumber || ''),
    enabled: !!orderNumber,
  });
}
