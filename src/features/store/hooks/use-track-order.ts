import { useMutation } from '@tanstack/react-query';
import { storeApi } from '@/features/store/api/store-api';

export function useTrackOrder() {
  return useMutation({
    mutationFn: storeApi.trackOrder,
  });
}
