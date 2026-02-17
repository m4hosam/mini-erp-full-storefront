import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useRegister } from '@/features/auth/hooks/use-register';
import { useAuthStore } from '@/features/auth/stores/auth-store';

export function RegisterPage() {
  const { t } = useTranslation(['common', 'auth']);
  const registerMutation = useRegister();
  const { isAuthenticated } = useAuthStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [addressDetails, setAddressDetails] = useState('');
  const [area, setArea] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="mx-auto w-full max-w-lg space-y-6 rounded-3xl border bg-card/70 p-6 md:p-8">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-semibold">{t('auth:create_account')}</h1>
        <p className="text-sm text-muted-foreground">{t('auth:register_description')}</p>
      </div>

      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          registerMutation.mutate({
            name,
            phone,
            password,
            address,
            addressDetails: addressDetails || undefined,
            area: area || undefined,
          });
        }}
      >
        <div className="space-y-1">
          <label htmlFor="register-name" className="text-sm font-medium">
            {t('auth:name')}
          </label>
          <input
            id="register-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="register-phone" className="text-sm font-medium">
            {t('auth:phone')}
          </label>
          <input
            id="register-phone"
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
          <label htmlFor="register-password" className="text-sm font-medium">
            {t('auth:password')}
          </label>
          <input
            id="register-password"
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="register-address" className="text-sm font-medium">
            {t('auth:address')}
          </label>
          <input
            id="register-address"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            autoComplete="street-address"
            className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="register-address-details" className="text-sm font-medium">
            {t('auth:address_details')}
          </label>
          <input
            id="register-address-details"
            value={addressDetails}
            onChange={(e) => setAddressDetails(e.target.value)}
            className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="register-area" className="text-sm font-medium">
            {t('auth:area')}
          </label>
          <input
            id="register-area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={registerMutation.isPending}
          className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-70"
        >
          {registerMutation.isPending ? t('common:loading') : t('auth:register_button')}
        </button>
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
