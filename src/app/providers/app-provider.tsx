import { ThemeProvider } from "./theme-provider";
import { QueryProvider } from "./query-provider";
import { I18nProvider } from "./i18n-provider";
import { AntdProvider } from "./antd-provider";
import { Toaster } from "sonner";
import { useAuth } from "@/features/auth/hooks/use-auth";

type AppProviderProps = {
  children: React.ReactNode;
};

function AuthInitializer({ children }: { children: React.ReactNode }) {
  // Initialize auth state on app mount
  useAuth();
  // Sync cart on auth state change
  return <>{children}</>;
}

export function AppProvider({ children }: AppProviderProps) {
  return (
    <I18nProvider>
      <QueryProvider>
        <ThemeProvider defaultTheme="system" storageKey="theme">
          <AntdProvider>
            <AuthInitializer>{children}</AuthInitializer>
            <Toaster position="bottom-right" richColors closeButton />
          </AntdProvider>
        </ThemeProvider>
      </QueryProvider>
    </I18nProvider>
  );
}
