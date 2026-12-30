'use client';

import { Bookmark } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { savedKey, savedToggled, selectIsSaved, type SavedKind } from '@/store/slices/progress-slice';

export const ICON_BUTTON =
  'relative z-10 grid size-10 shrink-0 place-items-center rounded-pill text-ink-muted transition-colors hover:bg-accent hover:text-ink focus-visible:shadow-focus focus-visible:outline-none';

type BookmarkButtonProps = { kind: SavedKind; id: string; name: string; className?: string };

export function BookmarkButton({ kind, id, name, className }: BookmarkButtonProps) {
  const { t } = useTranslation('Shared');
  const dispatch = useAppDispatch();
  const key = savedKey(kind, id);
  const isSaved = useAppSelector((state) => selectIsSaved(state, key));

  return (
    <button
      type="button"
      aria-label={t(isSaved ? 'unsave' : 'save', { name })}
      aria-pressed={isSaved}
      onClick={() => dispatch(savedToggled(key))}
      className={cn(ICON_BUTTON, isSaved && 'text-brand-teal-text', className)}
    >
      <Bookmark size={20} fill={isSaved ? 'currentColor' : 'none'} aria-hidden />
    </button>
  );
}
