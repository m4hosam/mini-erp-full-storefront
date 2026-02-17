import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { PageHeader } from '@/components/layout/page-header';
import {
  useAddresses,
  useCreateAddress,
  useDeleteAddress,
  useUpdateAddress,
  useSetDefaultAddress,
} from '@/features/addresses/hooks/use-addresses';
import { LoadingState } from '@/components/common/loading-state';
import { EmptyState } from '@/components/common/empty-state';
import { useSimpleErrorHandler } from '@/hooks/use-error-handler';

export function MyAddressesPage() {
  const { t } = useTranslation(['common', 'store']);
  const { data, isLoading } = useAddresses();
  const createAddress = useCreateAddress();
  const deleteAddress = useDeleteAddress();
  const updateAddress = useUpdateAddress();
  const setDefaultAddress = useSetDefaultAddress();
  const showError = useSimpleErrorHandler();

  const [address, setAddress] = useState('');
  const [addressDetails, setAddressDetails] = useState('');
  const [area, setArea] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editAddress, setEditAddress] = useState('');
  const [editAddressDetails, setEditAddressDetails] = useState('');
  const [editArea, setEditArea] = useState('');

  if (isLoading) {
    return <LoadingState label={t('common:loading')} />;
  }

  const addresses = data || [];

  return (
    <div className="space-y-6">
      <PageHeader title={t('store:addresses_title')} description={t('store:addresses_subtitle')} />

      <section className="rounded-2xl border bg-card/60 p-4">
        <form
          className="grid gap-3 md:grid-cols-4"
          onSubmit={(e) => {
            e.preventDefault();
            createAddress.mutate(
              {
                address,
                addressDetails: addressDetails || undefined,
                area: area || undefined,
              },
              {
                onSuccess: () => {
                  setAddress('');
                  setAddressDetails('');
                  setArea('');
                  toast.success(t('common:address_added'));
                },
                onError: (error) => showError(error),
              }
            );
          }}
        >
          <input
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder={t('common:address')}
            className="h-11 rounded-xl border bg-background px-3 text-sm"
          />
          <input
            value={addressDetails}
            onChange={(e) => setAddressDetails(e.target.value)}
            placeholder={t('common:address_details')}
            className="h-11 rounded-xl border bg-background px-3 text-sm"
          />
          <input
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder={t('common:area')}
            className="h-11 rounded-xl border bg-background px-3 text-sm"
          />
          <button
            type="submit"
            disabled={createAddress.isPending}
            className="h-11 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground"
          >
            {createAddress.isPending ? t('common:loading') : t('common:save')}
          </button>
        </form>
      </section>

      {addresses.length === 0 ? (
        <EmptyState title={t('common:empty')} description={t('store:addresses_subtitle')} />
      ) : (
        <div className="space-y-3">
          {addresses.map((item) => (
            <article key={item.id} className="rounded-2xl border bg-card/50 p-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-medium">{item.address}</p>
                    <p className="text-sm text-muted-foreground">
                      {[item.addressDetails, item.area].filter(Boolean).join(' - ')}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(item.id);
                        setEditAddress(item.address);
                        setEditAddressDetails(item.addressDetails || '');
                        setEditArea(item.area || '');
                      }}
                      className="rounded-lg border px-3 py-1.5 text-xs"
                    >
                      {t('common:edit')}
                    </button>
                    {!item.isDefault ? (
                      <button
                        type="button"
                        onClick={() =>
                          setDefaultAddress.mutate(item.id, {
                            onError: (error) => showError(error),
                          })
                        }
                        className="rounded-lg border px-3 py-1.5 text-xs"
                      >
                        {t('common:set_default')}
                      </button>
                    ) : (
                      <span className="rounded-lg border bg-primary/10 px-3 py-1.5 text-xs text-primary">{t('common:default')}</span>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        deleteAddress.mutate(item.id, {
                          onError: (error) => showError(error),
                        })
                      }
                      className="rounded-lg border px-3 py-1.5 text-xs"
                    >
                      {t('common:delete')}
                    </button>
                  </div>
                </div>

                {editingId === item.id ? (
                  <form
                    className="grid gap-2 rounded-xl border bg-background/70 p-3 md:grid-cols-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      updateAddress.mutate(
                        {
                          id: item.id,
                          payload: {
                            address: editAddress,
                            addressDetails: editAddressDetails || undefined,
                            area: editArea || undefined,
                          },
                        },
                        {
                          onSuccess: () => {
                            setEditingId(null);
                            toast.success(t('common:address_updated'));
                          },
                          onError: (error) => showError(error),
                        }
                      );
                    }}
                  >
                    <input
                      required
                      value={editAddress}
                      onChange={(e) => setEditAddress(e.target.value)}
                      className="h-10 rounded-lg border bg-background px-3 text-sm"
                    />
                    <input
                      value={editAddressDetails}
                      onChange={(e) => setEditAddressDetails(e.target.value)}
                      className="h-10 rounded-lg border bg-background px-3 text-sm"
                    />
                    <input
                      value={editArea}
                      onChange={(e) => setEditArea(e.target.value)}
                      className="h-10 rounded-lg border bg-background px-3 text-sm"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        disabled={updateAddress.isPending}
                        className="flex-1 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground"
                      >
                        {updateAddress.isPending ? t('common:loading') : t('common:update')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="flex-1 rounded-lg border px-3 py-2 text-xs font-medium"
                      >
                        {t('common:cancel')}
                      </button>
                    </div>
                  </form>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
