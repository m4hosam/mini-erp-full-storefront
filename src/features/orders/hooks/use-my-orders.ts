import { useQuery } from '@tanstack/react-query';
import { ordersApi } from '@/features/orders/api/orders-api';
import { queryKeys } from '@/lib/query/query-keys';
import type { MyOrdersParams } from '@/features/orders/types/order.types';

export function useMyOrders(params: MyOrdersParams = {}) {
  return useQuery({
    queryKey: queryKeys.orders.list(params),
    queryFn: () => ordersApi.getMyOrders(params),
  });
}
