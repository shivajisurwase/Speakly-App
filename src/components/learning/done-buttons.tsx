'use client';

import { Check, CircleCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { lessonToggled, selectIsLearned, selectIsLessonDone, wordLearnedToggled } from '@/store/slices/progress-slice';

type DoneButtonProps = { isDone: boolean; todo: string; done: string; onToggle: () => void };

function DoneButton({ isDone, todo, done, onToggle }: DoneButtonProps) {
  return (
    <Button
      type="button"
      variant={isDone ? 'secondary' : 'default'}
      aria-pressed={isDone}
      onClick={onToggle}
      icon={isDone ? <CircleCheck className="text-success-text" /> : <Check />}
    >
      {isDone ? done : todo}
    </Button>
  );
}

export function LearnedButton({ wordId }: { wordId: string }) {
  const { t } = useTranslation('Shared');
  const dispatch = useAppDispatch();
  const isDone = useAppSelector((state) => selectIsLearned(state, wordId));
  return <DoneButton isDone={isDone} todo={t('markLearned')} done={t('learned')} onToggle={() => dispatch(wordLearnedToggled(wordId))} />;
}

/** `lessonKey` is "lesson:<id>" or "grammar:<id>". */
export function CompleteButton({ lessonKey }: { lessonKey: string }) {
  const { t } = useTranslation('Shared');
  const dispatch = useAppDispatch();
  const isDone = useAppSelector((state) => selectIsLessonDone(state, lessonKey));
  return <DoneButton isDone={isDone} todo={t('markDone')} done={t('done')} onToggle={() => dispatch(lessonToggled(lessonKey))} />;
}
