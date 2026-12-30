import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WordBrowser } from '@/components/learning/browsers';
import { LearningPage } from '@/components/learning/learning-page';
import { getSubcategory, subcategories, wordsIn } from '@/data';
import { wordSummary } from '@/data/summaries';
import { getT } from '@/lib/i18n/server';

export const generateStaticParams = () => subcategories.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<'/categories/[id]'>): Promise<Metadata> {
  const category = getSubcategory((await params).id);
  return category ? { title: category.name, description: `${category.name} – ${category.nameMr}` } : {};
}

export default async function CategoryPage({ params }: PageProps<'/categories/[id]'>) {
  const category = getSubcategory((await params).id);
  if (!category) notFound();
  const t = await getT('Categories');

  return (
    <LearningPage section="categories" title={category.name} titleMr={category.nameMr} parents={[{ href: '/categories', label: t('title') }]}>
      <WordBrowser words={wordsIn(category.id).map(wordSummary)} />
    </LearningPage>
  );
}
