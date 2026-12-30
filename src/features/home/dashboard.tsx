'use client';

import { Bookmark, BookOpen, ChevronRight, CircleCheck, Flame, GraduationCap, Library, Target, Trophy } from 'lucide-react';
import { AppLink } from '@/components/common/AppLink';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Meter, Mr, Panel, Section } from '@/components/learning/bits';
import { BookmarkButton } from '@/components/learning/bookmark-button';
import { ProgressCard } from '@/components/learning/cards';
import { SpeakButton } from '@/components/learning/speak-button';
import { SpokenMr } from '@/components/learning/spoken-mr';
import { buttonVariants } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { lessonKey, type LessonSummary } from '@/features/learning/lesson-summary';
import { QuizSession } from '@/features/quiz/quiz-session';
import { useAppSelector } from '@/store/hooks';
import { useSettings } from '@/store/settings-store';
import {
  countStreak, dayKey, selectActivity, selectAverageScore, selectCompletedLessons, selectIsReady, selectLearnedWords,
  selectRecentWords, selectSaved,
} from '@/store/slices/progress-slice';
import type { SentenceSummary, WordSummary } from '@/types/summaries';

export type DailyWord = WordSummary & { example: { en: string; mr: string } };
type DashboardProps = {
  totalWords: number;
  /** Lessons and grammar topics that can be completed. */
  totalLessons: number;
  lessons: LessonSummary[];
  dailyWords: DailyWord[];
  dailySentences: SentenceSummary[];
};

/** The same item all day, and the next one tomorrow. */
const ofToday = <T,>(items: T[]): T => {
  const now = new Date();
  return items[Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000) % items.length];
};

const LINK = 'inline-flex min-h-8 items-center text-label text-brand-teal-text hover:underline';

export function Dashboard({ totalWords, totalLessons, lessons, dailyWords, dailySentences }: DashboardProps) {
  const { t } = useTranslation('Home');
  // Progress and today's date are only known in the browser.
  const isReady = useAppSelector(selectIsReady);
  const learned = useAppSelector(selectLearnedWords).length;
  const completed = useAppSelector(selectCompletedLessons);
  const saved = useAppSelector(selectSaved);
  const averageScore = useAppSelector(selectAverageScore);
  const activity = useAppSelector(selectActivity);
  const goal = useSettings((state) => state.dailyGoal);

  if (!isReady) return <DashboardSkeleton />;

  const today = activity[dayKey()] ?? 0;
  const overall = learned + completed.length;
  const overallTotal = totalWords + totalLessons;

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <Panel className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-pill bg-warning-tint text-warning-text">
            <Flame size={26} aria-hidden />
          </span>
          <div>
            <p className="text-heading-2 text-ink">{t('streakDays', { count: countStreak(activity) })}</p>
            <p className="text-body-sm text-ink-secondary">{t('streak')}</p>
          </div>
        </Panel>
        <Panel className="space-y-2">
          <p className="flex items-center gap-2 text-label text-ink">
            <Target size={18} className="text-brand-teal-text" aria-hidden />
            {t('goal')}
            <span className="ml-auto font-normal text-ink-secondary">{t('goalText', { done: today, goal })}</span>
          </p>
          <Meter value={today / goal} label={t('goal')} />
          <p className="text-caption text-ink-muted">{t(today >= goal ? 'goalDone' : 'goalHint')}</p>
        </Panel>
      </div>

      <NextLesson lessons={lessons} completed={completed} />

      <div className="grid gap-3 lg:grid-cols-2">
        <WordOfDay word={ofToday(dailyWords)} />
        <SentenceOfDay sentence={ofToday(dailySentences)} />
      </div>

      <Section title={t('quiz')} action={<AppLink href="/quiz" className={LINK}>{t('allQuizzes')}</AppLink>}>
        <QuizSession type="mixed" />
      </Section>

      <Section title={t('overall')} action={<AppLink href="/progress" className={LINK}>{t('seeAll')}</AppLink>}>
        <Panel className="space-y-2">
          <p className="flex items-baseline justify-between text-body-sm text-ink-secondary">
            {t('overallText', { done: overall, total: overallTotal })}
            <span className="text-heading-3 text-ink">{Math.round((overall / overallTotal) * 100)}%</span>
          </p>
          <Meter value={overall / overallTotal} label={t('overall')} />
        </Panel>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          <ProgressCard icon={Library} label={t('totalWords')} value={totalWords} />
          <ProgressCard icon={CircleCheck} label={t('learnedWords')} value={learned} />
          <ProgressCard icon={Bookmark} label={t('savedWords')} value={saved.filter((key) => key.startsWith('word:')).length} />
          <ProgressCard icon={GraduationCap} label={t('lessonsDone')} value={completed.length} />
          <ProgressCard icon={Trophy} label={t('quizScore')} className="max-lg:col-span-2" value={averageScore === null ? t('noScore') : `${averageScore}%`} />
        </div>
      </Section>

      <RecentWords />
    </div>
  );
}

function NextLesson({ lessons, completed }: { lessons: LessonSummary[]; completed: string[] }) {
  const { t } = useTranslation('Home');
  const { t: tShared } = useTranslation('Shared');
  const level = useSettings((state) => state.level);
  const next = lessons.find((lesson) => lesson.level === level && !completed.includes(lessonKey(lesson.id)));

  return (
    <section className="flex flex-wrap items-center gap-4 rounded-md bg-selected p-5 text-on-selected shadow-md">
      <GraduationCap size={36} className="shrink-0" aria-hidden />
      <div className="min-w-0 flex-1 basis-52">
        <h2 className="text-label">
          {t('continue')} · {tShared(`level.${level}`)}
        </h2>
        <p className="text-heading-3">{next ? next.title : t('allLessonsDone')}</p>
        {next && <Mr as="p" className="text-body-sm">{next.titleMr}</Mr>}
      </div>
      <AppLink
        href={next ? `/learn/${next.id}` : '/learn'}
        className="inline-flex h-control-md w-full items-center justify-center gap-1 rounded-sm bg-card px-5 text-label text-ink transition-opacity hover:opacity-90 focus-visible:shadow-focus focus-visible:outline-none sm:w-auto"
      >
        {t(next ? 'startLesson' : 'chooseLevel')}
        <ChevronRight size={18} aria-hidden />
      </AppLink>
    </section>
  );
}

function DailyPanel({ title, actions, children }: { title: string; actions: ReactNode; children: ReactNode }) {
  return (
    <Panel className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="text-overline uppercase text-ink-muted">{title}</h2>
        <div className="-my-2 -mr-2 flex">{actions}</div>
      </div>
      {children}
    </Panel>
  );
}

function WordOfDay({ word }: { word: DailyWord }) {
  const { t } = useTranslation('Home');
  return (
    <DailyPanel
      title={t('wordOfDay')}
      actions={
        <>
          <SpeakButton text={word.en} />
          <BookmarkButton kind="word" id={word.id} name={word.en} />
        </>
      }
    >
      <AppLink href={`/dictionary/${word.id}`} className="text-heading-2 text-ink hover:text-brand-teal-text">
        {word.en}
      </AppLink>
      <SpokenMr className="text-body-lg text-brand-teal-text">{word.mr}</SpokenMr>
      <p className="text-body-sm text-ink-secondary">{word.example.en}</p>
      <Mr as="p" className="text-body-sm text-ink-muted">{word.example.mr}</Mr>
    </DailyPanel>
  );
}

function SentenceOfDay({ sentence }: { sentence: SentenceSummary }) {
  const { t } = useTranslation('Home');
  return (
    <DailyPanel
      title={t('sentenceOfDay')}
      actions={
        <>
          <SpeakButton text={sentence.en} />
          <BookmarkButton kind="sentence" id={sentence.id} name={sentence.en} />
        </>
      }
    >
      <AppLink href={`/sentences/${sentence.id}`} className="block text-heading-3 text-ink hover:text-brand-teal-text">
        {sentence.en}
      </AppLink>
      <SpokenMr className="text-body-lg text-brand-teal-text">{sentence.mr}</SpokenMr>
      <p className="text-body-sm text-ink-secondary">{sentence.situation}</p>
    </DailyPanel>
  );
}

function RecentWords() {
  const { t } = useTranslation('Home');
  const recent = useAppSelector(selectRecentWords);

  return (
    <Section title={t('recent')}>
      {recent.length === 0 ? (
        <Panel className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-body-sm text-ink-secondary">{t('recentEmpty')}</p>
          <AppLink href="/dictionary" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            <BookOpen aria-hidden />
            {t('browse')}
          </AppLink>
        </Panel>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {recent.map((word) => (
            <li key={word.id} className="min-w-0">
              <AppLink href={`/dictionary/${word.id}`} className="block rounded-md border bg-card p-3 shadow-sm transition-colors hover:border-primary/40 focus-visible:shadow-focus focus-visible:outline-none">
                <span className="block truncate text-label text-ink">{word.en}</span>
                <Mr className="block truncate text-body-sm text-ink-secondary">{word.mr}</Mr>
              </AppLink>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

function DashboardSkeleton() {
  return (
    <div aria-hidden className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <Skeleton className="h-24" />
        <Skeleton className="h-24" />
      </div>
      <Skeleton className="h-28" />
      <div className="grid gap-3 lg:grid-cols-2">
        <Skeleton className="h-44" />
        <Skeleton className="h-44" />
      </div>
    </div>
  );
}
