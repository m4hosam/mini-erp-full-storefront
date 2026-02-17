import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { PageHeader } from '@/components/layout/page-header';
import { LoadingState } from '@/components/common/loading-state';
import { EmptyState } from '@/components/common/empty-state';
import { StatusPill } from '@/components/common/status-pill';
import { useMyOrder } from '@/features/orders/hooks/use-my-order';
import { formatCurrency } from '@/lib/utils';
import { toLocale } from '@/lib/i18n/localize';

export function OrderDetailPage() {
  const { t, i18n } = useTranslation(['common', 'store']);
  const { orderNumber } = useParams();
  const { data: order, isLoading } = useMyOrder(orderNumber);
  const locale = toLocale(i18n.language);

  if (isLoading) {
    return <LoadingState label={t('common:loading')} />;
  }

  if (!order) {
    return <EmptyState title={t('errors.NOT_FOUND.title', { ns: 'common' })} description={t('errors.NOT_FOUND.message', { ns: 'common' })} />;
  }

  return (
    <div className="space-y-6">
      <Link to="/account/orders" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />
        {t('store:back_to_orders')}
      </Link>

      <PageHeader
        title={t('store:order_details_title')}
        description={`${t('common:order_number')}: ${order.orderNumber}`}
        actions={<StatusPill label={order.status} tone="default" />}
      />

      <section className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-3 rounded-2xl border bg-card/50 p-4">
          <h3 className="text-lg font-semibold">{t('store:order_items')}</h3>
          <div className="space-y-2">
            {order.items.map((item, index) => (
              <article
                key={`${item.productName}-${index}`}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-background/70 px-3 py-2"
              >
                <p className="font-medium">{item.productName}</p>
                <div className="text-sm text-muted-foreground">
                  {item.quantity} {item.unit || ''}
                  {typeof item.price === 'number' ? ` • ${formatCurrency(item.price, locale)}` : ''}
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="space-y-3 rounded-2xl border bg-card/50 p-4 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">{t('common:created_at')}</span>
            <span className="font-medium">{new Date(order.createdAt).toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between gap-2 border-t pt-3 text-base">
            <span className="font-semibold">{t('common:total')}</span>
            <span className="font-semibold">{formatCurrency(order.totalAmount, locale)}</span>
          </div>
          {order.notes ? (
            <div className="border-t pt-3">
              <p className="text-muted-foreground">{t('common:notes')}</p>
              <p className="mt-1 font-medium">{order.notes}</p>
            </div>
          ) : null}
        </aside>
      </section>
    </div>
  );
}
