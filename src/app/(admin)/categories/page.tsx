import type { Metadata } from 'next';
import { LearningPage } from '@/components/learning/learning-page';
import { Mr } from '@/components/learning/bits';
import { wordsIn } from '@/data';
import { CATEGORIES } from '@/data/categories';
import { CategoryCards } from '@/features/learning/category-cards';
import { getT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('Categories');
  return { title: t('title'), description: t('description') };
}

export default async function CategoriesPage() {
  const t = await getT('Categories');

  return (
    <LearningPage section="categories" title={t('title')} titleMr={t('titleMr')}>
      {CATEGORIES.map(({ id, name, nameMr, subcategories }) => (
        // The anchor of the links on the dashboard; the margin keeps it clear of the header.
        <section key={id} id={id} className="scroll-mt-4 space-y-3">
          <h2 className="flex flex-wrap items-baseline gap-x-2 text-heading-3 text-ink">
            {name}
            <Mr className="text-body-sm font-normal text-ink-muted">{nameMr}</Mr>
          </h2>
          <CategoryCards items={subcategories.map((sub) => ({ ...sub, wordIds: wordsIn(sub.id).map((word) => word.id) }))} />
        </section>
      ))}
    </LearningPage>
  );
}
