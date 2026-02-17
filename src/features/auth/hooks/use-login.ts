import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuthStore } from '../stores/auth-store';
import { authApi } from '../api/auth-api';
import type { LoginCredentials } from '../types/auth.types';
import { queryKeys } from '@/lib/query/query-keys';

/**
 * Hook to handle user login
 */
export function useLogin() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authApi.login(credentials),
    onSuccess: (data) => {
      // Update auth state
      setUser(data.customer);

      // Invalidate and refetch profile query
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile() });

      // Show success message
      toast.success('Login successful', {
        description: `Welcome back, ${data.customer.name}!`,
      });

      // Navigate to home
      navigate('/', { replace: true });
    },
    onError: (error: any) => {
      toast.error('Login failed', {
        description: error.message || 'Invalid phone or password',
      });
    },
  });
}