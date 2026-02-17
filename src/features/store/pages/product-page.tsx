import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { useStoreProduct } from '@/features/store/hooks/use-store-product';
import { localizeText, toLocale } from '@/lib/i18n/localize';
import { formatCurrency } from '@/lib/utils';
import { LoadingState } from '@/components/common/loading-state';
import { useCart } from '@/features/cart/stores/use-cart';
import { EmptyState } from '@/components/common/empty-state';

export function ProductPage() {
  const { t, i18n } = useTranslation(['common', 'store']);
  const { id } = useParams();
  const { data: product, isLoading, isError } = useStoreProduct(id);
  const { addItem } = useCart();

  if (isLoading) {
    return <LoadingState label={t('common:loading')} />;
  }

  if (isError || !product) {
    return <EmptyState title={t('errors.NOT_FOUND.title', { ns: 'common' })} description={t('errors.NOT_FOUND.message', { ns: 'common' })} />;
  }

  const title = localizeText(product.nameEn, product.nameAr, i18n.language);
  const description = localizeText(product.descriptionEn || '', product.descriptionAr || '', i18n.language);
  const locale = toLocale(i18n.language);

  return (
    <div className="space-y-6">
      <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />
        {t('common:continue_shopping')}
      </Link>

      <article className="grid gap-8 rounded-[2rem] border bg-card/60 p-6 lg:grid-cols-[1.1fr_1fr] lg:p-10">
        <div className="overflow-hidden rounded-3xl border bg-muted/30">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={title} className="h-full w-full object-cover" />
          ) : (
            <div className="flex min-h-[380px] items-center justify-center text-muted-foreground">{title}</div>
          )}
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {product.category ? localizeText(product.category.nameEn, product.category.nameAr, i18n.language) : ''}
            </p>
            <h1 className="text-3xl font-bold">{title}</h1>
            <p className="text-xl font-semibold text-primary">{formatCurrency(product.salePrice, locale)}</p>
            {description ? <p className="text-sm leading-relaxed text-muted-foreground">{description}</p> : null}
          </div>

          <dl className="grid grid-cols-2 gap-3 rounded-2xl border bg-background/70 p-4 text-sm">
            <div>
              <dt className="text-muted-foreground">{t('common:status')}</dt>
              <dd className="font-medium">{product.isLowStock ? t('common:low_stock') : t('common:in_stock')}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{t('common:unit')}</dt>
              <dd className="font-medium">{product.unit || '-'}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{t('common:shelf_life')}</dt>
              <dd className="font-medium">{product.shelfLifeDays ? `${product.shelfLifeDays} ${t('common:days')}` : '-'}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{t('common:storage')}</dt>
              <dd className="font-medium">{product.requiresColdStorage ? t('common:storage_cold') : t('common:storage_regular')}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() =>
              addItem({
                productId: product.id,
                nameEn: product.nameEn,
                nameAr: product.nameAr,
                price: product.salePrice,
                imageUrl: product.imageUrl,
                unit: product.unit,
              })
            }
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground transition hover:brightness-110"
          >
            <ShoppingCart className="h-4 w-4" />
            {t('common:add_to_cart')}
          </button>
        </div>
      </article>
    </div>
  );
}
