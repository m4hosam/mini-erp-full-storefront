import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "../stores/auth-store";
import { authApi } from "../api/auth-api";
import { useSimpleErrorHandler } from "@/hooks/use-error-handler";

/**
 * Hook to handle user logout
 */
export function useLogout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const logout = useAuthStore((state) => state.logout);
  const { t } = useTranslation(["auth"]);
  const showError = useSimpleErrorHandler();

  return useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      // Clear auth state
      logout();

      // Clear all queries
      queryClient.clear();

      // Show success message
      toast.success(t("auth:logout_success"), {
        description: t("auth:logout_description"),
      });

      // Navigate to login
      navigate("/login", { replace: true });
    },
    onError: (error) => {
      showError(error, t("auth:logout"));
    },
  });
}
