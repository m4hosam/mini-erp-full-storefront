import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useStoreCategories } from '@/features/store/hooks/use-store-categories';
import { useStoreProducts } from '@/features/store/hooks/use-store-products';
import { ProductCard } from '@/features/store/components/product-card';
import { localizeText } from '@/lib/i18n/localize';
import { ProductGridSkeleton } from '@/components/common/skeletons';

export function HomePage() {
  const { t, i18n } = useTranslation(['common', 'store']);
  const { data: categories, isLoading: loadingCategories } = useStoreCategories();
  const { data: products, isLoading: loadingProducts } = useStoreProducts({
    page: 1,
    limit: 8,
    sortBy: 'createdAt',
    sortOrder: 'DESC',
  });

  return (
    <div className="page-enter space-y-10">
      <section className="hero-shell animate-fade-up rounded-[2rem] border p-8 md:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <p className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-medium tracking-[0.14em] text-primary">
              {t('common:storefront_name')}
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">{t('common:hero_title')}</h1>
            <p className="max-w-2xl text-base text-muted-foreground md:text-lg">{t('common:hero_subtitle')}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="hover-lift inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:brightness-110"
              >
                {t('common:hero_cta_shop')}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/track-order"
                className="hover-lift inline-flex items-center gap-2 rounded-xl border bg-background/50 px-5 py-3 text-sm font-semibold transition hover:bg-muted"
              >
                {t('common:hero_cta_track')}
              </Link>
            </div>
          </div>
          <div className="relative hidden min-h-[260px] rounded-3xl border bg-card/70 p-6 backdrop-blur-md lg:block">
            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -left-10 -bottom-10 h-36 w-36 rounded-full bg-sky-500/20 blur-3xl" />
            <div className="relative space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{t('store:shop_by_category')}</p>
              <div className="grid gap-3">
                {loadingCategories
                  ? Array.from({ length: 4 }).map((_, index) => <div key={index} className="skeleton h-[46px] rounded-xl" />)
                  : (categories || []).slice(0, 4).map((category) => (
                      <Link
                        key={category.id}
                        to={`/shop?categoryId=${category.id}`}
                        className="rounded-xl border bg-background/70 px-4 py-3 text-sm font-medium transition hover:border-primary/40 hover:bg-muted"
                      >
                        {localizeText(category.nameEn, category.nameAr, i18n.language)}
                      </Link>
                    ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">{t('common:featured_products')}</h2>
          <Link to="/shop" className="text-sm font-medium text-primary hover:underline">
            {t('common:view_all')}
          </Link>
        </div>

        {loadingProducts ? (
          <ProductGridSkeleton count={8} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {(products?.items || []).map((product, index) => (
              <div key={product.id} className="animate-fade-up" style={{ animationDelay: `${index * 80}ms` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
