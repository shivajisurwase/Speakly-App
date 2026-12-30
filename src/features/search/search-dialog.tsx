'use client';

import { BookOpen, Clock, MessageSquareText, Search, SearchX, X, type LucideIcon } from 'lucide-react';
import type { Route } from 'next';
import { memo, useCallback, useEffect, useId, useMemo, useRef, useState, useTransition, type KeyboardEvent, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/common/EmptyState';
import { InlineSpinner } from '@/components/common/Spinner';
import { Mr } from '@/components/learning/bits';
import { Dialog, DialogOverlay, DialogPortal, DialogTitle } from '@/components/ui/dialog';
import { useDebouncedText } from '@/hooks/use-debounced-text';
import { useJson } from '@/hooks/use-json';
import { cn } from '@/lib/utils';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { searchForgotten, searchRemembered, searchesCleared, selectRecentSearches } from '@/store/slices/progress-slice';
import type { SearchEntry } from '@/types/summaries';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { entryHref, highlight, loadPrepared, searchIndex, suggest, type FoundKind } from './search';

const ICONS: Record<FoundKind, LucideIcon> = { word: BookOpen, sentence: MessageSquareText };
const EXAMPLES = ['improve', 'सुधारणे', 'closure', 'मी ऑफिसला जात आहे', 'borrow', 'उशीर'];
const PER_GROUP = 6;
const MORE = 30;

function Highlight({ text, query }: { text: string; query: string }) {
  return highlight(text, query).map((part, i) =>
    part.match ? (
      <mark key={i} className="rounded-[3px] bg-brand-teal-tint text-brand-teal-text">
        {part.text}
      </mark>
    ) : (
      <span key={i}>{part.text}</span>
    )
  );
}

const CHIP = 'inline-flex min-h-9 items-center rounded-pill border bg-card px-3 text-label text-ink-secondary transition-colors hover:border-primary/40 hover:text-ink';
const HEADING = 'text-overline uppercase text-ink-muted';

type SearchDialogProps = { open: boolean; onOpenChange: (open: boolean) => void; onPick: (href: Route) => void };

/** Searches the words and sentences, in English and Marathi. Full screen on phones, a panel on larger screens. */
export function SearchDialog({ open, onOpenChange, onPick }: SearchDialogProps) {
  const { t } = useTranslation('Search');
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-overlay flex flex-col bg-card outline-none sm:inset-x-0 sm:bottom-auto sm:top-[8vh] sm:mx-auto sm:max-h-[80vh] sm:w-[calc(100%-3rem)] sm:max-w-2xl sm:rounded-md sm:border sm:shadow-lg"
        >
          <DialogTitle className="sr-only">{t('title')}</DialogTitle>
          <SearchPanel onPick={onPick} />
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}

type OptionProps = {
  id: string;
  at: number;
  entry: SearchEntry;
  kind: FoundKind;
  term: string;
  isActive: boolean;
  onActive: (at: number) => void;
  onOpen: (entry: SearchEntry, term: string) => void;
};

/** Memoised: moving through the results only draws the two that change. */
const Option = memo(function Option({ id, at, entry, kind, term, isActive, onActive, onOpen }: OptionProps) {
  const Icon = ICONS[kind];
  return (
    <div
      id={id}
      role="option"
      aria-selected={isActive}
      onMouseMove={() => !isActive && onActive(at)}
      onClick={() => onOpen(entry, term)}
      className={cn('flex cursor-pointer items-center gap-3 rounded-sm px-2 py-2.5', isActive && 'bg-accent')}
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-xs bg-surface-sunken text-ink-secondary">
        <Icon size={18} aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 text-label text-ink">
          <Highlight text={entry.en} query={term} />
        </span>
        <Mr className="line-clamp-1 text-body-sm text-ink-secondary">
          <Highlight text={entry.mr} query={term} />
        </Mr>
      </span>
      <span className="hidden max-w-36 shrink-0 truncate text-caption capitalize text-ink-muted sm:block">{entry.note}</span>
    </div>
  );
});

function SearchPanel({ onPick }: { onPick: (href: Route) => void }) {
  const { t } = useTranslation('Search');
  const { t: tCommon } = useTranslation('Common');
  const dispatch = useAppDispatch();
  const recent = useAppSelector(selectRecentSearches);
  const { data: index, failed, retry } = useJson(loadPrepared);

  const { text: query, settled, setText: setQuery } = useDebouncedText(200);
  const [limits, setLimits] = useState<Partial<Record<FoundKind, number>>>({});
  const [isAdding, startAdding] = useTransition();
  const [active, setActive] = useState(0);
  const term = settled.trim();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const groups = useMemo(() => (index ? searchIndex(index, term) : []), [index, term]);
  const suggestions = useMemo(() => (index ? suggest(index, term) : []), [index, term]);
  const total = groups.reduce((sum, group) => sum + group.entries.length, 0);
  const visible = groups.map((group) => ({ ...group, shown: group.entries.slice(0, limits[group.kind] ?? PER_GROUP) }));
  const flat = visible.flatMap((group) => group.shown);

  const search = (value: string, now = false) => {
    setQuery(value, now);
    setLimits({});
    setActive(0);
    listRef.current?.scrollTo(0, 0);
  };
  const pick = (value: string) => {
    search(value, true);
    inputRef.current?.focus();
  };
  const open = useCallback(
    (entry: SearchEntry, searched: string) => {
      dispatch(searchRemembered(searched));
      onPick(entryHref(entry) as Route);
    },
    [dispatch, onPick]
  );

  // Keeps the option chosen with the arrow keys in view.
  useEffect(() => {
    if (active > 0) document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [active, listId]);

  const onKeyDown = (event: KeyboardEvent) => {
    // Enter also confirms a word in Marathi keyboards; that one isn't for us.
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Enter' && index && query.trim() !== term) {
      // Enter right after typing: the list still shows the text before, so search for the new one now.
      event.preventDefault();
      const best = searchIndex(index, query)[0]?.entries[0];
      if (best) open(best, query);
      return;
    }
    if (!flat.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((at) => (at + (event.key === 'ArrowDown' ? 1 : -1) + flat.length) % flat.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      open(flat[active] ?? flat[0], term);
    }
  };

  let body: ReactNode;
  if (failed) {
    body = <EmptyState icon={SearchX} title={tCommon('loadFailed')} action={{ label: tCommon('retry'), onClick: retry }} />;
  } else if (!term) {
    body = (
      <div className="space-y-6 p-4">
        {recent.length > 0 && (
          <section>
            <div className="flex items-center justify-between">
              <h3 className={HEADING}>{t('recent')}</h3>
              <button type="button" onClick={() => dispatch(searchesCleared())} className="min-h-8 rounded-xs px-1 text-label text-brand-teal-text hover:underline">
                {t('clearRecent')}
              </button>
            </div>
            <ul>
              {recent.map((value) => (
                <li key={value} className="flex items-center">
                  <button type="button" onClick={() => pick(value)} className="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-xs text-left text-body text-ink hover:text-brand-teal-text">
                    <Clock size={18} className="shrink-0 text-ink-muted" aria-hidden />
                    <span className="truncate">{value}</span>
                  </button>
                  <button type="button" aria-label={t('forget', { term: value })} onClick={() => dispatch(searchForgotten(value))} className="grid size-10 place-items-center rounded-pill text-ink-muted hover:text-ink">
                    <X size={16} aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section>
          <h3 className={HEADING}>{t('try')}</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {EXAMPLES.map((value) => (
              <button key={value} type="button" onClick={() => pick(value)} className={CHIP}>
                {value}
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  } else if (!index) {
    body = (
      <div className="py-10">
        <InlineSpinner label={t('loading')} />
      </div>
    );
  } else if (!total) {
    body = <EmptyState icon={SearchX} title={t('emptyTitle', { term })} description={t('emptyText')} />;
  } else {
    body = (
      <>
        {suggestions.length > 0 && (
          <div role="group" aria-label={t('suggestions')} className="scrollbar-none flex gap-2 overflow-x-auto border-b px-4 py-2.5">
            {suggestions.map((value) => (
              <button key={value} type="button" onClick={() => pick(value)} className={cn(CHIP, 'shrink-0')}>
                {value}
              </button>
            ))}
          </div>
        )}
        <div className="p-2">
          {visible.map(({ kind, entries, shown }, groupIndex) => {
            const first = visible.slice(0, groupIndex).reduce((sum, group) => sum + group.shown.length, 0);
            const headingId = `${listId}-${kind}`;
            return (
              <div key={kind} className="pb-2">
                <p id={headingId} className={cn(HEADING, 'px-2 pb-1 pt-2')}>
                  {t(`kind.${kind}`)} · {entries.length}
                </p>
                <div id={`${headingId}-list`} role="listbox" aria-labelledby={headingId}>
                  {shown.map((entry, i) => {
                    const at = first + i;
                    return <Option key={entry.id} id={`${listId}-${at}`} at={at} entry={entry} kind={kind} term={term} isActive={at === active} onActive={setActive} onOpen={open} />;
                  })}
                </div>
                {shown.length < entries.length && (
                  <button
                    type="button"
                    aria-busy={isAdding}
                    onClick={() => startAdding(() => setLimits({ ...limits, [kind]: shown.length + MORE }))}
                    className="min-h-9 rounded-xs px-2 text-label text-brand-teal-text hover:underline"
                  >
                    {t('more', { total: entries.length - shown.length })}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </>
    );
  }

  return (
    <>
      <div className="flex items-center gap-1 border-b py-2 pl-4 pr-2">
        <Search size={20} className="shrink-0 text-ink-muted" aria-hidden />
        <input
          ref={inputRef}
          type="text"
          enterKeyHint="search"
          value={query}
          placeholder={t('placeholder')}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          role="combobox"
          aria-label={t('title')}
          aria-expanded={flat.length > 0}
          aria-controls={visible.map(({ kind }) => `${listId}-${kind}-list`).join(' ') || undefined}
          aria-autocomplete="list"
          aria-activedescendant={flat.length ? `${listId}-${active}` : undefined}
          onChange={(event) => search(event.target.value)}
          onKeyDown={onKeyDown}
          className="h-11 min-w-0 flex-1 bg-transparent px-2 text-body text-ink outline-none placeholder:text-ink-muted"
        />
        {query && (
          <button type="button" onClick={() => pick('')} aria-label={t('clear')} className="min-h-10 rounded-xs px-2 text-label text-brand-teal-text">
            {tCommon('clear')}
          </button>
        )}
        <DialogPrimitive.Close aria-label={t('close')} className="grid size-10 shrink-0 place-items-center rounded-pill text-ink-muted hover:bg-accent hover:text-ink">
          <X size={20} aria-hidden />
        </DialogPrimitive.Close>
      </div>
      <p role="status" className="sr-only">
        {term && index ? t('results', { total }) : ''}
      </p>
      <div ref={listRef} className="thin-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {body}
      </div>
      <p className="hidden border-t px-4 py-2 text-caption text-ink-muted sm:block">{t('hint')}</p>
    </>
  );
}
