import { Link, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Button, Input } from 'antd';
import { useRegister } from '@/features/auth/hooks/use-register';
import { useAuthStore } from '@/features/auth/stores/auth-store';
import { registerSchema, type RegisterSchema } from '@/features/auth/schemas/auth.schema';

export function RegisterPage() {
  const { t } = useTranslation(['common', 'auth']);
  const registerMutation = useRegister();
  const { isAuthenticated } = useAuthStore();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      phone: '',
      password: '',
      address: '',
      addressDetails: '',
      area: '',
    },
  });

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="page-enter mx-auto w-full max-w-lg space-y-6 rounded-3xl border bg-card/70 p-6 md:p-8">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-semibold">{t('auth:create_account')}</h1>
        <p className="text-sm text-muted-foreground">{t('auth:register_description')}</p>
      </div>

      <form
        className="space-y-3"
        onSubmit={handleSubmit((values) =>
          registerMutation.mutate({
            ...values,
            addressDetails: values.addressDetails || undefined,
            area: values.area || undefined,
          })
        )}
        noValidate
      >
        <div className="space-y-1">
          <label htmlFor="register-name" className="text-sm font-medium">
            {t('auth:name')}
          </label>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="register-name"
                autoComplete="name"
                size="large"
                status={errors.name ? 'error' : undefined}
                className="!h-11 !rounded-xl"
              />
            )}
          />
          {errors.name ? <p className="text-xs text-destructive">{errors.name.message}</p> : null}
        </div>

        <div className="space-y-1">
          <label htmlFor="register-phone" className="text-sm font-medium">
            {t('auth:phone')}
          </label>
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="register-phone"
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
          <label htmlFor="register-password" className="text-sm font-medium">
            {t('auth:password')}
          </label>
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <Input.Password
                {...field}
                id="register-password"
                autoComplete="new-password"
                size="large"
                status={errors.password ? 'error' : undefined}
                className="!h-11 !rounded-xl"
              />
            )}
          />
          {errors.password ? <p className="text-xs text-destructive">{errors.password.message}</p> : null}
        </div>

        <div className="space-y-1">
          <label htmlFor="register-address" className="text-sm font-medium">
            {t('auth:address')}
          </label>
          <Controller
            name="address"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="register-address"
                autoComplete="street-address"
                size="large"
                status={errors.address ? 'error' : undefined}
                className="!h-11 !rounded-xl"
              />
            )}
          />
          {errors.address ? <p className="text-xs text-destructive">{errors.address.message}</p> : null}
        </div>

        <div className="space-y-1">
          <label htmlFor="register-address-details" className="text-sm font-medium">
            {t('auth:address_details')}
          </label>
          <Controller
            name="addressDetails"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="register-address-details"
                size="large"
                status={errors.addressDetails ? 'error' : undefined}
                className="!h-11 !rounded-xl"
              />
            )}
          />
          {errors.addressDetails ? <p className="text-xs text-destructive">{errors.addressDetails.message}</p> : null}
        </div>

        <div className="space-y-1">
          <label htmlFor="register-area" className="text-sm font-medium">
            {t('auth:area')}
          </label>
          <Controller
            name="area"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="register-area"
                size="large"
                status={errors.area ? 'error' : undefined}
                className="!h-11 !rounded-xl"
              />
            )}
          />
          {errors.area ? <p className="text-xs text-destructive">{errors.area.message}</p> : null}
        </div>

        <Button
          htmlType="submit"
          type="primary"
          block
          loading={registerMutation.isPending}
          className="!h-11 !rounded-xl !text-sm !font-semibold"
        >
          {registerMutation.isPending ? t('common:loading') : t('auth:register_button')}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        {t('auth:already_have_account')}{' '}
        <Link to="/login" className="font-medium text-primary hover:underline">
          {t('common:login')}
        </Link>
      </p>
    </div>
  );
}
