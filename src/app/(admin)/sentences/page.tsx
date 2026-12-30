import type { Metadata } from 'next';
import { SentenceBrowser } from '@/components/learning/browsers';
import { LearningPage } from '@/components/learning/learning-page';
import { sentences } from '@/data';
import { SENTENCE_CATEGORIES } from '@/data/categories';
import { sentenceSummary } from '@/data/summaries';
import { getT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('Sentences');
  return { title: t('title'), description: t('description', { total: sentences.length }) };
}

export default async function SentencesPage() {
  const t = await getT('Sentences');

  return (
    <LearningPage section="sentences" title={t('title')} titleMr={t('titleMr')}>
      <SentenceBrowser sentences={sentences.map(sentenceSummary)} categories={SENTENCE_CATEGORIES} />
    </LearningPage>
  );
}
