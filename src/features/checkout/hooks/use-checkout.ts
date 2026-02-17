import { useMutation } from '@tanstack/react-query';
import { checkoutApi } from '@/features/checkout/api/checkout-api';

export function useCheckout() {
  return useMutation({
    mutationFn: checkoutApi.checkout,
  });
}
