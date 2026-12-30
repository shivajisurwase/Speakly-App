'use client';

import { Bookmark, SearchX } from 'lucide-react';
import type { Route } from 'next';
import { AppLink } from '@/components/common/AppLink';
import { useDeferredValue, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/common/EmptyState';
import { InlineSpinner } from '@/components/common/Spinner';
import { CARD_GRID, Mr } from '@/components/learning/bits';
import { BookmarkButton } from '@/components/learning/bookmark-button';
import { Chips, ListFilter } from '@/components/learning/filters';
import { entryHref, loadSearchIndex, normalise } from '@/features/search/search';
import { useDebouncedText } from '@/hooks/use-debounced-text';
import { useJson } from '@/hooks/use-json';
import { useAppSelector } from '@/store/hooks';
import { savedKey, selectIsReady, selectSaved, type SavedKey, type SavedKind } from '@/store/slices/progress-slice';

const KINDS: SavedKind[] = ['word', 'sentence', 'grammar', 'interview'];

/** Saved items, newest first. Only their ids are stored; the texts come from the search index. */
export function SavedList() {
  const { t } = useTranslation('Saved');
  const { t: tCommon } = useTranslation('Common');
  const { t: tShared } = useTranslation('Shared');
  const isReady = useAppSelector(selectIsReady);
  const saved = useAppSelector(selectSaved);
  const { data: index, failed, retry } = useJson(loadSearchIndex, isReady && saved.length > 0);
  const { text, settled, setText } = useDebouncedText();
  const [kind, setKind] = useState<SavedKind | 'all'>('all');
  const shownKind = useDeferredValue(kind);
  const byKey = useMemo(() => new Map(index?.map((entry) => [savedKey(entry.k, entry.id), { entry, kind: entry.k }])), [index]);

  if (isReady && !saved.length) return <EmptyState icon={Bookmark} variant="dashed" size="lg" title={t('emptyTitle')} description={t('emptyText')} />;
  if (failed) return <EmptyState icon={SearchX} variant="dashed" title={tCommon('loadFailed')} action={{ label: tCommon('retry'), onClick: retry }} />;
  if (!index) return <InlineSpinner label={tCommon('loading')} />;

  const items = saved.flatMap((key) => byKey.get(key as SavedKey) ?? []);
  const query = normalise(settled);
  const found = items.filter(
    (item) => (shownKind === 'all' || item.kind === shownKind) && (!query || normalise(`${item.entry.en} ${item.entry.mr}`).includes(query))
  );

  return (
    <div className="space-y-4">
      <ListFilter label={t('find')} value={text} onChange={setText} />
      <Chips
        label={t('title')}
        options={[
          { value: 'all' as const, label: `${tCommon('all')} (${items.length})` },
          ...KINDS.map((value) => ({ value, label: `${t(`kind.${value}`)} (${items.filter((item) => item.kind === value).length})` })),
        ]}
        value={kind}
        onChange={setKind}
      />
      {found.length === 0 ? (
        <EmptyState icon={SearchX} variant="dashed" title={tShared('noResultsTitle')} description={tShared('noResultsText')} />
      ) : (
        <ul className={CARD_GRID}>
          {found.map(({ entry, kind: entryKind }) => (
            <li key={savedKey(entryKind, entry.id)} className="relative flex min-w-0 items-start gap-1 rounded-md border bg-card py-3 pl-4 pr-2 shadow-sm transition-colors hover:border-primary/40 has-[[data-pending]]:border-primary has-[[data-pending]]:bg-accent">
              <div className="min-w-0 flex-1">
                <AppLink href={entryHref(entry) as Route} className="text-label-lg text-ink outline-none after:absolute after:inset-0 after:rounded-md focus-visible:after:shadow-focus">
                  {entry.en}
                </AppLink>
                <Mr as="p" className="mt-0.5 text-body-sm text-ink-secondary">{entry.mr}</Mr>
                <p className="mt-1.5 text-caption text-ink-muted">{t(`kind.${entryKind}`)}</p>
              </div>
              <BookmarkButton kind={entryKind} id={entry.id} name={entry.en} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
