import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/components/layout/page-header';
import { useTrackOrder } from '@/features/store/hooks/use-track-order';
import { useSimpleErrorHandler } from '@/hooks/use-error-handler';

export function TrackOrderPage() {
  const { t } = useTranslation(['common', 'store']);
  const [orderNumber, setOrderNumber] = useState('');
  const [phone, setPhone] = useState('');
  const trackMutation = useTrackOrder();
  const showError = useSimpleErrorHandler();

  const tracked = trackMutation.data;

  return (
    <div className="space-y-6">
      <PageHeader title={t('store:track_title')} description={t('store:track_subtitle')} />

      <section className="grid gap-6 lg:grid-cols-[420px_1fr]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            trackMutation.mutate(
              { orderNumber, phone },
              {
                onError: (error) => showError(error),
              }
            );
          }}
          className="space-y-4 rounded-3xl border bg-card/60 p-5"
        >
          <div className="space-y-1">
            <label htmlFor="orderNumber" className="text-sm font-medium">
              {t('common:order_number')}
            </label>
            <input
              id="orderNumber"
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              className="h-11 w-full rounded-xl border bg-background px-3 text-sm outline-none ring-primary/30 transition focus:ring"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="phone" className="text-sm font-medium">
              {t('common:phone')}
            </label>
            <input
              id="phone"
              required
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="h-11 w-full rounded-xl border bg-background px-3 text-sm outline-none ring-primary/30 transition focus:ring"
            />
          </div>

          <button
            type="submit"
            disabled={trackMutation.isPending}
            className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-70"
          >
            {trackMutation.isPending ? t('common:loading') : t('store:submit_track')}
          </button>
        </form>

        <div className="rounded-3xl border bg-card/30 p-5">
          {tracked ? (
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
