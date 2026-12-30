'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { normalise } from '@/features/search/search';
import type { Level, Subcategory, Tone } from '@/types/learning';
import type { GrammarSummary, InterviewSummary, SentenceSummary, WordSummary } from '@/types/summaries';
import { GrammarCard, InterviewCard, SentenceCard, WordCard } from './cards';
import { CardList, Chips, ListFilter } from './filters';

// The list pages: each filters what the server sent, without another request.

const LEVELS: Level[] = ['beginner', 'intermediate', 'advanced'];
const TONES: Tone[] = ['formal', 'informal', 'neutral'];
type All<T extends string> = T | 'all';

function useLevelOptions() {
  const { t } = useTranslation('Shared');
  const { t: tCommon } = useTranslation('Common');
  return [{ value: 'all' as const, label: tCommon('all') }, ...LEVELS.map((level) => ({ value: level, label: t(`level.${level}`) }))];
}

const matches = (query: string, ...texts: string[]) => !query || texts.some((text) => normalise(text).includes(query));

export function WordBrowser({ words }: { words: WordSummary[] }) {
  const { t } = useTranslation('Dictionary');
  const { t: tShared } = useTranslation('Shared');
  const levelOptions = useLevelOptions();
  const [text, setText] = useState('');
  const [level, setLevel] = useState<All<Level>>('all');
  const query = normalise(text);
  const found = words.filter((word) => (level === 'all' || word.level === level) && matches(query, word.en, word.mr));
  const reset = () => {
    setText('');
    setLevel('all');
  };

  return (
    <div className="space-y-4">
      <ListFilter label={t('find')} value={text} onChange={setText} />
      <Chips label={tShared('filterLevel')} options={levelOptions} value={level} onChange={setLevel} />
      <CardList key={`${query}|${level}`} items={found} countLabel={t('count', { total: found.length })} render={(word) => <WordCard word={word} />} onReset={reset} />
    </div>
  );
}

export function SentenceBrowser({ sentences, categories }: { sentences: SentenceSummary[]; categories: Subcategory[] }) {
  const { t } = useTranslation('Sentences');
  const { t: tShared } = useTranslation('Shared');
  const { t: tCommon } = useTranslation('Common');
  const [text, setText] = useState('');
  const [category, setCategory] = useState('all');
  const [tone, setTone] = useState<All<Tone>>('all');
  const query = normalise(text);
  const found = sentences.filter(
    (sentence) =>
      (category === 'all' || sentence.category === category) &&
      (tone === 'all' || sentence.tone === tone) &&
      matches(query, sentence.en, sentence.mr)
  );
  const reset = () => {
    setText('');
    setCategory('all');
    setTone('all');
  };
  const all = { value: 'all' as const, label: tCommon('all') };

  return (
    <div className="space-y-4">
      <ListFilter label={t('find')} value={text} onChange={setText} />
      <Chips label={t('title')} options={[all, ...categories.map(({ id, name }) => ({ value: id, label: name }))]} value={category} onChange={setCategory} />
      <Chips label={t('tone')} options={[all, ...TONES.map((value) => ({ value, label: tShared(`tone.${value}`) }))]} value={tone} onChange={setTone} />
      <CardList
        key={`${query}|${category}|${tone}`}
        items={found}
        countLabel={t('count', { total: found.length })}
        render={(sentence) => <SentenceCard sentence={sentence} />}
        onReset={reset}
      />
    </div>
  );
}

export function GrammarBrowser({ topics }: { topics: GrammarSummary[] }) {
  const { t } = useTranslation('Grammar');
  const { t: tShared } = useTranslation('Shared');
  const levelOptions = useLevelOptions();
  const [text, setText] = useState('');
  const [level, setLevel] = useState<All<Level>>('all');
  const query = normalise(text);
  const found = topics.filter((topic) => (level === 'all' || topic.level === level) && matches(query, topic.title, topic.titleMr));
  const reset = () => {
    setText('');
    setLevel('all');
  };

  return (
    <div className="space-y-4">
      <ListFilter label={t('find')} value={text} onChange={setText} />
      <Chips label={tShared('filterLevel')} options={levelOptions} value={level} onChange={setLevel} />
      <CardList key={`${query}|${level}`} items={found} countLabel={t('count', { total: found.length })} render={(topic) => <GrammarCard topic={topic} />} onReset={reset} />
    </div>
  );
}

export function InterviewBrowser({ items, categories }: { items: InterviewSummary[]; categories: Subcategory[] }) {
  const { t } = useTranslation('Interview');
  const { t: tCommon } = useTranslation('Common');
  const [text, setText] = useState('');
  const [category, setCategory] = useState('all');
  const query = normalise(text);
  const found = items.filter((item) => (category === 'all' || item.category === category) && matches(query, item.question, item.questionMr));
  const reset = () => {
    setText('');
    setCategory('all');
  };

  return (
    <div className="space-y-4">
      <ListFilter label={t('find')} value={text} onChange={setText} />
      <Chips
        label={t('title')}
        options={[{ value: 'all', label: tCommon('all') }, ...categories.map(({ id, name }) => ({ value: id, label: name }))]}
        value={category}
        onChange={setCategory}
      />
      <CardList key={`${query}|${category}`} items={found} countLabel={t('count', { total: found.length })} render={(item) => <InterviewCard item={item} />} onReset={reset} />
    </div>
  );
}
