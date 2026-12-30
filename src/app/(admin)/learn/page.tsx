import { LayoutGrid, MessageSquareText, Mic, PenLine } from 'lucide-react';
import type { Metadata } from 'next';
import { CARD_GRID, Section } from '@/components/learning/bits';
import { RowCard } from '@/components/learning/cards';
import { LearningPage } from '@/components/learning/learning-page';
import { LESSONS } from '@/data/lessons';
import { LessonPath } from '@/features/learning/lesson-path';
import { lessonSummary } from '@/features/learning/lesson-summary';
import { getT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('Learn');
  return { title: t('title'), description: t('description') };
}

export default async function LearnPage() {
  const t = await getT('Learn');
  const [tCategories, tSentences, tGrammar, tInterview] = await Promise.all([getT('Categories'), getT('Sentences'), getT('Grammar'), getT('Interview')]);

  return (
    <LearningPage section="learn" title={t('title')} titleMr={t('titleMr')}>
      <LessonPath lessons={LESSONS.map(lessonSummary)} />
      <Section title={t('more')}>
        <div className={CARD_GRID}>
          <RowCard href="/categories" title={tCategories('title')} titleMr={tCategories('titleMr')} icon={<LayoutGrid aria-hidden />} />
          <RowCard href="/sentences" title={tSentences('title')} titleMr={tSentences('titleMr')} icon={<MessageSquareText aria-hidden />} />
          <RowCard href="/grammar" title={tGrammar('title')} titleMr={tGrammar('titleMr')} icon={<PenLine aria-hidden />} />
          <RowCard href="/interview" title={tInterview('title')} titleMr={tInterview('titleMr')} icon={<Mic aria-hidden />} />
        </div>
      </Section>
    </LearningPage>
  );
}
