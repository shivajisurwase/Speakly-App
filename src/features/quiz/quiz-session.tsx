'use client';

import { Play, TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/common/EmptyState';
import { InlineSpinner } from '@/components/common/Spinner';
import { Panel } from '@/components/learning/bits';
import { Chips } from '@/components/learning/filters';
import { Button } from '@/components/ui/button';
import { useJson } from '@/hooks/use-json';
import type { Level } from '@/types/learning';
import type { QuizWord } from '@/types/summaries';
import { loadQuizData, makeQuiz, shuffle, type QuizItem, type QuizType } from './generate';
import { MatchGame } from './match-game';
import { QuizPlayer } from './quiz-player';
import { useQuizTexts } from './use-quiz-texts';

const LENGTHS = ['5', '10', '20'] as const;
const LEVELS: Level[] = ['beginner', 'intermediate', 'advanced'];
const MATCH_PAIRS = 6;

/** Words with different first meanings, so each has one partner on the board. */
function pickPairs(words: QuizWord[]): QuizWord[] {
  const seen = new Set<string>();
  return shuffle(words)
    .filter(({ mr }) => {
      const meaning = mr.split(' / ')[0];
      return seen.has(meaning) ? false : seen.add(meaning);
    })
    .slice(0, MATCH_PAIRS);
}

type Round = { number: number; items: QuizItem[]; pairs: QuizWord[] };

/** Settings first, then the quiz. */
export function QuizSession({ type }: { type: QuizType }) {
  const { t } = useTranslation('Quiz');
  const { t: tCommon } = useTranslation('Common');
  const { t: tShared } = useTranslation('Shared');
  const texts = useQuizTexts();
  const { data, failed, retry } = useJson(loadQuizData);
  const [length, setLength] = useState<(typeof LENGTHS)[number]>('10');
  const [level, setLevel] = useState<Level | 'any'>('any');
  const [round, setRound] = useState<Round | null>(null);

  if (failed) return <EmptyState icon={TriangleAlert} variant="dashed" title={tCommon('loadFailed')} action={{ label: tCommon('retry'), onClick: retry }} />;
  if (!data) return <InlineSpinner label={t('loading')} />;

  const start = () => {
    const words = data.words.filter((word) => level === 'any' || word.level === level);
    const source = {
      words: data.words,
      questions: data.questions.filter((question) => level === 'any' || question.level === level),
    };
    setRound({
      number: (round?.number ?? 0) + 1,
      items: type === 'match' ? [] : makeQuiz(type, source, texts, Number(length), words),
      pairs: type === 'match' ? pickPairs(words) : [],
    });
  };

  if (round?.pairs.length) return <MatchGame key={round.number} words={round.pairs} onRestart={start} />;
  if (round?.items.length) return <QuizPlayer key={round.number} items={round.items} kind={type} onRestart={start} />;

  return (
    <Panel className="space-y-5">
      {round && <p role="alert" className="text-body-sm text-danger-text">{t('empty')}</p>}
      {type !== 'match' && (
        <div className="space-y-2">
          <p className="text-label text-ink">{t('length')}</p>
          <Chips label={t('length')} options={LENGTHS.map((value) => ({ value, label: value }))} value={length} onChange={setLength} />
        </div>
      )}
      <div className="space-y-2">
        <p className="text-label text-ink">{t('level')}</p>
        <Chips
          label={t('level')}
          options={[{ value: 'any' as const, label: t('anyLevel') }, ...LEVELS.map((value) => ({ value, label: tShared(`level.${value}`) }))]}
          value={level}
          onChange={setLevel}
        />
      </div>
      <Button size="lg" className="w-full sm:w-auto" icon={<Play />} onClick={start}>
        {t('start')}
      </Button>
    </Panel>
  );
}
