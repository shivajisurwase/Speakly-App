import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Route } from 'next';
import Link from 'next/link';
import { getT } from '@/lib/i18n/server';

type Target<T extends string> = { href: Route<T>; label: string };

const LINK = 'flex min-w-0 flex-1 items-center gap-2 rounded-md border bg-card p-3 shadow-sm transition-colors hover:border-primary/40 focus-visible:shadow-focus focus-visible:outline-none';

export async function PreviousNext<P extends string, N extends string>({ previous, next }: { previous: Target<P>; next: Target<N> }) {
  const t = await getT('Shared');
  return (
    <nav className="flex gap-3">
      <Link href={previous.href} className={LINK}>
        <ChevronLeft size={18} className="shrink-0 text-ink-muted" aria-hidden />
        <span className="min-w-0">
          <span className="block text-caption text-ink-muted">{t('previous')}</span>
          <span className="block truncate text-label text-ink">{previous.label}</span>
        </span>
      </Link>
      <Link href={next.href} className={`${LINK} justify-end text-right`}>
        <span className="min-w-0">
          <span className="block text-caption text-ink-muted">{t('next')}</span>
          <span className="block truncate text-label text-ink">{next.label}</span>
        </span>
        <ChevronRight size={18} className="shrink-0 text-ink-muted" aria-hidden />
      </Link>
    </nav>
  );
}
