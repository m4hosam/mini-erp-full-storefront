import { useTranslation } from 'react-i18next';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Button, Input } from 'antd';
import { PageHeader } from '@/components/layout/page-header';
import { useTrackOrder } from '@/features/store/hooks/use-track-order';
import { useSimpleErrorHandler } from '@/hooks/use-error-handler';
import { trackOrderSchema, type TrackOrderSchema } from '@/features/store/schemas/track-order.schema';
import { TrackOrderResultSkeleton } from '@/components/common/skeletons';

export function TrackOrderPage() {
  const { t } = useTranslation(['common', 'store']);
  const trackMutation = useTrackOrder();
  const showError = useSimpleErrorHandler();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TrackOrderSchema>({
    resolver: zodResolver(trackOrderSchema),
    defaultValues: {
      orderNumber: '',
      phone: '',
    },
  });

  const tracked = trackMutation.data;

  return (
    <div className="page-enter space-y-6">
      <PageHeader title={t('store:track_title')} description={t('store:track_subtitle')} />

      <section className="grid gap-6 lg:grid-cols-[420px_1fr]">
        <form
          onSubmit={handleSubmit((values) =>
            trackMutation.mutate(values, {
              onError: (error) => showError(error),
            })
          )}
          className="space-y-4 rounded-3xl border bg-card/60 p-5"
          noValidate
        >
          <div className="space-y-1">
            <label htmlFor="orderNumber" className="text-sm font-medium">
              {t('common:order_number')}
            </label>
            <Controller
              name="orderNumber"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  id="orderNumber"
                  size="large"
                  status={errors.orderNumber ? 'error' : undefined}
                  className="!h-11 !rounded-xl"
                />
              )}
            />
            {errors.orderNumber ? <p className="text-xs text-destructive">{errors.orderNumber.message}</p> : null}
          </div>

          <div className="space-y-1">
            <label htmlFor="phone" className="text-sm font-medium">
              {t('common:phone')}
            </label>
            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  id="phone"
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

          <Button
            htmlType="submit"
            type="primary"
            block
            loading={trackMutation.isPending}
            className="!h-11 !rounded-xl !text-sm !font-semibold"
          >
            {trackMutation.isPending ? t('common:loading') : t('store:submit_track')}
          </Button>
        </form>

        <div className="rounded-3xl border bg-card/30 p-5">
          {trackMutation.isPending ? (
            <TrackOrderResultSkeleton />
          ) : tracked ? (
            <div className="space-y-4" role="status" aria-live="polite">
              <div className="space-y-1">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">{t('common:track_status')}</p>
                <p className="text-2xl font-semibold">{tracked.status}</p>
              </div>

              <div className="grid gap-3 rounded-2xl border bg-background/60 p-4 text-sm">
                <p>
                  <span className="text-muted-foreground">{t('common:order_number')}: </span>
                  <span className="font-medium">{tracked.orderNumber}</span>
                </p>
                <p>
                  <span className="text-muted-foreground">{t('common:created_at')}: </span>
                  <span className="font-medium">{new Date(tracked.createdAt).toLocaleString()}</span>
                </p>
              </div>

              <ul className="space-y-2">
                {tracked.items.map((item, idx) => (
                  <li key={`${item.productName}-${idx}`} className="flex items-center justify-between rounded-xl border bg-background/70 px-3 py-2 text-sm">
                    <span className="font-medium">{item.productName}</span>
                    <span className="text-muted-foreground">
                      {item.quantity} {item.unit || ''}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="flex min-h-[240px] items-center justify-center text-center text-sm text-muted-foreground">
              {t('store:track_subtitle')}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
