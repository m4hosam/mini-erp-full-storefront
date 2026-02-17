import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/components/layout/page-header';
import { useStoreCategories } from '@/features/store/hooks/use-store-categories';
import { useStoreProducts } from '@/features/store/hooks/use-store-products';
import { ProductCard } from '@/features/store/components/product-card';
import { localizeText } from '@/lib/i18n/localize';
import { LoadingState } from '@/components/common/loading-state';
import { EmptyState } from '@/components/common/empty-state';

const SORT_OPTIONS = [
  { value: 'createdAt-DESC', key: 'common:sort_newest' },
  { value: 'salePrice-ASC', key: 'common:sort_price_low' },
  { value: 'salePrice-DESC', key: 'common:sort_price_high' },
];

export function CatalogPage() {
  const { t, i18n } = useTranslation(['common', 'store']);
  const [searchParams, setSearchParams] = useSearchParams();
  const debounceRef = useRef<number | null>(null);

  const page = Number(searchParams.get('page') || 1);
  const categoryId = searchParams.get('categoryId');
  const search = searchParams.get('search') || '';
  const sortBy = searchParams.get('sortBy') || 'createdAt';
  const sortOrder = searchParams.get('sortOrder') || 'DESC';
  const [searchInput, setSearchInput] = useState(search);

  const { data: categories } = useStoreCategories();
  const { data, isLoading, isError, refetch } = useStoreProducts({
    page,
    limit: 12,
    categoryId: categoryId ? Number(categoryId) : undefined,
    search: search || undefined,
    sortBy,
    sortOrder,
  });

  const selectedSort = useMemo(() => `${sortBy}-${sortOrder}`, [sortBy, sortOrder]);

  const updateParams = (next: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams);

    Object.entries(next).forEach(([key, value]) => {
      if (!value) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    if (next.search !== undefined || next.categoryId !== undefined || next.sortBy !== undefined || next.sortOrder !== undefined) {
      params.set('page', '1');
    }

    setSearchParams(params);
  };

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        window.clearTimeout(debounceRef.current);
      }
    };
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader title={t('store:catalog_title')} description={t('store:catalog_subtitle')} />

      <section className="rounded-3xl border bg-card/50 p-4 md:p-5">
        <div className="grid gap-3 md:grid-cols-4">
          <label htmlFor="catalog-search" className="sr-only">
            {t('common:search')}
          </label>
          <input
            id="catalog-search"
            value={searchInput}
            onChange={(e) => {
              const nextValue = e.target.value;
              setSearchInput(nextValue);

              if (debounceRef.current) {
                window.clearTimeout(debounceRef.current);
              }

              debounceRef.current = window.setTimeout(() => {
                updateParams({ search: nextValue || undefined });
              }, 350);
            }}
            placeholder={t('common:search_placeholder')}
            aria-label={t('common:search')}
            className="h-11 rounded-xl border bg-background px-3 text-sm outline-none ring-primary/30 transition focus:ring"
          />

          <label htmlFor="catalog-category" className="sr-only">
            {t('common:categories')}
          </label>
          <select
            id="catalog-category"
            value={categoryId || ''}
            onChange={(e) => updateParams({ categoryId: e.target.value || undefined })}
            aria-label={t('common:categories')}
            className="h-11 rounded-xl border bg-background px-3 text-sm outline-none ring-primary/30 transition focus:ring"
          >
            <option value="">{t('common:categories')}</option>
            {(categories || []).map((category) => (
              <option value={String(category.id)} key={category.id}>
                {localizeText(category.nameEn, category.nameAr, i18n.language)}
              </option>
            ))}
          </select>

          <label htmlFor="catalog-sort" className="sr-only">
            {t('common:sort')}
          </label>
          <select
            id="catalog-sort"
            value={selectedSort}
            onChange={(e) => {
              const [nextSortBy, nextSortOrder] = e.target.value.split('-');
              updateParams({ sortBy: nextSortBy, sortOrder: nextSortOrder });
            }}
            aria-label={t('common:sort')}
            className="h-11 rounded-xl border bg-background px-3 text-sm outline-none ring-primary/30 transition focus:ring"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {t(option.key)}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setSearchInput('');
              setSearchParams(new URLSearchParams());
            }}
            className="h-11 rounded-xl border px-3 text-sm font-medium transition hover:bg-muted"
          >
            {t('common:reset_filters')}
          </button>
        </div>
      </section>

      {isLoading ? <LoadingState label={t('common:loading')} /> : null}

      {!isLoading && isError ? (
        <EmptyState
          title={t('errors.generic.title', { ns: 'common' })}
          description={t('errors.generic.message', { ns: 'common' })}
          action={
            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            >
              {t('common:try_again')}
            </button>
          }
        />
      ) : null}

      {!isLoading && !isError && (data?.items?.length || 0) === 0 ? (
        <EmptyState title={t('common:empty')} description={t('common:cart_empty_desc')} />
      ) : null}

      {!isLoading && !isError && (data?.items?.length || 0) > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {data?.items?.map((product, index) => (
            <div key={product.id} className="animate-fade-up" style={{ animationDelay: `${index * 50}ms` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : null}

      {data?.meta ? (
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card/30 p-4">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {data.meta.total} {t('common:items')}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={data.meta.page <= 1}
              onClick={() => updateParams({ page: String(data.meta.page - 1) })}
              className="rounded-lg border px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              {t('common:page_prev')}
            </button>
            <span className="text-sm font-medium">
              {data.meta.page} / {data.meta.totalPages}
            </span>
            <button
              type="button"
              disabled={data.meta.page >= data.meta.totalPages}
              onClick={() => updateParams({ page: String(data.meta.page + 1) })}
              className="rounded-lg border px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              {t('common:page_next')}
            </button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
