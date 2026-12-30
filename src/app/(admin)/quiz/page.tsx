import type { Metadata } from 'next';
import { CARD_GRID } from '@/components/learning/bits';
import { LearningPage } from '@/components/learning/learning-page';
import { QUIZ_TYPES } from '@/features/quiz/generate';
import { QuizCard } from '@/features/quiz/quiz-card';
import { getT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('Quiz');
  return { title: t('title'), description: t('description') };
}

export default async function QuizzesPage() {
  const t = await getT('Quiz');

  return (
    <LearningPage section="quiz" title={t('title')} titleMr={t('titleMr')}>
      <ul className={CARD_GRID}>
        {QUIZ_TYPES.map((type) => (
          <li key={type} className="grid min-w-0">
            <QuizCard type={type} />
          </li>
        ))}
      </ul>
    </LearningPage>
  );
}
