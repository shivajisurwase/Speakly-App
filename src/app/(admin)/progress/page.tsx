import type { Metadata } from 'next';
import { LearningPage } from '@/components/learning/learning-page';
import { grammarTopics, wordsIn } from '@/data';
import { CATEGORIES } from '@/data/categories';
import { LESSONS } from '@/data/lessons';
import { ProgressReport } from '@/features/progress/progress-report';
import { getT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('Progress');
  return { title: t('title'), description: t('description') };
}

export default async function ProgressPage() {
  const t = await getT('Progress');
  const categories = CATEGORIES.map(({ id, name, subcategories }) => ({
    id,
    name,
    wordIds: subcategories.flatMap((sub) => wordsIn(sub.id).map((word) => word.id)),
  }));

  return (
    <LearningPage section="progress" title={t('title')} titleMr={t('titleMr')}>
      <ProgressReport categories={categories} totalLessons={LESSONS.length + grammarTopics.length} />
    </LearningPage>
  );
}
