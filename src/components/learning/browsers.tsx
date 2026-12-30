'use client';

import { useCallback, useDeferredValue, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { normalise } from '@/features/search/search';
import { useDebouncedText } from '@/hooks/use-debounced-text';
import type { Level, Subcategory, Tone } from '@/types/learning';
import type { GrammarSummary, InterviewSummary, SentenceSummary, WordSummary } from '@/types/summaries';
import { GrammarCard, InterviewCard, SentenceCard, WordCard } from './cards';
import { CardList, Chips, ListFilter } from './filters';

// The list pages: each filters what the server sent, without another request.

const LEVELS: Level[] = ['beginner', 'intermediate', 'advanced'];
const TONES: Tone[] = ['formal', 'informal', 'neutral'];
const ALL = 'all';

// Outside the components, so the lists see the same function each time and skip renders that change nothing.
const wordTexts = (word: WordSummary) => [word.en, word.mr];
const wordFilters = (word: WordSummary) => [word.level];
const renderWord = (word: WordSummary) => <WordCard word={word} />;
const sentenceTexts = (sentence: SentenceSummary) => [sentence.en, sentence.mr];
const sentenceFilters = (sentence: SentenceSummary) => [sentence.category, sentence.tone];
const renderSentence = (sentence: SentenceSummary) => <SentenceCard sentence={sentence} />;
const topicTexts = (topic: GrammarSummary) => [topic.title, topic.titleMr];
const topicFilters = (topic: GrammarSummary) => [topic.level];
const renderTopic = (topic: GrammarSummary) => <GrammarCard topic={topic} />;
const questionTexts = (item: InterviewSummary) => [item.question, item.questionMr];
const questionFilters = (item: InterviewSummary) => [item.category];
const renderQuestion = (item: InterviewSummary) => <InterviewCard item={item} />;

function useLevelOptions() {
  const { t } = useTranslation('Shared');
  const { t: tCommon } = useTranslation('Common');
  return [{ value: ALL, label: tCommon('all') }, ...LEVELS.map((level) => ({ value: level as string, label: t(`level.${level}`) }))];
}

/**
 * The search field and the chosen filters change at once; the list follows without holding up the page.
 * `textsOf` gives the texts to search in, `filtersOf` the item's value for each row of filters.
 */
function useFilteredList<T extends object>(items: T[], textsOf: (item: T) => string[], filtersOf: (item: T) => string[]) {
  const { text, settled, setText } = useDebouncedText();
  const [first, setFirst] = useState(ALL);
  const [second, setSecond] = useState(ALL);
  const query = useMemo(() => normalise(settled), [settled]);
  const shownFirst = useDeferredValue(first);
  const shownSecond = useDeferredValue(second);
  // Each text is normalised once, when first searched, instead of on every search.
  const [texts] = useState(() => new WeakMap<T, string>());

  const found = useMemo(() => {
    const contains = (item: T) => {
      let known = texts.get(item);
      if (known === undefined) texts.set(item, (known = textsOf(item).map(normalise).join('\n')));
      return known.includes(query);
    };
    const chosen = [shownFirst, shownSecond];
    return items.filter((item) => filtersOf(item).every((value, i) => chosen[i] === ALL || chosen[i] === value) && (!query || contains(item)));
  }, [items, texts, textsOf, filtersOf, query, shownFirst, shownSecond]);

  const reset = useCallback(() => {
    setText('');
    setFirst(ALL);
    setSecond(ALL);
  }, [setText]);

  return { text, setText, first, setFirst, second, setSecond, found, reset, listKey: `${query}|${shownFirst}|${shownSecond}` };
}

export function WordBrowser({ words }: { words: WordSummary[] }) {
  const { t } = useTranslation('Dictionary');
  const { t: tShared } = useTranslation('Shared');
  const levelOptions = useLevelOptions();
  const list = useFilteredList(words, wordTexts, wordFilters);

  return (
    <div className="space-y-4">
      <ListFilter label={t('find')} value={list.text} onChange={list.setText} />
      <Chips label={tShared('filterLevel')} options={levelOptions} value={list.first} onChange={list.setFirst} />
      <CardList key={list.listKey} items={list.found} countLabel={t('count', { total: list.found.length })} render={renderWord} onReset={list.reset} />
    </div>
  );
}

export function SentenceBrowser({ sentences, categories }: { sentences: SentenceSummary[]; categories: Subcategory[] }) {
  const { t } = useTranslation('Sentences');
  const { t: tShared } = useTranslation('Shared');
  const { t: tCommon } = useTranslation('Common');
  const list = useFilteredList(sentences, sentenceTexts, sentenceFilters);
  const all = { value: ALL, label: tCommon('all') };

  return (
    <div className="space-y-4">
      <ListFilter label={t('find')} value={list.text} onChange={list.setText} />
      <Chips label={t('title')} options={[all, ...categories.map(({ id, name }) => ({ value: id, label: name }))]} value={list.first} onChange={list.setFirst} />
      <Chips label={t('tone')} options={[all, ...TONES.map((value) => ({ value: value as string, label: tShared(`tone.${value}`) }))]} value={list.second} onChange={list.setSecond} />
      <CardList key={list.listKey} items={list.found} countLabel={t('count', { total: list.found.length })} render={renderSentence} onReset={list.reset} />
    </div>
  );
}

export function GrammarBrowser({ topics }: { topics: GrammarSummary[] }) {
  const { t } = useTranslation('Grammar');
  const { t: tShared } = useTranslation('Shared');
  const levelOptions = useLevelOptions();
  const list = useFilteredList(topics, topicTexts, topicFilters);

  return (
    <div className="space-y-4">
      <ListFilter label={t('find')} value={list.text} onChange={list.setText} />
      <Chips label={tShared('filterLevel')} options={levelOptions} value={list.first} onChange={list.setFirst} />
      <CardList key={list.listKey} items={list.found} countLabel={t('count', { total: list.found.length })} render={renderTopic} onReset={list.reset} />
    </div>
  );
}

export function InterviewBrowser({ items, categories }: { items: InterviewSummary[]; categories: Subcategory[] }) {
  const { t } = useTranslation('Interview');
  const { t: tCommon } = useTranslation('Common');
  const list = useFilteredList(items, questionTexts, questionFilters);

  return (
    <div className="space-y-4">
      <ListFilter label={t('find')} value={list.text} onChange={list.setText} />
      <Chips
        label={t('title')}
        options={[{ value: ALL, label: tCommon('all') }, ...categories.map(({ id, name }) => ({ value: id, label: name }))]}
        value={list.first}
        onChange={list.setFirst}
      />
      <CardList key={list.listKey} items={list.found} countLabel={t('count', { total: list.found.length })} render={renderQuestion} onReset={list.reset} />
    </div>
  );
}
