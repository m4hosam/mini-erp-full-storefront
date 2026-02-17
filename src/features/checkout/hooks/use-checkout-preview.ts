import { useMutation } from '@tanstack/react-query';
import { checkoutApi } from '@/features/checkout/api/checkout-api';

export function useCheckoutPreview() {
  return useMutation({
    mutationFn: checkoutApi.preview,
  });
}
