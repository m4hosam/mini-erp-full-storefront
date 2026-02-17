import { Link, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Button, Input } from 'antd';
import { useLogin } from '@/features/auth/hooks/use-login';
import { useAuthStore } from '@/features/auth/stores/auth-store';
import { loginSchema, type LoginSchema } from '@/features/auth/schemas/auth.schema';

export function LoginPage() {
  const { t } = useTranslation(['common', 'auth']);
  const loginMutation = useLogin();
  const { isAuthenticated } = useAuthStore();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phone: '',
      password: '',
    },
  });

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="page-enter mx-auto w-full max-w-md space-y-6 rounded-3xl border bg-card/70 p-6 md:p-8">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-semibold">{t('auth:login_title')}</h1>
        <p className="text-sm text-muted-foreground">{t('auth:login_description')}</p>
      </div>

      <form className="space-y-3" onSubmit={handleSubmit((values) => loginMutation.mutate(values))} noValidate>
        <div className="space-y-1">
          <label htmlFor="login-phone" className="text-sm font-medium">
            {t('auth:phone')}
          </label>
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="login-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                size="large"
                status={errors.phone ? 'error' : undefined}
                className="!h-11 !rounded-xl"
              />
            )}
          />
          {errors.phone ? <p className="text-xs text-destructive">{errors.phone.message}</p> : null}
        </div>

        <div className="space-y-1">
          <label htmlFor="login-password" className="text-sm font-medium">
            {t('auth:password')}
          </label>
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <Input.Password
                {...field}
                id="login-password"
                autoComplete="current-password"
                size="large"
                status={errors.password ? 'error' : undefined}
                className="!h-11 !rounded-xl"
              />
            )}
          />
          {errors.password ? <p className="text-xs text-destructive">{errors.password.message}</p> : null}
        </div>

        <Button
          htmlType="submit"
          type="primary"
          block
          loading={loginMutation.isPending}
          className="!h-11 !rounded-xl !text-sm !font-semibold"
        >
          {loginMutation.isPending ? t('auth:logging_in') : t('auth:login_button')}
        </Button>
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
