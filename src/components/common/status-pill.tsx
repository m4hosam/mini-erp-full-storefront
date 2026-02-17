import { cn } from '@/lib/utils';

interface StatusPillProps {
  label: string;
  tone?: 'default' | 'success' | 'warning' | 'danger';
}

export function StatusPill({ label, tone = 'default' }: StatusPillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium',
        tone === 'success' && 'border-emerald-300/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
        tone === 'warning' && 'border-amber-300/60 bg-amber-500/10 text-amber-700 dark:text-amber-300',
        tone === 'danger' && 'border-rose-300/60 bg-rose-500/10 text-rose-700 dark:text-rose-300',
        tone === 'default' && 'border-border bg-muted/40 text-muted-foreground'
      )}
    >
      {label}
    </span>
  );
}
