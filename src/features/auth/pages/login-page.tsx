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
        <input
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder={t('auth:phone')}
          className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
        />
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={t('auth:password')}
          className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
        />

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
