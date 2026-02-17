import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/layout/page-header';
import { useMyOrders } from '@/features/orders/hooks/use-my-orders';
import { LoadingState } from '@/components/common/loading-state';
import { EmptyState } from '@/components/common/empty-state';
import { formatCurrency } from '@/lib/utils';
import { toLocale } from '@/lib/i18n/localize';

export function MyOrdersPage() {
  const { t, i18n } = useTranslation(['common', 'store']);
  const { data, isLoading } = useMyOrders({ page: 1, limit: 20, sortBy: 'createdAt' });
  const locale = toLocale(i18n.language);

  if (isLoading) {
    return <LoadingState label={t('common:loading')} />;
  }

  const orders = data?.items || [];

  return (
    <div className="space-y-6">
      <PageHeader title={t('store:order_history_title')} description={t('store:order_history_subtitle')} />

      {orders.length === 0 ? (
        <EmptyState title={t('common:empty')} description={t('store:order_history_subtitle')} />
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <article key={order.orderNumber} className="rounded-2xl border bg-card/50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold">{order.orderNumber}</p>
                <p className="text-sm text-muted-foreground">{order.status}</p>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{new Date(order.createdAt).toLocaleString()}</p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <p className="text-sm font-medium">{formatCurrency(order.totalAmount, locale)}</p>
                <Link
                  to={`/account/orders/${order.orderNumber}`}
                  className="rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-muted"
                >
                  {t('common:view')}
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
