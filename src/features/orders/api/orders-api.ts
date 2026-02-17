import axiosInstance from '@/lib/api/axios-instance';
import type {
  CustomerOrderDetail,
  MyOrdersParams,
  MyOrdersResponse,
} from '@/features/orders/types/order.types';

export const ordersApi = {
  getMyOrders: async (params: MyOrdersParams = {}): Promise<MyOrdersResponse> => {
    const response = await axiosInstance.get<MyOrdersResponse, MyOrdersResponse>('/me/orders', {
      params,
    });
    return response;
  },

  getMyOrderByNumber: async (orderNumber: string): Promise<CustomerOrderDetail> => {
    const response = await axiosInstance.get<CustomerOrderDetail, CustomerOrderDetail>(
      `/me/orders/${orderNumber}`
    );
    return response;
  },
};
