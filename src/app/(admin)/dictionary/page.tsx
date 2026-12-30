import type { Metadata } from 'next';
import { WordBrowser } from '@/components/learning/browsers';
import { LearningPage } from '@/components/learning/learning-page';
import { words } from '@/data';
import { wordSummary } from '@/data/summaries';
import { getT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('Dictionary');
  return { title: t('title'), description: t('description', { total: words.length }) };
}

export default async function DictionaryPage() {
  const t = await getT('Dictionary');
  const sorted = words.toSorted((a, b) => a.en.localeCompare(b.en, 'en'));

  return (
    <LearningPage section="dictionary" title={t('title')} titleMr={t('titleMr')}>
      <WordBrowser words={sorted.map(wordSummary)} />
    </LearningPage>
  );
}
