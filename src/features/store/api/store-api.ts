import axiosInstance from '@/lib/api/axios-instance';
import type {
  StoreCategory,
  StoreProductDetail,
  StoreProductsParams,
  StoreProductsResponse,
  TrackOrderInput,
  TrackedOrder,
} from '@/features/store/types/store.types';

export const storeApi = {
  getCategories: async (): Promise<StoreCategory[]> => {
    const response = await axiosInstance.get<StoreCategory[], StoreCategory[]>('/store/categories');
    return response;
  },

  getProducts: async (params: StoreProductsParams = {}): Promise<StoreProductsResponse> => {
    const response = await axiosInstance.get<StoreProductsResponse, StoreProductsResponse>('/store/products', {
      params,
    });
    return response;
  },

  getProductById: async (id: string | number): Promise<StoreProductDetail> => {
    const response = await axiosInstance.get<StoreProductDetail, StoreProductDetail>(`/store/products/${id}`);
    return response;
  },

  trackOrder: async (payload: TrackOrderInput): Promise<TrackedOrder> => {
    const response = await axiosInstance.post<TrackedOrder, TrackedOrder>('/store/track', payload);
    return response;
  },
};
