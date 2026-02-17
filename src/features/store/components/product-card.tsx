import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useQueryClient } from '@tanstack/react-query';
import { localizeText, toLocale } from '@/lib/i18n/localize';
import { formatCurrency } from '@/lib/utils';
import type { StoreProductSummary } from '@/features/store/types/store.types';
import { useCart } from '@/features/cart/stores/use-cart';
import { StatusPill } from '@/components/common/status-pill';
import { queryKeys } from '@/lib/query/query-keys';
import { storeApi } from '@/features/store/api/store-api';

interface ProductCardProps {
  product: StoreProductSummary;
}

export const ProductCard = memo(function ProductCard({ product }: ProductCardProps) {
  const { t, i18n } = useTranslation(['common', 'store']);
  const { addItem } = useCart();
  const queryClient = useQueryClient();
  const locale = toLocale(i18n.language);

  const productName = localizeText(product.nameEn, product.nameAr, i18n.language);
  const categoryName = product.category
    ? localizeText(product.category.nameEn, product.category.nameAr, i18n.language)
    : '';
  const prefetchProduct = () => {
    queryClient.prefetchQuery({
      queryKey: queryKeys.storeProducts.detail(product.id),
      queryFn: () => storeApi.getProductById(product.id),
      staleTime: 60 * 1000,
    });
  };

  return (
    <article
      onMouseEnter={prefetchProduct}
      onFocusCapture={prefetchProduct}
      className="group subtle-grid relative overflow-hidden rounded-3xl border bg-card/80 p-4 backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative mb-4 aspect-square overflow-hidden rounded-2xl bg-muted/30">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={productName}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">{productName}</div>
        )}
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">{categoryName}</p>
        <h3 className="line-clamp-2 min-h-[3.2rem] text-base font-semibold">{productName}</h3>

        <div className="flex items-center justify-between gap-2">
          <p className="text-lg font-semibold text-primary">{formatCurrency(product.salePrice, locale)}</p>
          {product.isLowStock ? <StatusPill label={t('common:low_stock')} tone="warning" /> : null}
        </div>

        <div className="flex items-center gap-2 pt-2">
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
            aria-label={`${t('common:add_to_cart')}: ${productName}`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition hover:brightness-105"
          >
            <ShoppingCart className="h-4 w-4" />
            {t('common:add_to_cart')}
          </button>
          <Link
            to={`/products/${product.id}`}
            aria-label={`${t('store:view_product')}: ${productName}`}
            className="inline-flex flex-1 items-center justify-center rounded-xl border px-3 py-2 text-sm font-medium transition hover:bg-muted"
          >
            {t('store:view_product')}
          </Link>
        </div>
      </div>
    </article>
  );
});
