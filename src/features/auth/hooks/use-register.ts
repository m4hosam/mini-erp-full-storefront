import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../stores/auth-store';
import { authApi } from '../api/auth-api';
import type { SignupCredentials } from '../types/auth.types';
import { queryKeys } from '@/lib/query/query-keys';
import { useSimpleErrorHandler } from '@/hooks/use-error-handler';

/**
 * Hook to handle user registration
 */
export function useRegister() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);
  const { t } = useTranslation(['auth']);
  const showError = useSimpleErrorHandler();

  return useMutation({
    mutationFn: (data: SignupCredentials) => authApi.signup(data),
    onSuccess: (data) => {
      // Update auth state
      setUser(data.customer);

      // Invalidate and refetch profile query
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile() });

      // Show success message
      toast.success(t('auth:register_success'), {
        description: `${t('auth:welcome_back')}, ${data.customer.name}!`,
      });

      // Navigate to dashboard or home
      navigate('/', { replace: true });
    },
    onError: (error) => {
      showError(error, t('auth:register'));
    },
  });
}
