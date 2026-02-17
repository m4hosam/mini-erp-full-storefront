import { LoaderCircle } from 'lucide-react';

export function LoadingState({ label }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[200px] items-center justify-center rounded-2xl border bg-card/60 p-8 text-center"
    >
      <div className="space-y-3">
        <LoaderCircle className="mx-auto h-8 w-8 animate-spin text-primary" aria-hidden="true" />
        <p className="text-sm text-muted-foreground">{label || 'Loading...'}</p>
      </div>
    </div>
  );
}
