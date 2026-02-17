import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLogin } from '@/features/auth/hooks/use-login';
import { useAuthStore } from '@/features/auth/stores/auth-store';

export function LoginPage() {
  const { t } = useTranslation(['common', 'auth']);
  const loginMutation = useLogin();
  const { isAuthenticated } = useAuthStore();

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-6 rounded-3xl border bg-card/70 p-6 md:p-8">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-semibold">{t('auth:login_title')}</h1>
        <p className="text-sm text-muted-foreground">{t('auth:login_description')}</p>
      </div>

      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          loginMutation.mutate({ phone, password });
        }}
      >
        <div className="space-y-1">
          <label htmlFor="login-phone" className="text-sm font-medium">
            {t('auth:phone')}
          </label>
          <input
            id="login-phone"
            required
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
            className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="login-password" className="text-sm font-medium">
            {t('auth:password')}
          </label>
          <input
            id="login-password"
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={loginMutation.isPending}
          className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-70"
        >
          {loginMutation.isPending ? t('auth:logging_in') : t('auth:login_button')}
        </button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        {t('auth:no_account')}{' '}
        <Link to="/register" className="font-medium text-primary hover:underline">
          {t('common:register')}
        </Link>
      </p>
    </div>
  );
}
