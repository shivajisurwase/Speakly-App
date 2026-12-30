'use client';

import { Bug } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useAppSelector } from '@/store/hooks';
import { selectIsDevMode } from '@/store/slices/app-settings-slice';
import type { AuthUser } from '@/types/auth';

const BUTTON_CLASS =
  'flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground';

/** Shown while Developer Mode is on (Settings). */
export function DevTools({ user }: { user: AuthUser }) {
  const { t } = useTranslation('Layout');
  const isDevMode = useAppSelector(selectIsDevMode);

  if (!isDevMode) return null;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button aria-label={t('userDetails')} className={BUTTON_CLASS}>
            <Bug className="h-3.5 w-3.5" />
          </button>
        </TooltipTrigger>
        <TooltipContent align="end" className="max-w-xs border bg-popover text-popover-foreground shadow-md">
          <div className="space-y-1">
            <p className="text-xs font-semibold">{t('userDetailsTitle')}</p>
            <dl className="space-y-0.5">
              {Object.entries(user).map(([key, value]) => (
                <div key={key} className="flex items-start justify-between gap-3 text-[11px]">
                  <dt className="shrink-0 text-muted-foreground">{key}</dt>
                  <dd className="break-all text-right font-mono">{value || '—'}</dd>
                </div>
              ))}
            </dl>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
