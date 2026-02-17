import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { useCart } from '@/features/cart/stores/use-cart';
import { formatCurrency } from '@/lib/utils';
import { toLocale } from '@/lib/i18n/localize';
import { EmptyState } from '@/components/common/empty-state';
import { useCheckoutPreview } from '@/features/checkout/hooks/use-checkout-preview';
import { useCheckout } from '@/features/checkout/hooks/use-checkout';
import { useSimpleErrorHandler } from '@/hooks/use-error-handler';
import { useAuthStore } from '@/features/auth/stores/auth-store';
import { useAddresses } from '@/features/addresses/hooks/use-addresses';

export function CheckoutPage() {
  const { t, i18n } = useTranslation(['common', 'store']);
  const locale = toLocale(i18n.language);
  const { items, subtotal, clearCart, updateQuantity, removeItem } = useCart();
  const { user, isAuthenticated } = useAuthStore();
  const { data: savedAddresses = [], isLoading: isLoadingAddresses } = useAddresses({
    enabled: isAuthenticated,
  });
  const showError = useSimpleErrorHandler();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [addressDetails, setAddressDetails] = useState('');
  const [area, setArea] = useState('');
  const [notes, setNotes] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [selectedAddressId, setSelectedAddressId] = useState<number | ''>('');

  const previewMutation = useCheckoutPreview();
  const checkoutMutation = useCheckout();

  const checkoutItems = useMemo(
    () => items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
    [items]
  );

  const previewTotal = previewMutation.data?.totalAmount;
  const previewDiscount = previewMutation.data?.discount;
  const selectedAddress = useMemo(
    () => savedAddresses.find((entry) => entry.id === selectedAddressId),
    [savedAddresses, selectedAddressId]
  );
  const resolvedAddress = selectedAddress?.address ?? address;
  const resolvedAddressDetails = selectedAddress?.addressDetails ?? addressDetails;
  const resolvedArea = selectedAddress?.area ?? area;
  const resolvedName = name || user?.name || '';
  const resolvedPhone = phone || user?.phone || '';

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
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold">{t('common:checkout')}</h1>
        <p className="text-sm text-muted-foreground">{t('common:checkout_description')}</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_420px]">
        <section className="space-y-4 rounded-3xl border bg-card/60 p-5">
          {items.map((item) => (
            <article key={item.productId} className="flex items-center gap-3 rounded-2xl border bg-background/70 p-3">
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
            onSubmit={(event) => {
              event.preventDefault();
              checkoutMutation.mutate(
                {
                  name: resolvedName,
                  phone: resolvedPhone,
                  addressId: selectedAddressId || undefined,
                  address: selectedAddressId ? undefined : resolvedAddress,
                  addressDetails: selectedAddressId ? undefined : resolvedAddressDetails || undefined,
                  area: selectedAddressId ? undefined : resolvedArea || undefined,
                  notes: notes || undefined,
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
            }}
          >
            <div className="space-y-1">
              <label htmlFor="checkout-name" className="text-sm font-medium">
                {t('common:name')}
              </label>
              <input
                id="checkout-name"
                required={!user?.name}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={user?.name || t('common:name')}
                autoComplete="name"
                className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="checkout-phone" className="text-sm font-medium">
                {t('common:phone')}
              </label>
              <input
                id="checkout-phone"
                required={!user?.phone}
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={user?.phone || t('common:phone')}
                autoComplete="tel"
                className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
              />
            </div>
            {isAuthenticated ? (
              <div className="space-y-1">
                <label htmlFor="checkout-saved-address" className="text-xs font-medium text-muted-foreground">
                  {t('common:saved_addresses')}
                </label>
                <select
                  id="checkout-saved-address"
                  value={selectedAddressId ? String(selectedAddressId) : ''}
                  onChange={(e) => {
                    const nextValue = e.target.value;
                    if (!nextValue) {
                      setSelectedAddressId('');
                      return;
                    }
                    setSelectedAddressId(Number(nextValue));
                  }}
                  disabled={isLoadingAddresses}
                  className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
                >
                  <option value="">
                    {isLoadingAddresses ? t('common:loading') : t('common:use_new_address')}
                  </option>
                  {savedAddresses.map((savedAddress) => (
                    <option key={savedAddress.id} value={savedAddress.id}>
                      {savedAddress.address}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}
            <div className="space-y-1">
              <label htmlFor="checkout-address" className="text-sm font-medium">
                {t('common:address')}
              </label>
              <input
                id="checkout-address"
                required={!selectedAddressId}
                value={resolvedAddress}
                onChange={(e) => setAddress(e.target.value)}
                disabled={!!selectedAddressId}
                placeholder={t('common:address')}
                autoComplete="street-address"
                className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="checkout-address-details" className="text-sm font-medium">
                {t('common:address_details')}
              </label>
              <input
                id="checkout-address-details"
                value={resolvedAddressDetails}
                onChange={(e) => setAddressDetails(e.target.value)}
                disabled={!!selectedAddressId}
                placeholder={t('common:address_details')}
                className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="checkout-area" className="text-sm font-medium">
                {t('common:area')}
              </label>
              <input
                id="checkout-area"
                value={resolvedArea}
                onChange={(e) => setArea(e.target.value)}
                disabled={!!selectedAddressId}
                placeholder={t('common:area')}
                className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="checkout-notes" className="text-sm font-medium">
                {t('common:notes')}
              </label>
              <textarea
                id="checkout-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t('common:notes')}
                className="w-full rounded-xl border bg-background p-3 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="checkout-coupon" className="text-sm font-medium">
                {t('common:coupon_code')}
              </label>
              <input
                id="checkout-coupon"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder={t('common:coupon_code')}
                className="h-11 w-full rounded-xl border bg-background px-3 text-sm"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                previewMutation.mutate(
                  {
                    phone: resolvedPhone,
                    couponCode: couponCode || undefined,
                    items: checkoutItems,
                  },
                  {
                    onError: (error) => showError(error),
                  }
                )
              }
              disabled={!resolvedPhone || previewMutation.isPending}
              className="inline-flex h-11 w-full items-center justify-center rounded-xl border text-sm font-medium"
            >
              {previewMutation.isPending ? t('common:loading') : t('common:preview_order')}
            </button>

            <button
              type="submit"
              disabled={checkoutMutation.isPending}
              className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-70"
            >
              {checkoutMutation.isPending ? t('common:loading') : t('common:place_order')}
            </button>
          </form>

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
        </aside>
      </div>
    </div>
  );
}
