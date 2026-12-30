'use client';

import { Check, RotateCcw, Trophy, X } from 'lucide-react';
import { AppLink } from '@/components/common/AppLink';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Meter, Mr, Panel } from '@/components/learning/bits';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAppDispatch } from '@/store/hooks';
import { quizFinished } from '@/store/slices/progress-slice';
import type { QuizItem } from './generate';

type QuizPlayerProps = {
  items: QuizItem[];
  /** Saved with the score: a quiz type, "lesson:<id>" or "grammar:<id>". */
  kind: string;
  /** Makes a new quiz; without it only retrying is offered. */
  onRestart?: () => void;
};

/** One question at a time with instant feedback, then a summary. Give it a new `key` for a new quiz. */
export function QuizPlayer({ items: firstItems, kind, onRestart }: QuizPlayerProps) {
  const { t } = useTranslation('Quiz');
  const dispatch = useAppDispatch();
  const [items, setItems] = useState(firstItems);
  const [answers, setAnswers] = useState<number[]>([]);
  const [at, setAt] = useState(0);
  const questionRef = useRef<HTMLHeadingElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const item = items[at];
  const chosen = answers[at];
  const isAnswered = chosen !== undefined;
  const wrongItems = items.filter((quizItem, i) => answers[i] !== quizItem.answer);
  const score = answers.filter((answer, i) => answer === items[i].answer).length;

  // Moves keyboard and screen reader users along with the quiz, but doesn't grab focus when it first appears.
  useEffect(() => {
    if (isAnswered) nextRef.current?.focus();
    else if (at > 0) questionRef.current?.focus();
  }, [at, isAnswered]);

  const restart = (next: QuizItem[]) => {
    setItems(next);
    setAnswers([]);
    setAt(0);
  };
  const goOn = () => {
    // A retry only repeats old mistakes, so it doesn't count as a new score.
    if (at === items.length - 1 && items === firstItems) dispatch(quizFinished({ kind, score, total: items.length }));
    setAt(at + 1);
  };

  if (!item) {
    const share = score / items.length;
    return (
      <div className="space-y-4">
        <Panel className="space-y-4 text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-pill bg-warning-tint text-warning-text">
            <Trophy size={32} aria-hidden />
          </span>
          <div role="status">
            <h2 className="text-heading-2 text-ink">{t('resultTitle')}</h2>
            <p className="mt-1 text-body text-ink-secondary">{t('resultText', { score, total: items.length })}</p>
            <p className="text-label text-brand-teal-text">{t(share >= 0.8 ? 'great' : share >= 0.5 ? 'good' : 'keep')}</p>
          </div>
          <Meter value={share} label={t('resultText', { score, total: items.length })} className="mx-auto max-w-xs" />
          <div className="flex flex-col justify-center gap-2 sm:flex-row">
            {wrongItems.length > 0 && (
              <Button icon={<RotateCcw />} onClick={() => restart(wrongItems)}>
                {t('retryWrong', { total: wrongItems.length })}
              </Button>
            )}
            {onRestart && (
              <Button variant="outline" onClick={onRestart}>
                {t('again')}
              </Button>
            )}
          </div>
        </Panel>
        <h3 className="text-label-lg text-ink">{t('review')}</h3>
        <ul className="grid gap-3 xl:grid-cols-2">
          {items.map((quizItem, i) => (
            <li key={quizItem.id}>
              <Panel className="flex gap-3">
                <Mark isRight={answers[i] === quizItem.answer} />
                <div className="min-w-0 flex-1 space-y-1 text-body-sm">
                  <p className="text-ink">{quizItem.question}</p>
                  {quizItem.subject && <p className="text-label text-ink">{quizItem.subject}</p>}
                  {answers[i] !== quizItem.answer && <p className="text-danger-text">{t('yourAnswer', { answer: quizItem.options[answers[i]] })}</p>}
                  <p className="text-success-text">{t('rightAnswer', { answer: quizItem.options[quizItem.answer] })}</p>
                  <Mr as="p" className="text-ink-secondary">
                    {quizItem.explanation}
                  </Mr>
                  {quizItem.wordId && (
                    <AppLink href={`/dictionary/${quizItem.wordId}`} className="inline-block text-label text-brand-teal-text hover:underline">
                      {t('seeWord')}
                    </AppLink>
                  )}
                </div>
              </Panel>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const isRight = chosen === item.answer;
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex justify-between text-label text-ink-secondary">
          <span>{t('question', { number: at + 1, total: items.length })}</span>
          <span>{t('score', { score })}</span>
        </div>
        <Meter value={(at + (isAnswered ? 1 : 0)) / items.length} label={t('question', { number: at + 1, total: items.length })} />
      </div>

      <Panel className="space-y-4">
        <h2 ref={questionRef} tabIndex={-1} className="outline-none">
          <span className={cn('block', item.subject ? 'text-body-sm text-ink-secondary' : 'text-heading-3 text-ink')}>{item.question}</span>
          {item.subject && <span className="mt-2 block text-heading-3 text-ink">{item.subject}</span>}
          {item.hint && <Mr className="mt-1 block text-body font-normal text-ink-secondary">{item.hint}</Mr>}
        </h2>

        <div className="grid gap-2 sm:grid-cols-2">
          {item.options.map((option, i) => {
            const state = !isAnswered ? 'open' : i === item.answer ? 'right' : i === chosen ? 'wrong' : 'other';
            return (
              <button
                key={option}
                type="button"
                disabled={isAnswered}
                onClick={() => setAnswers([...answers, i])}
                className={cn(
                  'flex min-h-control-lg items-center justify-between gap-2 rounded-sm border-2 px-4 py-2.5 text-left text-body font-medium transition-colors focus-visible:shadow-focus focus-visible:outline-none',
                  state === 'open' && 'bg-card text-ink hover:border-primary/60 hover:bg-accent',
                  state === 'right' && 'border-success bg-success-tint text-success-text',
                  state === 'wrong' && 'border-danger bg-danger-tint text-danger-text',
                  state === 'other' && 'text-ink-muted'
                )}
              >
                {option}
                {state === 'right' && <Check size={20} className="shrink-0" aria-hidden />}
                {state === 'wrong' && <X size={20} className="shrink-0" aria-hidden />}
              </button>
            );
          })}
        </div>

        <div role="status">
          {isAnswered && (
            <div className={cn('rounded-sm p-3 text-body-sm', isRight ? 'bg-success-tint text-success-text' : 'bg-danger-tint text-danger-text')}>
              <p className="text-label-lg">{t(isRight ? 'correct' : 'incorrect')}</p>
              {!isRight && <p>{t('rightAnswer', { answer: item.options[item.answer] })}</p>}
              <Mr as="p" className="mt-1 text-ink">
                {item.explanation}
              </Mr>
            </div>
          )}
        </div>
        {isAnswered && (
          <Button ref={nextRef} className="w-full sm:w-auto" onClick={goOn}>
            {t(at === items.length - 1 ? 'finish' : 'next')}
          </Button>
        )}
      </Panel>
    </div>
  );
}

function Mark({ isRight }: { isRight: boolean }) {
  const Icon = isRight ? Check : X;
  return (
    <span className={cn('grid size-7 shrink-0 place-items-center rounded-pill', isRight ? 'bg-success-tint text-success-text' : 'bg-danger-tint text-danger-text')}>
      <Icon size={16} aria-hidden />
    </span>
  );
}
