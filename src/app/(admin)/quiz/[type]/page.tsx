import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LearningPage } from '@/components/learning/learning-page';
import { QUIZ_TYPES } from '@/features/quiz/generate';
import { QuizSession } from '@/features/quiz/quiz-session';
import { getT } from '@/lib/i18n/server';

export const generateStaticParams = () => QUIZ_TYPES.map((type) => ({ type }));

const findType = async ({ params }: PageProps<'/quiz/[type]'>) => {
  const { type } = await params;
  return QUIZ_TYPES.find((known) => known === type);
};

export async function generateMetadata(props: PageProps<'/quiz/[type]'>): Promise<Metadata> {
  const type = await findType(props);
  const t = await getT('Quiz');
  return type ? { title: t(`type.${type}.name`), description: t(`type.${type}.text`) } : {};
}

export default async function QuizPage(props: PageProps<'/quiz/[type]'>) {
  const type = await findType(props);
  if (!type) notFound();
  const t = await getT('Quiz');

  return (
    <LearningPage section="quiz" title={t(`type.${type}.name`)} parents={[{ href: '/quiz', label: t('title') }]}>
      <QuizSession type={type} />
    </LearningPage>
  );
}
