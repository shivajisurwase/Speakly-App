'use client';

import { ChevronRight, CircleCheck, type LucideIcon } from 'lucide-react';
import type { Route } from 'next';
import { AppLink } from '@/components/common/AppLink';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { useAppSelector } from '@/store/hooks';
import { selectIsLearned, selectIsLessonDone } from '@/store/slices/progress-slice';
import type { GrammarSummary, InterviewSummary, SentenceSummary, WordSummary } from '@/types/summaries';
import { Meter, Mr } from './bits';
import { BookmarkButton } from './bookmark-button';
import { LevelBadge, TAG_CLASS } from './level-badge';
import { SpeakButton } from './speak-button';

const CARD =
  'group relative flex min-w-0 rounded-md border bg-card shadow-sm transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-md focus-within:border-primary/40 has-[[data-pending]]:border-primary has-[[data-pending]]:bg-accent';

/** The whole card opens the link; buttons on it sit above (z-10 in ICON_BUTTON). */
function CardLink<T extends string>({ href, children, className }: { href: Route<T>; children: ReactNode; className?: string }) {
  return (
    <AppLink href={href} className={cn('rounded-xs outline-none after:absolute after:inset-0 after:rounded-md focus-visible:after:shadow-focus', className)}>
      {children}
    </AppLink>
  );
}

const Learned = ({ label }: { label: string }) => <CircleCheck size={16} className="shrink-0 text-success-text" role="img" aria-label={label} />;

export function WordCard({ word }: { word: WordSummary }) {
  const { t } = useTranslation('Shared');
  const isLearned = useAppSelector((state) => selectIsLearned(state, word.id));

  return (
    <article className={cn(CARD, 'items-center gap-1 py-3 pl-4 pr-2')}>
      <div className="min-w-0 flex-1">
        <h3 className="flex items-center gap-1.5 text-label-lg text-ink">
          <CardLink href={`/dictionary/${word.id}`} className="truncate">
            {word.en}
          </CardLink>
          {isLearned && <Learned label={t('learned')} />}
        </h3>
        <Mr as="p" className="mt-0.5 truncate text-body-sm text-ink-secondary">
          {word.mr}
        </Mr>
        <p className="mt-1.5 flex flex-wrap items-center gap-2 text-caption text-ink-muted">
          <LevelBadge level={word.level} />
          {t(`pos.${word.pos}`)}
        </p>
      </div>
      <SpeakButton text={word.en} />
      <BookmarkButton kind="word" id={word.id} name={word.en} />
    </article>
  );
}

export function SentenceCard({ sentence }: { sentence: SentenceSummary }) {
  const { t } = useTranslation('Shared');

  return (
    <article className={cn(CARD, 'flex-col gap-2 p-4')}>
      <div className="flex items-start gap-1">
        <div className="min-w-0 flex-1">
          <h3 className="text-label-lg font-medium text-ink">
            <CardLink href={`/sentences/${sentence.id}`}>{sentence.en}</CardLink>
          </h3>
          <Mr as="p" className="mt-1 text-body-sm text-ink-secondary">
            {sentence.mr}
          </Mr>
        </div>
        <div className="-mr-2 -mt-2 flex">
          <SpeakButton text={sentence.en} />
          <BookmarkButton kind="sentence" id={sentence.id} name={sentence.en} />
        </div>
      </div>
      <p className="mt-auto flex flex-wrap items-center gap-2 text-caption text-ink-muted">
        <span className={cn(TAG_CLASS, 'bg-surface-sunken text-ink-secondary')}>{t(`tone.${sentence.tone}`)}</span>
        {sentence.categoryName}
      </p>
    </article>
  );
}

export function GrammarCard({ topic }: { topic: GrammarSummary }) {
  const { t } = useTranslation('Shared');
  const isDone = useAppSelector((state) => selectIsLessonDone(state, `grammar:${topic.id}`));

  return (
    <article className={cn(CARD, 'gap-1 py-4 pl-4 pr-2')}>
      <div className="min-w-0 flex-1">
        <h3 className="flex items-center gap-1.5 text-label-lg text-ink">
          <CardLink href={`/grammar/${topic.id}`}>{topic.title}</CardLink>
          {isDone && <Learned label={t('done')} />}
        </h3>
        <Mr as="p" className="mt-0.5 text-body-sm text-ink-secondary">
          {topic.titleMr}
        </Mr>
        <p className="mt-2 line-clamp-2 text-body-sm text-ink-muted">{topic.explanation}</p>
        <div className="mt-3">
          <LevelBadge level={topic.level} />
        </div>
      </div>
      <BookmarkButton kind="grammar" id={topic.id} name={topic.title} className="-mt-2" />
    </article>
  );
}

export function InterviewCard({ item }: { item: InterviewSummary }) {
  return (
    <article className={cn(CARD, 'gap-1 py-4 pl-4 pr-2')}>
      <div className="min-w-0 flex-1">
        <h3 className="text-label-lg font-medium text-ink">
          <CardLink href={`/interview/${item.id}`}>{item.question}</CardLink>
        </h3>
        <Mr as="p" className="mt-1 text-body-sm text-ink-secondary">
          {item.questionMr}
        </Mr>
        <p className="mt-2 text-caption text-ink-muted">{item.categoryName}</p>
      </div>
      <BookmarkButton kind="interview" id={item.id} name={item.question} className="-mt-2" />
    </article>
  );
}

type RowCardProps<T extends string> = {
  href: Route<T>;
  title: string;
  titleMr?: string;
  text?: string;
  /** An element, not a component: Server Components can't pass functions to the browser. */
  icon: ReactNode;
  /** 0 to 1: shows a progress bar. */
  progress?: { value: number; label: string };
  isDone?: boolean;
};

/** Icon, title and arrow: categories, lessons, quizzes and menu links. */
export function RowCard<T extends string>({ href, title, titleMr, text, icon, progress, isDone }: RowCardProps<T>) {
  const { t } = useTranslation('Shared');
  return (
    <article className={cn(CARD, 'items-center gap-3 p-4')}>
      <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-brand-teal-tint text-brand-teal-text [&_svg]:size-[22px]\">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="flex items-center gap-1.5 text-label-lg text-ink">
          <CardLink href={href}>{title}</CardLink>
          {isDone && <Learned label={t('done')} />}
        </h3>
        {titleMr && (
          <Mr as="p" className="text-body-sm text-ink-secondary">
            {titleMr}
          </Mr>
        )}
        {text && <p className="mt-0.5 text-caption text-ink-muted">{text}</p>}
        {progress && <Meter value={progress.value} label={progress.label} className="mt-2 h-1.5" />}
      </div>
      <ChevronRight size={18} className="shrink-0 text-ink-muted" aria-hidden />
    </article>
  );
}

export function ProgressCard({ icon: Icon, label, value, className }: { icon: LucideIcon; label: string; value: ReactNode; className?: string }) {
  return (
    <div className={cn('flex items-center gap-3 rounded-md border bg-card p-3 shadow-sm sm:p-4', className)}>
      <span className="grid size-10 shrink-0 place-items-center rounded-sm bg-brand-blue-tint text-brand-blue-text">
        <Icon size={20} aria-hidden />
      </span>
      <dl className="flex min-w-0 flex-col-reverse">
        <dt className="text-caption text-ink-muted">{label}</dt>
        <dd className="text-heading-3 tabular-nums text-ink">{value}</dd>
      </dl>
    </div>
  );
}
