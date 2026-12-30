'use client';

import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import type { Level } from '@/types/learning';

const COLOURS: Record<Level, string> = {
  beginner: 'bg-success-tint text-success-text',
  intermediate: 'bg-brand-blue-tint text-brand-blue-text',
  advanced: 'bg-warning-tint text-warning-text',
};

export const TAG_CLASS = 'inline-flex shrink-0 items-center rounded-pill px-2.5 py-0.5 text-caption';

export function LevelBadge({ level }: { level: Level }) {
  const { t } = useTranslation('Shared');
  return <span className={cn(TAG_CLASS, COLOURS[level])}>{t(`level.${level}`)}</span>;
}
