'use client';

import { useTranslation } from 'react-i18next';
import { RowCard } from '@/components/learning/cards';
import { useAppSelector } from '@/store/hooks';
import { selectQuizResults } from '@/store/slices/progress-slice';
import type { QuizType } from './generate';
import { QUIZ_ICONS } from './quiz-icons';

export function QuizCard({ type }: { type: QuizType }) {
  const { t } = useTranslation('Quiz');
  const scores = useAppSelector(selectQuizResults)
    .filter((result) => result.kind === type)
    .map((result) => Math.round((result.score / result.total) * 100));
  const Icon = QUIZ_ICONS[type];
  const best = scores.length ? t('best', { score: Math.max(...scores) }) : t('notTaken');

  return <RowCard href={`/quiz/${type}`} title={t(`type.${type}.name`)} text={`${t(`type.${type}.text`)} · ${best}`} icon={<Icon aria-hidden />} />;
}
