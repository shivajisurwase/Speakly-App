import type { Metadata } from 'next';
import { LearningPage } from '@/components/learning/learning-page';
import { CARD_GRID, Section } from '@/components/learning/bits';
import { RowCard } from '@/components/learning/cards';
import { CategoryIcon } from '@/components/learning/category-icon';
import { grammarTopics, sentences, words } from '@/data';
import { CATEGORIES } from '@/data/categories';
import { LESSONS } from '@/data/lessons';
import { sentenceSummary, wordSummary } from '@/data/summaries';
import { Dashboard } from '@/features/home/dashboard';
import { lessonSummary } from '@/features/learning/lesson-summary';
import { getT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('Home');
  return { title: t('title') };
}

/** Sixty items spread over the whole list, one for each day of two months. */
const sixtyOf = <T,>(items: T[]) => Array.from({ length: 60 }, (_, i) => items[Math.floor((((i * 7) % 60) * items.length) / 60)]);

export default async function DashboardPage() {
  const t = await getT('Home');

  return (
    <LearningPage section="dashboard" isHome title={t('greeting')} description={t('subtitle')}>
      <Dashboard
        totalWords={words.length}
        totalLessons={LESSONS.length + grammarTopics.length}
        lessons={LESSONS.map(lessonSummary)}
        dailyWords={sixtyOf(words.filter((word) => word.category !== 'idioms')).map((word) => ({ ...wordSummary(word), example: word.examples[0] }))}
        dailySentences={sixtyOf(sentences).map(sentenceSummary)}
      />
      <Section title={t('explore')}>
        <ul className={CARD_GRID}>
          {CATEGORIES.map(({ id, name, nameMr }) => (
            <li key={id} className="grid min-w-0">
              <RowCard href={`/categories#${id}`} title={name} titleMr={nameMr} icon={<CategoryIcon id={id} />} />
            </li>
          ))}
        </ul>
      </Section>
    </LearningPage>
  );
}
