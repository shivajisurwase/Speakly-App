import type { Metadata } from 'next';
import { GrammarBrowser } from '@/components/learning/browsers';
import { LearningPage } from '@/components/learning/learning-page';
import { grammarTopics } from '@/data';
import { grammarSummary } from '@/data/summaries';
import { getT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('Grammar');
  return { title: t('title'), description: t('description', { total: grammarTopics.length }) };
}

export default async function GrammarPage() {
  const t = await getT('Grammar');

  return (
    <LearningPage section="grammar" title={t('title')} titleMr={t('titleMr')}>
      <GrammarBrowser topics={grammarTopics.map(grammarSummary)} />
    </LearningPage>
  );
}
