import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Marathi text: `lang` gives it the right font and voice in screen readers. */
export function Mr({ children, className, as: Tag = 'span' }: { children: ReactNode; className?: string; as?: 'span' | 'p' | 'div' }) {
  return (
    <Tag lang="mr" className={className}>
      {children}
    </Tag>
  );
}

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('rounded-md border bg-card p-4 shadow-sm sm:p-5', className)}>{children}</div>;
}

export function Section({ title, action, children, className }: { title: ReactNode; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn('space-y-3', className)}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-label-lg text-ink">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

/** Card grid used by every list: as many columns as fit, from one on phones to five or more on very wide screens. */
export const CARD_GRID = 'grid gap-3 grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))]';

/** Sections of text: two columns on wide screens, so the page is filled and lines stay short enough to read. */
export const COLUMNS = '-mb-6 gap-6 xl:columns-2 [&>*]:mb-6 [&>*]:break-inside-avoid';

export function Meter({ value, label, className }: { value: number; label: string; className?: string }) {
  const percent = Math.round(Math.min(Math.max(value, 0), 1) * 100);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn('h-2 w-full overflow-hidden rounded-pill bg-surface-sunken', className)}
    >
      <div className="h-full rounded-pill bg-primary transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${percent}%` }} />
    </div>
  );
}
