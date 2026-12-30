'use client';

import { RotateCcw, Trophy } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Panel } from '@/components/learning/bits';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAppDispatch } from '@/store/hooks';
import { quizFinished } from '@/store/slices/progress-slice';
import type { QuizWord } from '@/types/summaries';
import { shuffle } from './generate';

type MatchGameProps = { words: QuizWord[]; onRestart: () => void };

/** Match the following: tap a word, then its meaning. The score is the pairs found without a mistake. */
export function MatchGame({ words, onRestart }: MatchGameProps) {
  const { t } = useTranslation('Quiz');
  const dispatch = useAppDispatch();
  const [meanings] = useState(() => shuffle(words));
  const [chosen, setChosen] = useState<string | null>(null);
  const [wrong, setWrong] = useState<string | null>(null);
  const [found, setFound] = useState<string[]>([]);
  const [missed, setMissed] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);

  const isComplete = found.length === words.length;
  const score = words.length - missed.length;

  const choose = (id: string) => {
    setChosen(id);
    setWrong(null);
  };
  const match = (id: string) => {
    if (!chosen) return;
    if (id !== chosen) {
      setWrong(id);
      setMistakes(mistakes + 1);
      if (!missed.includes(chosen)) setMissed([...missed, chosen]);
      return;
    }
    const nowFound = [...found, id];
    setFound(nowFound);
    setChosen(null);
    setWrong(null);
    if (nowFound.length === words.length) dispatch(quizFinished({ kind: 'match', score, total: words.length }));
  };

  const tile = (isFound: boolean, isActive: boolean, isWrong = false) =>
    cn(
      'min-h-control-lg w-full rounded-sm border-2 bg-card px-3 py-2 text-left text-body-sm font-medium text-ink transition-colors focus-visible:shadow-focus focus-visible:outline-none sm:text-body',
      !isFound && 'hover:border-primary/60',
      isActive && 'border-primary bg-accent',
      isWrong && 'border-danger bg-danger-tint text-danger-text',
      isFound && 'border-success bg-success-tint text-success-text'
    );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-body-sm text-ink-secondary">{t('matchHelp')}</p>
        <p role="status" className="shrink-0 text-label text-ink-secondary">
          {t('matchTries', { total: mistakes })}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div role="group" aria-label={t('matchEnglish')} className="grid gap-2">
          {words.map(({ id, en }) => (
            <button key={id} type="button" aria-pressed={chosen === id} disabled={found.includes(id)} onClick={() => choose(id)} className={tile(found.includes(id), chosen === id)}>
              {en}
            </button>
          ))}
        </div>
        <div role="group" aria-label={t('matchMarathi')} lang="mr" className="grid gap-2">
          {meanings.map(({ id, mr }) => (
            <button key={id} type="button" disabled={found.includes(id)} onClick={() => match(id)} className={tile(found.includes(id), false, wrong === id)}>
              {mr.split(' / ')[0]}
            </button>
          ))}
        </div>
      </div>
      {isComplete && (
        <Panel className="space-y-3 text-center">
          <Trophy size={32} className="mx-auto text-warning-text" aria-hidden />
          <div role="status">
            <h2 className="text-heading-3 text-ink">{t('resultTitle')}</h2>
            <p className="text-body text-ink-secondary">{t('resultText', { score, total: words.length })}</p>
          </div>
          <Button icon={<RotateCcw />} onClick={onRestart}>
            {t('again')}
          </Button>
        </Panel>
      )}
    </div>
  );
}
