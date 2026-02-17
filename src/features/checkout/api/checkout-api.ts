import { v4 as uuidv4 } from 'uuid';
import axiosInstance from '@/lib/api/axios-instance';
import type {
  CheckoutInput,
  CheckoutPreviewInput,
  CheckoutPreviewResult,
  CheckoutResult,
} from '@/features/checkout/types/checkout.types';

export const checkoutApi = {
  preview: async (payload: CheckoutPreviewInput): Promise<CheckoutPreviewResult> => {
    const response = await axiosInstance.post<CheckoutPreviewResult, CheckoutPreviewResult>(
      '/store/checkout/preview',
      payload
    );
    return response;
  },

  checkout: async (payload: CheckoutInput): Promise<CheckoutResult> => {
    const response = await axiosInstance.post<CheckoutResult, CheckoutResult>('/store/checkout', payload, {
      headers: {
        'idempotency-key': uuidv4(),
      },
    });
    return response;
  },
};
