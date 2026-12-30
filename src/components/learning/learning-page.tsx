import { ChevronRight } from 'lucide-react';
import type { Route } from 'next';
import { AppLink } from '@/components/common/AppLink';
import { createElement, type ReactNode } from 'react';
import { getMenuIcon } from '@/config/menu-icons';
import { getT } from '@/lib/i18n/server';
import { cn } from '@/lib/utils';
import { BackButton } from './back-button';
import { Mr } from './bits';

type LearningPageProps = {
  /** The sidebar entry this page belongs to, for its icon. */
  section: string;
  title: string;
  titleMr?: string;
  /** Shown on the start page, where the others have the breadcrumb. */
  description?: string;
  /** The pages above this one, without Home. */
  parents?: { href: Route; label: string }[];
  /** The page shows its own h1, so the header names the section instead. */
  hideTitle?: boolean;
  /** The start page: nothing to go back to. */
  isHome?: boolean;
  children: ReactNode;
};

/** The frame of every page: a header with Back and breadcrumb that stays in view, and the scrolling content below it. */
export async function LearningPage({ section, title, titleMr, description, parents = [], hideTitle, isHome, children }: LearningPageProps) {
  const t = await getT('Common');
  const crumbs = [{ href: '/dashboard' as Route, label: t('home') }, ...parents];

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      {/* Same padding and scrollbar gutter as the scroll area, so both line up. */}
      <div className="thin-scrollbar shrink-0 overflow-hidden px-3 pb-1 pt-2 [scrollbar-gutter:stable] sm:px-6 sm:pt-3">
        <div className="flex items-center gap-3 rounded-md border border-border/60 bg-card px-3 py-2 shadow-sm sm:px-4">
          <div className="hidden size-9 shrink-0 place-items-center rounded-sm bg-primary/10 text-primary ring-1 ring-primary/20 sm:grid">
            {createElement(getMenuIcon(section, ''), { size: 18, 'aria-hidden': true })}
          </div>
          <div className="min-w-0 flex-1">
            {hideTitle ? (
              <p className="truncate text-label-lg text-ink">{parents[0]?.label}</p>
            ) : (
              <h1 className="flex items-baseline gap-x-2 text-label-lg text-ink">
                <span className="truncate">{title}</span>
                {titleMr && <Mr className="truncate text-body-sm font-normal text-ink-muted">{titleMr}</Mr>}
              </h1>
            )}
            {isHome ? (
              <p className="truncate text-caption text-ink-secondary">{description}</p>
            ) : (
              <nav aria-label={t('breadcrumb')}>
                <ol className="flex items-center gap-1 text-caption text-ink-secondary">
                  {crumbs.map(({ href, label }, i) => (
                    // Phones show Home and the section only, so the names fit.
                    <li key={href} className={cn('flex shrink-0 items-center gap-1', i > 1 && 'max-sm:hidden')}>
                      <AppLink href={href} className="rounded-xs py-0.5 hover:text-brand-teal-text hover:underline">
                        {label}
                      </AppLink>
                      <ChevronRight size={12} className="shrink-0 text-ink-muted" aria-hidden />
                    </li>
                  ))}
                  <li aria-current="page" className="min-w-0 truncate font-medium text-ink">
                    {title}
                  </li>
                </ol>
              </nav>
            )}
          </div>
          {!isHome && <BackButton parent={crumbs[crumbs.length - 1].href} label={t('goBack')} />}
        </div>
      </div>
      <div className="thin-scrollbar relative min-h-0 flex-1 overflow-y-auto [scrollbar-gutter:stable]">
        <div className="space-y-6 px-3 pb-10 pt-3 sm:px-6 sm:pt-4">
          {children}
        </div>
      </div>
    </main>
  );
}
