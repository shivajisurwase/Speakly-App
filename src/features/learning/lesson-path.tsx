'use client';

import { GraduationCap } from 'lucide-react';
import { useDeferredValue } from 'react';
import { useTranslation } from 'react-i18next';
import { CARD_GRID, Meter, Section } from '@/components/learning/bits';
import { RowCard } from '@/components/learning/cards';
import { cn } from '@/lib/utils';
import { useAppSelector } from '@/store/hooks';
import { useSettings } from '@/store/settings-store';
import { selectCompletedLessons } from '@/store/slices/progress-slice';
import type { Level } from '@/types/learning';
import { lessonKey, type LessonSummary } from './lesson-summary';

const LEVELS: Level[] = ['beginner', 'intermediate', 'advanced'];

export function LevelPicker() {
  const { t } = useTranslation('Learn');
  const { t: tShared } = useTranslation('Shared');
  const level = useSettings((state) => state.level);
  const setLevel = useSettings((state) => state.setLevel);

  return (
    <div role="radiogroup" aria-label={t('yourLevel')} className="grid gap-2 sm:grid-cols-3 sm:gap-3">
      {LEVELS.map((value) => (
        <label
          key={value}
          className={cn(
            'flex cursor-pointer items-center gap-3 rounded-md border-2 bg-card p-3 transition-colors has-[:focus-visible]:shadow-focus sm:p-4',
            value === level ? 'border-primary bg-accent' : 'hover:border-primary/40'
          )}
        >
          <input type="radio" name="level" value={value} checked={value === level} onChange={() => setLevel(value)} className="size-4 shrink-0 accent-[var(--selected)]" />
          <span className="min-w-0">
            <span className="block text-label-lg text-ink">
              {tShared(`level.${value}`)} <span lang="mr" className="text-body-sm font-normal text-ink-muted">{tShared(`levelMr.${value}`)}</span>
            </span>
            <span className="block text-caption font-normal text-ink-secondary">{t(`levelText.${value}`)}</span>
          </span>
        </label>
      ))}
    </div>
  );
}

/** The level picker and the lessons of the chosen level. */
export function LessonPath({ lessons }: { lessons: LessonSummary[] }) {
  const { t } = useTranslation('Learn');
  // The chosen level is marked at once; its lessons follow without holding up the page.
  const level = useDeferredValue(useSettings((state) => state.level));
  const completed = useAppSelector(selectCompletedLessons);
  const current = lessons.filter((lesson) => lesson.level === level);
  const done = current.filter((lesson) => completed.includes(lessonKey(lesson.id))).length;
  const progress = t('progress', { done, total: current.length });

  return (
    <>
      <Section title={t('yourLevel')}>
        <LevelPicker />
      </Section>
      <Section title={t('lessons')} action={<span className="text-body-sm text-ink-muted">{progress}</span>}>
        <Meter value={done / current.length} label={progress} />
        <ol className={CARD_GRID}>
          {current.map((lesson, i) => (
            <li key={lesson.id} className="grid min-w-0">
              <RowCard
                href={`/learn/${lesson.id}`}
                title={lesson.title}
                titleMr={lesson.titleMr}
                text={t('lessonNumber', { number: i + 1 })}
                icon={<GraduationCap aria-hidden />}
                isDone={completed.includes(lessonKey(lesson.id))}
              />
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
