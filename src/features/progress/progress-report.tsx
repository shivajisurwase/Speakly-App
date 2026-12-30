'use client';

import { CircleCheck, Flame, GraduationCap, Trophy } from 'lucide-react';
import { AppLink } from '@/components/common/AppLink';
import { useTranslation } from 'react-i18next';
import { Meter, Panel, Section } from '@/components/learning/bits';
import { ProgressCard } from '@/components/learning/cards';
import { buttonVariants } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { QUIZ_TYPES, type QuizType } from '@/features/quiz/generate';
import { useAppSelector } from '@/store/hooks';
import { useSettings } from '@/store/settings-store';
import {
  countStreak, dayKey, selectActivity, selectAverageScore, selectCompletedLessons, selectIsReady, selectLearnedWords,
  selectQuizResults,
} from '@/store/slices/progress-slice';

type ProgressReportProps = { categories: { id: string; name: string; wordIds: string[] }[]; totalLessons: number };

const lastSevenDays = () =>
  Array.from({ length: 7 }, (_, i) => {
    const day = new Date();
    day.setDate(day.getDate() - 6 + i);
    return day;
  });

export function ProgressReport({ categories, totalLessons }: ProgressReportProps) {
  const { t } = useTranslation('Progress');
  const { t: tHome } = useTranslation('Home');
  const { t: tCategories } = useTranslation('Categories');
  const { t: tQuiz } = useTranslation('Quiz');
  const isReady = useAppSelector(selectIsReady);
  const learned = useAppSelector(selectLearnedWords);
  const completed = useAppSelector(selectCompletedLessons);
  const activity = useAppSelector(selectActivity);
  const goal = useSettings((state) => state.dailyGoal);
  const results = useAppSelector(selectQuizResults);
  const averageScore = useAppSelector(selectAverageScore);

  if (!isReady) return <Skeleton className="h-96" />;

  const learnedSet = new Set(learned);
  const days = lastSevenDays().map((date) => ({
    key: dayKey(date),
    short: date.toLocaleDateString('en', { weekday: 'short' }),
    long: date.toLocaleDateString('en', { weekday: 'long', day: 'numeric', month: 'long' }),
    total: activity[dayKey(date)] ?? 0,
  }));
  const highest = Math.max(goal, ...days.map((day) => day.total));
  const quizName = (kind: string) => ((QUIZ_TYPES as readonly string[]).includes(kind) ? tQuiz(`type.${kind as QuizType}.name`) : t('practice'));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <ProgressCard icon={Flame} label={tHome('streak')} value={countStreak(activity)} />
        <ProgressCard icon={CircleCheck} label={tHome('learnedWords')} value={learned.length} />
        <ProgressCard icon={GraduationCap} label={tHome('lessonsDone')} value={`${completed.length}/${totalLessons}`} />
        <ProgressCard icon={Trophy} label={tHome('quizScore')} value={averageScore === null ? tHome('noScore') : `${averageScore}%`} />
      </div>

      <Section title={t('week')}>
        <Panel>
          <ul className="grid grid-cols-7 gap-2">
            {days.map((day) => (
              <li key={day.key} className="flex flex-col items-center gap-1.5">
                <span className="sr-only">{t('weekLabel', { day: day.long, total: day.total })}</span>
                <span aria-hidden className="text-caption tabular-nums text-ink">{day.total}</span>
                <span aria-hidden className="flex h-28 w-full max-w-10 items-end overflow-hidden rounded-xs bg-surface-sunken">
                  <span className="w-full rounded-xs bg-primary" style={{ height: `${(day.total / highest) * 100}%` }} />
                </span>
                <span aria-hidden className="text-caption text-ink-muted">{day.short}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </Section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section title={t('byCategory')}>
          <Panel>
            <ul className="space-y-4">
              {categories.map(({ id, name, wordIds }) => {
                const done = wordIds.filter((wordId) => learnedSet.has(wordId)).length;
                return (
                  <li key={id} className="space-y-1.5">
                    <p className="flex justify-between gap-2 text-body-sm">
                      <span className="text-ink">{name}</span>
                      <span className="shrink-0 text-ink-muted">{tCategories('learnedOf', { done, total: wordIds.length })}</span>
                    </p>
                    <Meter value={done / wordIds.length} label={name} />
                  </li>
                );
              })}
            </ul>
          </Panel>
        </Section>

        <Section title={t('quizHistory')}>
          <Panel>
            {results.length === 0 ? (
              <div className="space-y-3 py-4 text-center">
                <p className="text-body-sm text-ink-secondary">{t('noQuizzes')}</p>
                <AppLink href="/quiz" className={buttonVariants({ size: 'sm' })}>{t('takeQuiz')}</AppLink>
              </div>
            ) : (
              <ul className="divide-y">
                {results.slice(0, 10).map((result) => (
                  <li key={`${result.at}-${result.kind}`} className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                    <span className="min-w-0">
                      <span className="block truncate text-label text-ink">{quizName(result.kind)}</span>
                      <span className="text-caption text-ink-muted">{new Date(result.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </span>
                    <span className="shrink-0 text-label-lg tabular-nums text-ink">{result.score}/{result.total}</span>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </Section>
      </div>
    </div>
  );
}
