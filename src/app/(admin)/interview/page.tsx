import type { Metadata } from 'next';
import { Section } from '@/components/learning/bits';
import { InterviewBrowser } from '@/components/learning/browsers';
import { LearningPage } from '@/components/learning/learning-page';
import { interviewQuestions, subcategories, wordsIn } from '@/data';
import { INTERVIEW_CATEGORIES } from '@/data/categories';
import { interviewSummary } from '@/data/summaries';
import { CategoryCards } from '@/features/learning/category-cards';
import { getT } from '@/lib/i18n/server';

const TECHNICAL = ['javascript', 'react', 'nextjs'];

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('Interview');
  return { title: t('title'), description: t('description', { total: interviewQuestions.length }) };
}

export default async function InterviewPage() {
  const t = await getT('Interview');
  const vocabulary = subcategories.filter((category) => category.parent.id === 'interview' || TECHNICAL.includes(category.id));

  return (
    <LearningPage section="interview" title={t('title')} titleMr={t('titleMr')}>
      <InterviewBrowser items={interviewQuestions.map(interviewSummary)} categories={INTERVIEW_CATEGORIES} />
      <Section title={t('words')}>
        <CategoryCards items={vocabulary.map(({ id, name, nameMr }) => ({ id, name, nameMr, wordIds: wordsIn(id).map((word) => word.id) }))} />
      </Section>
    </LearningPage>
  );
}
