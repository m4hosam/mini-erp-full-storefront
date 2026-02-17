export function LoadingState({ label }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="skeleton-surface flex min-h-[200px] items-center justify-center rounded-2xl border p-8 text-center"
    >
      <div className="w-full max-w-sm space-y-3">
        <div className="skeleton mx-auto h-8 w-8 rounded-full" />
        <div className="skeleton mx-auto h-3 w-28 rounded-full" />
        <p className="text-sm text-muted-foreground">{label || 'Loading...'}</p>
      </div>
    </div>
  );
}
