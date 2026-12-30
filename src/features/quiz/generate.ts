import { lazyJson } from '@/lib/load-json';
import type { Question, QuizKind } from '@/types/learning';
import type { QuizData, QuizWord } from '@/types/summaries';

export const loadQuizData = lazyJson<QuizData>('/quiz-data.json');

/** Multiple-choice quizzes, plus `match`, which has its own screen. */
export const QUIZ_TYPES = [
  'mixed', 'en-mr', 'mr-en', 'vocabulary', 'fill-blank', 'choose-word', 'correction', 'grammar', 'synonym-antonym', 'match',
] as const;
export type QuizType = (typeof QUIZ_TYPES)[number];

export type QuizItem = {
  id: string;
  question: string;
  /** Shown larger under the question: the word or sentence it is about. */
  subject?: string;
  /** Marathi under the subject, when only the meaning makes one option right. */
  hint?: string;
  options: string[];
  answer: number;
  explanation: string;
  /** Opens the dictionary entry from the result. */
  wordId?: string;
};

/** The question texts of generated quizzes, from the translations. */
export type QuizTexts = Record<'askMarathi' | 'askEnglish' | 'askDefinition' | 'askBlank' | 'askSynonym' | 'askAntonym', string>;

export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** A question from the datasets, with its options in a new order. */
export function fromQuestion(id: string, { question, options, answer, explanationMr }: Question): QuizItem {
  const order = shuffle([0, 1, 2, 3]);
  return { id, question, options: order.map((i) => options[i]), answer: order.indexOf(answer), explanation: explanationMr };
}

/** Three wrong answers: the same part of speech when there are enough, and never another right one. */
function wrongAnswers(word: QuizWord, pool: QuizWord[], text: (word: QuizWord) => string, exclude: string[] = []): string[] {
  const related = new Set([word.en, ...word.synonyms, ...exclude].map((value) => value.toLowerCase()));
  const meanings = new Set(word.mr.split(' / '));
  const usable = shuffle(pool).filter(
    (other) =>
      !related.has(other.en.toLowerCase()) &&
      !other.synonyms.some((synonym) => related.has(synonym.toLowerCase())) &&
      !other.mr.split(' / ').some((meaning) => meanings.has(meaning))
  );
  const ordered = [...usable.filter((other) => other.pos === word.pos), ...usable.filter((other) => other.pos !== word.pos)];
  return [...new Set(ordered.map(text))].filter((value) => value !== text(word)).slice(0, 3);
}

function makeItem(id: string, word: QuizWord, question: string, subject: string | undefined, right: string, wrong: string[]): QuizItem | null {
  if (wrong.length < 3) return null;
  const options = shuffle([right, ...wrong]);
  return { id, question, subject, options, answer: options.indexOf(right), explanation: `${word.en} = ${word.mr}`, wordId: word.id };
}

type Generator = (word: QuizWord, pool: QuizWord[], texts: QuizTexts) => QuizItem | null;

const GENERATORS = {
  'en-mr': (word, pool, texts) =>
    makeItem(`en-mr:${word.id}`, word, texts.askMarathi, word.en, word.mr, wrongAnswers(word, pool, (w) => w.mr)),
  'mr-en': (word, pool, texts) =>
    makeItem(`mr-en:${word.id}`, word, texts.askEnglish, word.mr, word.en, wrongAnswers(word, pool, (w) => w.en)),
  vocabulary: (word, pool, texts) =>
    makeItem(`vocabulary:${word.id}`, word, texts.askDefinition, word.definition, word.en, wrongAnswers(word, pool, (w) => w.en)),
  'fill-blank': (word, pool, texts) => {
    // Only when the example has the word exactly as it is, so the option fits the gap.
    const parts = word.example.en.split(new RegExp(`\\b${word.en}\\b`));
    if (parts.length !== 2) return null;
    const item = makeItem(`fill-blank:${word.id}`, word, texts.askBlank, parts.join('____'), word.en, wrongAnswers(word, pool, (w) => w.en));
    // Several words can fit a gap in English; the translation leaves only one.
    return item && { ...item, hint: word.example.mr };
  },
  'synonym-antonym': (word, pool, texts) => {
    const useAntonym = word.antonyms.length > 0 && (word.synonyms.length === 0 || Math.random() < 0.5);
    const right = (useAntonym ? word.antonyms : word.synonyms)[0];
    if (!right) return null;
    const wrong = wrongAnswers(word, pool, (w) => w.en, [...word.synonyms, ...word.antonyms]);
    return makeItem(`synonym-antonym:${word.id}`, word, useAntonym ? texts.askAntonym : texts.askSynonym, word.en, right, wrong);
  },
} satisfies Partial<Record<QuizType, Generator>>;

const WRITTEN: QuizKind[] = ['fill-blank', 'choose-word', 'correction', 'grammar', 'synonym-antonym'];

const isGenerated = (type: QuizType): type is keyof typeof GENERATORS => type in GENERATORS;
const isWritten = (type: QuizType): type is QuizKind => (WRITTEN as string[]).includes(type);

export function wordQuestions(type: keyof typeof GENERATORS, words: QuizWord[], pool: QuizWord[], texts: QuizTexts, count: number): QuizItem[] {
  const items: QuizItem[] = [];
  for (const word of shuffle(words)) {
    if (items.length >= count) break;
    const item = GENERATORS[type](word, pool, texts);
    if (item) items.push(item);
  }
  return items;
}

/** A new random quiz. `words` limits which words are asked about; wrong answers can come from all of them. */
export function makeQuiz(type: QuizType, data: QuizData, texts: QuizTexts, count: number, words = data.words): QuizItem[] {
  if (type === 'mixed') {
    const types = QUIZ_TYPES.filter((other) => other !== 'mixed' && other !== 'match');
    const each = Math.ceil(count / types.length) + 1;
    return shuffle(types.flatMap((other) => makeQuiz(other, data, texts, each, words))).slice(0, count);
  }
  const written = isWritten(type)
    ? shuffle(data.questions.filter((question) => question.kind === type)).map((question) => fromQuestion(question.id, question))
    : [];
  const generated = isGenerated(type) ? wordQuestions(type, words, data.words, texts, count) : [];
  // Half and half when both exist, so there is always something new.
  const half = generated.length ? Math.ceil(count / 2) : count;
  return shuffle([...written.slice(0, half), ...generated.slice(0, count - Math.min(half, written.length))]);
}
