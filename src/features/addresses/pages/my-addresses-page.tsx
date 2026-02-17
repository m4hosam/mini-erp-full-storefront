import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Button, Input } from 'antd';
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
import { addressSchema, type AddressFormSchema } from '@/features/addresses/schemas/address.schema';

export function MyAddressesPage() {
  const { t } = useTranslation(['common', 'store']);
  const { data, isLoading } = useAddresses();
  const createAddress = useCreateAddress();
  const deleteAddress = useDeleteAddress();
  const updateAddress = useUpdateAddress();
  const setDefaultAddress = useSetDefaultAddress();
  const showError = useSimpleErrorHandler();

  const [editingId, setEditingId] = useState<number | null>(null);

  const {
    control: createControl,
    handleSubmit: handleCreateSubmit,
    reset: resetCreateForm,
    formState: { errors: createErrors },
  } = useForm<AddressFormSchema>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      address: '',
      addressDetails: '',
      area: '',
    },
  });

  const {
    control: editControl,
    handleSubmit: handleEditSubmit,
    reset: resetEditForm,
    formState: { errors: editErrors },
  } = useForm<AddressFormSchema>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      address: '',
      addressDetails: '',
      area: '',
    },
  });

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
          onSubmit={handleCreateSubmit((values) => {
            createAddress.mutate(
              {
                address: values.address,
                addressDetails: values.addressDetails || undefined,
                area: values.area || undefined,
              },
              {
                onSuccess: () => {
                  resetCreateForm();
                  toast.success(t('common:address_added'));
                },
                onError: (error) => showError(error),
              }
            );
          })}
          noValidate
        >
          <div className="space-y-1 md:col-span-1">
            <Controller
              name="address"
              control={createControl}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder={t('common:address')}
                  size="large"
                  status={createErrors.address ? 'error' : undefined}
                  className="!h-11 !rounded-xl"
                />
              )}
            />
            {createErrors.address ? <p className="text-xs text-destructive">{createErrors.address.message}</p> : null}
          </div>

          <div className="space-y-1 md:col-span-1">
            <Controller
              name="addressDetails"
              control={createControl}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder={t('common:address_details')}
                  size="large"
                  status={createErrors.addressDetails ? 'error' : undefined}
                  className="!h-11 !rounded-xl"
                />
              )}
            />
            {createErrors.addressDetails ? <p className="text-xs text-destructive">{createErrors.addressDetails.message}</p> : null}
          </div>

          <div className="space-y-1 md:col-span-1">
            <Controller
              name="area"
              control={createControl}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder={t('common:area')}
                  size="large"
                  status={createErrors.area ? 'error' : undefined}
                  className="!h-11 !rounded-xl"
                />
              )}
            />
            {createErrors.area ? <p className="text-xs text-destructive">{createErrors.area.message}</p> : null}
          </div>

          <Button
            htmlType="submit"
            type="primary"
            loading={createAddress.isPending}
            className="!h-11 !rounded-xl !text-sm !font-medium"
          >
            {createAddress.isPending ? t('common:loading') : t('common:save')}
          </Button>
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
                    <Button
                      type="default"
                      onClick={() => {
                        setEditingId(item.id);
                        resetEditForm({
                          address: item.address,
                          addressDetails: item.addressDetails || '',
                          area: item.area || '',
                        });
                      }}
                      className="!rounded-lg !px-3 !py-1.5 !text-xs"
                    >
                      {t('common:edit')}
                    </Button>

                    {!item.isDefault ? (
                      <Button
                        type="default"
                        onClick={() =>
                          setDefaultAddress.mutate(item.id, {
                            onError: (error) => showError(error),
                          })
                        }
                        className="!rounded-lg !px-3 !py-1.5 !text-xs"
                      >
                        {t('common:set_default')}
                      </Button>
                    ) : (
                      <span className="rounded-lg border bg-primary/10 px-3 py-1.5 text-xs text-primary">{t('common:default')}</span>
                    )}

                    <Button
                      type="default"
                      onClick={() =>
                        deleteAddress.mutate(item.id, {
                          onError: (error) => showError(error),
                        })
                      }
                      className="!rounded-lg !px-3 !py-1.5 !text-xs"
                    >
                      {t('common:delete')}
                    </Button>
                  </div>
                </div>

                {editingId === item.id ? (
                  <form
                    className="grid gap-2 rounded-xl border bg-background/70 p-3 md:grid-cols-4"
                    onSubmit={handleEditSubmit((values) => {
                      updateAddress.mutate(
                        {
                          id: item.id,
                          payload: {
                            address: values.address,
                            addressDetails: values.addressDetails || undefined,
                            area: values.area || undefined,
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
                    })}
                    noValidate
                  >
                    <div className="space-y-1">
                      <Controller
                        name="address"
                        control={editControl}
                        render={({ field }) => (
                          <Input
                            {...field}
                            size="large"
                            status={editErrors.address ? 'error' : undefined}
                            className="!h-10 !rounded-lg"
                          />
                        )}
                      />
                      {editErrors.address ? <p className="text-xs text-destructive">{editErrors.address.message}</p> : null}
                    </div>

                    <div className="space-y-1">
                      <Controller
                        name="addressDetails"
                        control={editControl}
                        render={({ field }) => (
                          <Input
                            {...field}
                            size="large"
                            status={editErrors.addressDetails ? 'error' : undefined}
                            className="!h-10 !rounded-lg"
                          />
                        )}
                      />
                      {editErrors.addressDetails ? <p className="text-xs text-destructive">{editErrors.addressDetails.message}</p> : null}
                    </div>

                    <div className="space-y-1">
                      <Controller
                        name="area"
                        control={editControl}
                        render={({ field }) => (
                          <Input
                            {...field}
                            size="large"
                            status={editErrors.area ? 'error' : undefined}
                            className="!h-10 !rounded-lg"
                          />
                        )}
                      />
                      {editErrors.area ? <p className="text-xs text-destructive">{editErrors.area.message}</p> : null}
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        htmlType="submit"
                        type="primary"
                        loading={updateAddress.isPending}
                        className="!flex-1 !rounded-lg !px-3 !py-2 !text-xs !font-medium"
                      >
                        {updateAddress.isPending ? t('common:loading') : t('common:update')}
                      </Button>

                      <Button
                        type="default"
                        onClick={() => setEditingId(null)}
                        className="!flex-1 !rounded-lg !px-3 !py-2 !text-xs !font-medium"
                      >
                        {t('common:cancel')}
                      </Button>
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
