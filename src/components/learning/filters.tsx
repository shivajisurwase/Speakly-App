'use client';

import { Search, SearchX, X } from 'lucide-react';
import { memo, useState, useTransition, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/common/EmptyState';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CARD_GRID } from './bits';

type Option<T extends string> = { value: T; label: string };

/** One choice from a few, scrolling sideways on phones. */
export function Chips<T extends string>({ label, options, value, onChange }: { label: string; options: Option<T>[]; value: T; onChange: (value: T) => void }) {
  return (
    <div role="group" aria-label={label} className="scrollbar-none -mx-3 flex gap-2 overflow-x-auto px-3 py-0.5 sm:mx-0 sm:flex-wrap sm:px-0">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={cn(
            'min-h-9 shrink-0 rounded-pill border px-3.5 text-label transition-colors focus-visible:shadow-focus focus-visible:outline-none',
            option.value === value
              ? 'border-primary bg-primary text-primary-foreground'
              : 'bg-card text-ink-secondary hover:border-primary/40 hover:text-ink'
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** Narrows down the list on the same page. The global search is in the header. */
export function ListFilter({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const { t } = useTranslation('Common');
  return (
    <div className="relative">
      <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" aria-hidden />
      <input
        type="text"
        value={value}
        aria-label={label}
        placeholder={label}
        autoComplete="off"
        onChange={(event) => onChange(event.target.value)}
        className="h-control-md w-full rounded-sm border border-border bg-card pl-10 pr-11 text-body text-ink outline-none placeholder:text-ink-muted focus:border-primary/50 focus:shadow-focus"
      />
      {value && (
        <button type="button" aria-label={t('clear')} onClick={() => onChange('')} className="absolute right-1 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-pill text-ink-muted hover:text-ink">
          <X size={18} aria-hidden />
        </button>
      )}
    </div>
  );
}

const PAGE_SIZE = 30;

type CardListProps<T> = { items: T[]; countLabel?: string; render: (item: T) => ReactNode; onReset?: () => void };

/**
 * A grid that adds more cards on request, so long lists open fast. Give it a new `key` when the filters change.
 * Memoised: with the same props, typing in the field above doesn't draw the cards again.
 */
export const CardList = memo(CardGrid) as typeof CardGrid;

function CardGrid<T extends { id: string }>({ items, countLabel, render, onReset }: CardListProps<T>) {
  const { t } = useTranslation('Common');
  const { t: tShared } = useTranslation('Shared');
  const [shown, setShown] = useState(PAGE_SIZE);
  const [isAdding, startAdding] = useTransition();
  const left = items.length - shown;

  if (items.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        variant="dashed"
        title={tShared('noResultsTitle')}
        description={tShared('noResultsText')}
        action={onReset && { label: tShared('resetFilters'), variant: 'outline', onClick: onReset }}
      />
    );
  }
  return (
    <div className="space-y-3">
      {countLabel && (
        <p role="status" className="text-body-sm text-ink-muted">
          {countLabel}
        </p>
      )}
      <ul className={CARD_GRID}>
        {items.slice(0, shown).map((item) => (
          <li key={item.id} className="grid min-w-0">
            {render(item)}
          </li>
        ))}
      </ul>
      {left > 0 && (
        <Button variant="outline" className="w-full" aria-busy={isAdding} onClick={() => startAdding(() => setShown((count) => count + PAGE_SIZE))}>
          {t('showMore', { total: left })}
        </Button>
      )}
    </div>
  );
}
