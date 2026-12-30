'use client';

import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SearchDialog } from './search-dialog';

/** Opens the global search. Also opens with Ctrl+K, ⌘K or "/". */
export function SearchBar() {
  const { t } = useTranslation('Search');
  const [open, setOpen] = useState(false);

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
        className="flex h-10 w-full min-w-0 max-w-xl items-center gap-2.5 rounded-pill border bg-surface-sunken/60 px-4 text-left text-body-sm text-ink-muted transition-colors hover:border-primary/40 focus-visible:shadow-focus focus-visible:outline-none"
      >
        <Search size={17} className="shrink-0" aria-hidden />
        <span className="min-w-0 flex-1 truncate">{t('open')}</span>
        <kbd className="hidden rounded-xs border bg-card px-1.5 py-0.5 font-sans text-[11px] font-medium lg:inline-block">Ctrl K</kbd>
      </button>
      <SearchDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
