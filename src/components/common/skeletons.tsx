interface ProductGridSkeletonProps {
  count?: number;
}

export function ProductGridSkeleton({ count = 8 }: ProductGridSkeletonProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" role="status" aria-live="polite">
      {Array.from({ length: count }).map((_, index) => (
        <article key={index} className="skeleton-surface rounded-3xl border p-4">
          <div className="skeleton mb-4 aspect-square rounded-2xl" />
          <div className="space-y-2">
            <div className="skeleton h-3 w-1/3 rounded-full" />
            <div className="skeleton h-5 w-11/12 rounded-lg" />
            <div className="skeleton h-5 w-2/3 rounded-lg" />
            <div className="flex items-center justify-between pt-1">
              <div className="skeleton h-6 w-24 rounded-lg" />
              <div className="skeleton h-6 w-16 rounded-full" />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <div className="skeleton h-9 rounded-xl" />
              <div className="skeleton h-9 rounded-xl" />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ProductDetailsSkeleton() {
  return (
    <article className="skeleton-surface grid gap-8 rounded-[2rem] border p-6 lg:grid-cols-[1.1fr_1fr] lg:p-10" role="status" aria-live="polite">
      <div className="skeleton min-h-[360px] rounded-3xl" />
      <div className="space-y-5">
        <div className="skeleton h-3 w-1/4 rounded-full" />
        <div className="skeleton h-10 w-5/6 rounded-xl" />
        <div className="skeleton h-8 w-1/3 rounded-lg" />
        <div className="space-y-2">
          <div className="skeleton h-4 w-full rounded-lg" />
          <div className="skeleton h-4 w-11/12 rounded-lg" />
          <div className="skeleton h-4 w-3/4 rounded-lg" />
        </div>
        <div className="grid grid-cols-2 gap-3 rounded-2xl border p-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="space-y-2">
              <div className="skeleton h-3 w-1/2 rounded-full" />
              <div className="skeleton h-4 w-4/5 rounded-full" />
            </div>
          ))}
        </div>
        <div className="skeleton h-12 w-full rounded-xl" />
      </div>
    </article>
  );
}

interface ListSkeletonProps {
  rows?: number;
}

export function ListSkeleton({ rows = 5 }: ListSkeletonProps) {
  return (
    <div className="space-y-3" role="status" aria-live="polite">
      {Array.from({ length: rows }).map((_, index) => (
        <article key={index} className="skeleton-surface rounded-2xl border p-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="skeleton h-5 w-2/5 rounded-lg" />
              <div className="skeleton h-5 w-20 rounded-full" />
            </div>
            <div className="skeleton h-4 w-1/3 rounded-full" />
            <div className="flex items-center justify-between gap-3 pt-1">
              <div className="skeleton h-5 w-24 rounded-lg" />
              <div className="skeleton h-8 w-28 rounded-lg" />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function OrderDetailSkeleton() {
  return (
    <div className="space-y-6" role="status" aria-live="polite">
      <div className="skeleton h-5 w-40 rounded-full" />
      <div className="flex flex-col gap-3">
        <div className="skeleton h-10 w-64 rounded-xl" />
        <div className="skeleton h-4 w-52 rounded-full" />
      </div>
      <section className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="skeleton-surface space-y-3 rounded-2xl border p-4">
          <div className="skeleton h-7 w-32 rounded-lg" />
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="skeleton h-12 w-full rounded-xl" />
          ))}
        </div>
        <aside className="skeleton-surface space-y-3 rounded-2xl border p-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex items-center justify-between gap-3">
              <div className="skeleton h-4 w-24 rounded-full" />
              <div className="skeleton h-4 w-20 rounded-full" />
            </div>
          ))}
        </aside>
      </section>
    </div>
  );
}

export function TrackOrderResultSkeleton() {
  return (
    <div className="space-y-4" role="status" aria-live="polite">
      <div className="space-y-2">
        <div className="skeleton h-3 w-24 rounded-full" />
        <div className="skeleton h-9 w-40 rounded-xl" />
      </div>

      <div className="skeleton-surface space-y-3 rounded-2xl border p-4">
        <div className="skeleton h-4 w-3/4 rounded-full" />
        <div className="skeleton h-4 w-2/3 rounded-full" />
      </div>

      <div className="space-y-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="skeleton h-11 w-full rounded-xl" />
        ))}
      </div>
    </div>
  );
}

export function CheckoutSummarySkeleton() {
  return (
    <div className="space-y-2 rounded-2xl border bg-background/70 p-4 text-sm" role="status" aria-live="polite">
      <div className="flex items-center justify-between">
        <div className="skeleton h-4 w-20 rounded-full" />
        <div className="skeleton h-4 w-16 rounded-full" />
      </div>
      <div className="flex items-center justify-between">
        <div className="skeleton h-4 w-20 rounded-full" />
        <div className="skeleton h-4 w-16 rounded-full" />
      </div>
      <div className="flex items-center justify-between border-t pt-2">
        <div className="skeleton h-5 w-14 rounded-full" />
        <div className="skeleton h-5 w-20 rounded-full" />
      </div>
    </div>
  );
}
