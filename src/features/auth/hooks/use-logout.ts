import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuthStore } from "../stores/auth-store";
import { authApi } from "../api/auth-api";

/**
 * Hook to handle user logout
 */
export function useLogout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const logout = useAuthStore((state) => state.logout);

  return useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      // Clear auth state
      logout();

      // Clear all queries
      queryClient.clear();

      // Show success message
      toast.success("Logout successful", {
        description: "You have been logged out successfully",
      });

      // Navigate to login
      navigate("/login", { replace: true });
    },
    onError: (error: any) => {
      toast.error("Logout failed", {
        description: error.message || "An error occurred during logout",
      });
    },
  });
}
