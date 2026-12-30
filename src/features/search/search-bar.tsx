'use client';

import { Search } from 'lucide-react';
import type { Route } from 'next';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState, useTransition } from 'react';
import { useTranslation } from 'react-i18next';
import { NavigationBar } from '@/components/common/AppLink';
import { loadPrepared } from './search';
import { SearchDialog } from './search-dialog';

/** Loads the texts as soon as the pointer or focus is on the search. The dialog reports a failure, and tries again. */
const warmUp = () => void loadPrepared().catch(() => {});

/** Opens the global search. Also opens with Ctrl+K, ⌘K or "/". */
export function SearchBar() {
  const { t } = useTranslation('Search');
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isOpening, startOpening] = useTransition();
  const openPage = useCallback(
    (href: Route) => {
      setOpen(false);
      startOpening(() => router.push(href));
    },
    [router]
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const isTyping = event.target instanceof HTMLElement && event.target.matches('input, textarea, select, [contenteditable]');
      const isShortcut = ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') || (event.key === '/' && !isTyping);
      if (!isShortcut) return;
      event.preventDefault();
      setOpen(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        onPointerEnter={warmUp}
        onFocus={warmUp}
        className="flex h-10 w-full min-w-0 max-w-xl items-center gap-2.5 rounded-pill border bg-surface-sunken/60 px-4 text-left text-body-sm text-ink-muted transition-colors hover:border-primary/40 focus-visible:shadow-focus focus-visible:outline-none"
      >
        <Search size={17} className="shrink-0" aria-hidden />
        <span className="min-w-0 flex-1 truncate">{t('open')}</span>
        <kbd className="hidden rounded-xs border bg-card px-1.5 py-0.5 font-sans text-[11px] font-medium lg:inline-block">Ctrl K</kbd>
      </button>
      <SearchDialog open={open} onOpenChange={setOpen} onPick={openPage} />
      {isOpening && <NavigationBar />}
    </>
  );
}
