import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { Button, Input, Select } from 'antd';
import { useCart } from '@/features/cart/stores/use-cart';
import { formatCurrency } from '@/lib/utils';
import { toLocale } from '@/lib/i18n/localize';
import { EmptyState } from '@/components/common/empty-state';
import { useCheckoutPreview } from '@/features/checkout/hooks/use-checkout-preview';
import { useCheckout } from '@/features/checkout/hooks/use-checkout';
import { useSimpleErrorHandler } from '@/hooks/use-error-handler';
import { useAuthStore } from '@/features/auth/stores/auth-store';
import { useAddresses } from '@/features/addresses/hooks/use-addresses';
import { checkoutSchema, type CheckoutFormSchema } from '@/features/checkout/schemas/checkout.schema';
import { CheckoutSummarySkeleton } from '@/components/common/skeletons';

export function CheckoutPage() {
  const { t, i18n } = useTranslation(['common', 'store']);
  const locale = toLocale(i18n.language);
  const { items, subtotal, clearCart, updateQuantity, removeItem } = useCart();
  const { user, isAuthenticated } = useAuthStore();
  const { data: savedAddresses = [], isLoading: isLoadingAddresses } = useAddresses({
    enabled: isAuthenticated,
  });
  const showError = useSimpleErrorHandler();

  const previewMutation = useCheckoutPreview();
  const checkoutMutation = useCheckout();

  const {
    control,
    handleSubmit,
    getValues,
    trigger,
    formState: { errors },
  } = useForm<CheckoutFormSchema>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: user?.name ?? '',
      phone: user?.phone ?? '',
      selectedAddressId: '',
      address: '',
      addressDetails: '',
      area: '',
      notes: '',
      couponCode: '',
    },
  });

  const selectedAddressId = useWatch({ control, name: 'selectedAddressId' });
  const phone = useWatch({ control, name: 'phone' });

  const checkoutItems = useMemo(
    () => items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
    [items]
  );

  const previewTotal = previewMutation.data?.totalAmount;
  const previewDiscount = previewMutation.data?.discount;

  const selectedAddress = useMemo(
    () => savedAddresses.find((entry) => entry.id === Number(selectedAddressId)),
    [savedAddresses, selectedAddressId]
  );

  const usingSavedAddress = Boolean(selectedAddressId);

  if (items.length === 0) {
    return (
      <EmptyState
        title={t('common:cart_empty_title')}
        description={t('common:cart_empty_desc')}
        action={
          <Link to="/shop" className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
            {t('common:continue_shopping')}
          </Link>
        }
      />
    );
  }

  return (
    <div className="page-enter space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold">{t('common:checkout')}</h1>
        <p className="text-sm text-muted-foreground">{t('common:checkout_description')}</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_420px]">
        <section className="space-y-4 rounded-3xl border bg-card/60 p-5">
          {items.map((item) => (
            <article key={item.productId} className="hover-lift flex items-center gap-3 rounded-2xl border bg-background/70 p-3">
              <div className="h-16 w-16 overflow-hidden rounded-xl bg-muted/40">
                {item.imageUrl ? <img src={item.imageUrl} alt={item.nameEn} className="h-full w-full object-cover" /> : null}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{i18n.language === 'ar' ? item.nameAr || item.nameEn : item.nameEn || item.nameAr}</p>
                <p className="text-sm text-muted-foreground">{formatCurrency(item.price, locale)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                  aria-label={`${t('common:decrease_quantity')}: ${i18n.language === 'ar' ? item.nameAr || item.nameEn : item.nameEn || item.nameAr}`}
                  className="h-8 w-8 rounded-lg border"
                >
                  -
                </button>
                <span className="w-8 text-center text-sm">{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  aria-label={`${t('common:increase_quantity')}: ${i18n.language === 'ar' ? item.nameAr || item.nameEn : item.nameEn || item.nameAr}`}
                  className="h-8 w-8 rounded-lg border"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(item.productId)}
                  aria-label={`${t('common:delete')}: ${i18n.language === 'ar' ? item.nameAr || item.nameEn : item.nameEn || item.nameAr}`}
                  className="ms-2 rounded-lg border px-2 py-1 text-xs text-muted-foreground"
                >
                  {t('common:delete')}
                </button>
              </div>
            </article>
          ))}
        </section>

        <aside className="space-y-4 rounded-3xl border bg-card/60 p-5">
          <form
            className="space-y-3"
            onSubmit={handleSubmit((values) => {
              const addressId = values.selectedAddressId ? Number(values.selectedAddressId) : undefined;

              checkoutMutation.mutate(
                {
                  name: values.name,
                  phone: values.phone,
                  addressId,
                  address: addressId ? undefined : values.address,
                  addressDetails: addressId ? undefined : values.addressDetails || undefined,
                  area: addressId ? undefined : values.area || undefined,
                  notes: values.notes || undefined,
                  paymentMethod: 'CASH',
                  items: checkoutItems,
                },
                {
                  onSuccess: (result) => {
                    clearCart();
                    toast.success(t('common:checkout_success'), {
                      description: `${t('common:order_number')}: ${result.orderNumber}`,
                    });
                  },
                  onError: (error) => showError(error),
                }
              );
            })}
            noValidate
          >
            <div className="space-y-1">
              <label htmlFor="checkout-name" className="text-sm font-medium">
                {t('common:name')}
              </label>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="checkout-name"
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
              <label htmlFor="checkout-phone" className="text-sm font-medium">
                {t('common:phone')}
              </label>
              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="checkout-phone"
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

            {isAuthenticated ? (
              <div className="space-y-1">
                <label htmlFor="checkout-saved-address" className="text-xs font-medium text-muted-foreground">
                  {t('common:saved_addresses')}
                </label>
                <Controller
                  name="selectedAddressId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      id="checkout-saved-address"
                      value={field.value || undefined}
                      onChange={(value: string | undefined) => field.onChange(value || '')}
                      onBlur={field.onBlur}
                      options={savedAddresses.map((savedAddress) => ({
                        label: savedAddress.address,
                        value: String(savedAddress.id),
                      }))}
                      loading={isLoadingAddresses}
                      allowClear
                      placeholder={isLoadingAddresses ? t('common:loading') : t('common:use_new_address')}
                      className="w-full"
                      size="large"
                    />
                  )}
                />
              </div>
            ) : null}

            <div className="space-y-1">
              <label htmlFor="checkout-address" className="text-sm font-medium">
                {t('common:address')}
              </label>
              <Controller
                name="address"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="checkout-address"
                    value={selectedAddress?.address ?? field.value}
                    disabled={usingSavedAddress}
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
              <label htmlFor="checkout-address-details" className="text-sm font-medium">
                {t('common:address_details')}
              </label>
              <Controller
                name="addressDetails"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="checkout-address-details"
                    value={selectedAddress?.addressDetails ?? field.value}
                    disabled={usingSavedAddress}
                    size="large"
                    status={errors.addressDetails ? 'error' : undefined}
                    className="!h-11 !rounded-xl"
                  />
                )}
              />
              {errors.addressDetails ? <p className="text-xs text-destructive">{errors.addressDetails.message}</p> : null}
            </div>

            <div className="space-y-1">
              <label htmlFor="checkout-area" className="text-sm font-medium">
                {t('common:area')}
              </label>
              <Controller
                name="area"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="checkout-area"
                    value={selectedAddress?.area ?? field.value}
                    disabled={usingSavedAddress}
                    size="large"
                    status={errors.area ? 'error' : undefined}
                    className="!h-11 !rounded-xl"
                  />
                )}
              />
              {errors.area ? <p className="text-xs text-destructive">{errors.area.message}</p> : null}
            </div>

            <div className="space-y-1">
              <label htmlFor="checkout-notes" className="text-sm font-medium">
                {t('common:notes')}
              </label>
              <Controller
                name="notes"
                control={control}
                render={({ field }) => (
                  <Input.TextArea
                    {...field}
                    id="checkout-notes"
                    rows={3}
                    status={errors.notes ? 'error' : undefined}
                    className="!rounded-xl"
                  />
                )}
              />
              {errors.notes ? <p className="text-xs text-destructive">{errors.notes.message}</p> : null}
            </div>

            <div className="space-y-1">
              <label htmlFor="checkout-coupon" className="text-sm font-medium">
                {t('common:coupon_code')}
              </label>
              <Controller
                name="couponCode"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="checkout-coupon"
                    size="large"
                    status={errors.couponCode ? 'error' : undefined}
                    className="!h-11 !rounded-xl"
                  />
                )}
              />
              {errors.couponCode ? <p className="text-xs text-destructive">{errors.couponCode.message}</p> : null}
            </div>

            <Button
              type="default"
              block
              loading={previewMutation.isPending}
              onClick={async () => {
                const isPhoneValid = await trigger('phone');

                if (!isPhoneValid) {
                  return;
                }

                const values = getValues();

                previewMutation.mutate(
                  {
                    phone: values.phone,
                    couponCode: values.couponCode || undefined,
                    items: checkoutItems,
                  },
                  {
                    onError: (error) => showError(error),
                  }
                );
              }}
              disabled={!phone || previewMutation.isPending}
              className="!h-11 !rounded-xl !text-sm !font-medium"
            >
              {previewMutation.isPending ? t('common:loading') : t('common:preview_order')}
            </Button>

            <Button
              htmlType="submit"
              type="primary"
              block
              loading={checkoutMutation.isPending}
              className="!h-11 !rounded-xl !text-sm !font-semibold"
            >
              {checkoutMutation.isPending ? t('common:loading') : t('common:place_order')}
            </Button>
          </form>

          {previewMutation.isPending ? (
            <CheckoutSummarySkeleton />
          ) : (
            <div className="space-y-2 rounded-2xl border bg-background/70 p-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">{t('common:subtotal')}</span>
                <span className="font-medium">{formatCurrency(subtotal, locale)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">{t('common:discount')}</span>
                <span className="font-medium">-{formatCurrency(previewDiscount || 0, locale)}</span>
              </div>
              <div className="flex items-center justify-between border-t pt-2 text-base font-semibold">
                <span>{t('common:total')}</span>
                <span>{formatCurrency(previewTotal ?? subtotal, locale)}</span>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
