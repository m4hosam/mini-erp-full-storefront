import { useMemo, useSyncExternalStore } from 'react';
import { ConfigProvider, theme as antdTheme } from 'antd';
import type { ThemeConfig } from 'antd';
import arEG from 'antd/locale/ar_EG';
import enUS from 'antd/locale/en_US';
import { useTranslation } from 'react-i18next';
import { useTheme } from './theme-provider';

type AntdProviderProps = {
  children: React.ReactNode;
};

function subscribeToColorSchemeChange(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  mediaQuery.addEventListener('change', onStoreChange);

  return () => mediaQuery.removeEventListener('change', onStoreChange);
}

function getSystemPrefersDarkSnapshot() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function AntdProvider({ children }: AntdProviderProps) {
  const { i18n } = useTranslation();
  const { theme } = useTheme();
  const isArabic = i18n.language.startsWith('ar');
  const systemPrefersDark = useSyncExternalStore(
    subscribeToColorSchemeChange,
    getSystemPrefersDarkSnapshot,
    () => false
  );

  const isDark = theme === 'dark' || (theme === 'system' && systemPrefersDark);
  const direction = isArabic ? 'rtl' : 'ltr';

  const configTheme = useMemo<ThemeConfig>(
    () => ({
      algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
      token: {
        borderRadius: 12,
        colorPrimary: '#2a9d75',
        fontFamily:
          direction === 'rtl'
            ? "'IBM Plex Sans Arabic', sans-serif"
            : "'Manrope', 'Segoe UI', sans-serif",
      },
    }),
    [direction, isDark]
  );

  return (
    <ConfigProvider
      locale={isArabic ? arEG : enUS}
      direction={direction}
      theme={configTheme}
    >
      {children}
    </ConfigProvider>
  );
}
