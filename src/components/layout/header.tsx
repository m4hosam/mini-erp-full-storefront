import { useMemo, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LogOut, MoonStar, ShoppingCart, SunMedium, Languages, UserCircle2, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/features/auth/stores/auth-store';
import { useLogout } from '@/features/auth/hooks/use-logout';
import { useTheme } from '@/app/providers/theme-provider';
import { useCart } from '@/features/cart/stores/use-cart';
import { cn } from '@/lib/utils';
import type { Theme } from '@/types/common.types';

export function Header() {
  const { t, i18n } = useTranslation(['common']);
  const { theme, setTheme } = useTheme();
  const { isAuthenticated, user } = useAuthStore();
  const { mutate: logout, isPending: isLogoutPending } = useLogout();
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentTheme = useMemo(() => (theme === 'system' ? 'light' : theme), [theme]);

  const navLinks = [
    { to: '/', label: t('common:home') },
    { to: '/shop', label: t('common:shop') },
    { to: '/track-order', label: t('common:track_order') },
  ];

  const accountLinks = isAuthenticated
    ? [
        { to: '/account/orders', label: t('common:my_orders') },
        { to: '/account/addresses', label: t('common:my_addresses') },
      ]
    : [];

  const setLanguage = (nextLanguage: 'en' | 'ar') => {
    i18n.changeLanguage(nextLanguage);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <a
        href="#main-content"
        className="skip-link absolute left-3 top-2 -translate-y-16 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground focus:translate-y-0"
      >
        {t('common:skip_to_content')}
      </a>
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 md:px-6">
        <div className="flex items-center gap-2 md:gap-6">
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="brand-orb inline-flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold text-white">FF</span>
            <span className="hidden text-sm font-semibold md:inline-block">{t('common:storefront_name')}</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.concat(accountLinks).map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-2 text-sm font-medium transition',
                    isActive ? 'bg-primary/12 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/checkout"
            className="relative inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-sm font-medium transition hover:bg-muted"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden md:inline">{t('common:checkout')}</span>
            {itemCount > 0 ? (
              <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-xs font-semibold text-primary-foreground">
                {itemCount}
              </span>
            ) : null}
          </Link>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => setLanguage(i18n.language === 'ar' ? 'en' : 'ar')}
              aria-label={t('common:language')}
              className="inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-sm font-medium transition hover:bg-muted"
            >
              <Languages className="h-4 w-4" />
              {i18n.language === 'ar' ? t('common:english') : t('common:arabic')}
            </button>

            <button
              type="button"
              onClick={() => setTheme((currentTheme === 'dark' ? 'light' : 'dark') as Theme)}
              aria-label={t('common:theme')}
              className="inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-sm font-medium transition hover:bg-muted"
            >
              {currentTheme === 'dark' ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
              {currentTheme === 'dark' ? t('common:theme_light') : t('common:theme_dark')}
            </button>

            {isAuthenticated ? (
              <button
                type="button"
                disabled={isLogoutPending}
                onClick={() => logout()}
                className="inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-sm font-medium transition hover:bg-muted"
              >
                <LogOut className="h-4 w-4" />
                {t('common:logout')}
              </button>
            ) : (
              <Link to="/login" className="inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-sm font-medium transition hover:bg-muted">
                <UserCircle2 className="h-4 w-4" />
                {t('common:login')}
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border md:hidden"
            aria-label={mobileOpen ? t('common:close_menu') : t('common:open_menu')}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t bg-background px-4 py-3 md:hidden">
          <nav className="grid gap-2">
            {navLinks.concat(accountLinks).map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-2 text-sm font-medium',
                    isActive ? 'bg-primary/12 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setLanguage(i18n.language === 'ar' ? 'en' : 'ar');
                  setMobileOpen(false);
                }}
                aria-label={t('common:language')}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border px-3 text-sm"
              >
                <Languages className="h-4 w-4" />
                {i18n.language === 'ar' ? t('common:english') : t('common:arabic')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTheme((currentTheme === 'dark' ? 'light' : 'dark') as Theme);
                  setMobileOpen(false);
                }}
                aria-label={t('common:theme')}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border px-3 text-sm"
              >
                {currentTheme === 'dark' ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
                {currentTheme === 'dark' ? t('common:theme_light') : t('common:theme_dark')}
              </button>
            </div>

            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="mt-2 inline-flex h-10 items-center justify-center gap-2 rounded-xl border px-3 text-sm"
              >
                <LogOut className="h-4 w-4" />
                {t('common:logout')}
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex h-10 items-center justify-center gap-2 rounded-xl border px-3 text-sm"
              >
                <UserCircle2 className="h-4 w-4" />
                {t('common:login')}
              </Link>
            )}

            {isAuthenticated && user ? <p className="mt-2 text-center text-xs text-muted-foreground">{user.name}</p> : null}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
