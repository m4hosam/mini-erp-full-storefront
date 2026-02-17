import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../stores/auth-store';
import { authApi } from '../api/auth-api';
import { queryKeys } from '@/lib/query/query-keys';

/**
 * Hook to access auth state and check authentication status
 */
export function useAuth() {
  const { user, isAuthenticated, isLoading, setUser, setLoading } =
    useAuthStore();

  // Query to check authentication status on mount
  const { data: profile, isLoading: isCheckingAuth } = useQuery({
    queryKey: queryKeys.auth.profile(),
    queryFn: authApi.getProfile,
    retry: false,
    enabled: !isAuthenticated && isLoading, // Only run if not already authenticated
  });

  // Update auth state when profile is fetched
  useEffect(() => {
    if (profile) {
      setUser(profile);
    } else if (!isCheckingAuth) {
      setLoading(false);
    }
  }, [profile, isCheckingAuth, setUser, setLoading]);

  return {
    user,
    isAuthenticated,
    isLoading: isLoading || isCheckingAuth,
  };
}
