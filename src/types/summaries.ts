import type { GrammarTopic, InterviewQuestion, Level, QuizQuestion, Sentence, Word } from './learning';

export type WordSummary = Pick<Word, 'id' | 'en' | 'mr' | 'pos' | 'level' | 'category'> & { categoryName: string };
export type SentenceSummary = Pick<Sentence, 'id' | 'en' | 'mr' | 'category' | 'level' | 'situation' | 'tone'> & {
  categoryName: string;
};
export type GrammarSummary = Pick<GrammarTopic, 'id' | 'title' | 'titleMr' | 'level' | 'explanation'>;
export type InterviewSummary = Pick<InterviewQuestion, 'id' | 'question' | 'questionMr' | 'category'> & {
  categoryName: string;
};

/** What an entry is. Search finds words and sentences; saved items can be any of these. */
export type SearchKind = 'word' | 'sentence' | 'grammar' | 'interview';

/** One line of /search-index.json. The short names keep that file small. */
export type SearchEntry = {
  k: SearchKind;
  id: string;
  en: string;
  mr: string;
  /** Shown beside the result, such as the category. */
  note: string;
  /** Extra text to search in: synonyms, antonyms, examples, alternative sentences. */
  more: string;
};

/** The parts of a word that quizzes are made from. */
export type QuizWord = {
  id: string;
  en: string;
  mr: string;
  pos: Word['pos'];
  level: Level;
  category: string;
  definition: string;
  synonyms: string[];
  antonyms: string[];
  example: { en: string; mr: string };
};

/** /quiz-data.json */
export type QuizData = { words: QuizWord[]; questions: QuizQuestion[] };
