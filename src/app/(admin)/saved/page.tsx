import type { Metadata } from 'next';
import { LearningPage } from '@/components/learning/learning-page';
import { SavedList } from '@/features/saved/saved-list';
import { getT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('Saved');
  return { title: t('title'), description: t('description') };
}

export default async function SavedPage() {
  const t = await getT('Saved');

  return (
    <LearningPage section="saved" title={t('title')} titleMr={t('titleMr')}>
      <SavedList />
    </LearningPage>
  );
}
