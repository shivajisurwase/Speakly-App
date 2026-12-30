export type Level = 'beginner' | 'intermediate' | 'advanced';

/** A line of English with its Marathi translation. */
export type Bilingual = { en: string; mr: string };

export type PartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'phrasal verb'
  | 'idiom'
  | 'phrase';

export type Word = {
  /** The English word in lower case with hyphens; also its address, /dictionary/<id>. */
  id: string;
  en: string;
  mr: string;
  /** How it sounds, in Devanagari. */
  pronunciation: string;
  pos: PartOfSpeech;
  level: Level;
  /** A subcategory id from categories.ts. */
  category: string;
  definition: string;
  explanationMr: string;
  examples: Bilingual[];
  synonyms: string[];
  antonyms: string[];
  related: string[];
  /** Common patterns, such as "improve + noun: improve your skills". */
  usage: string;
};

export type Tone = 'formal' | 'informal' | 'neutral';

export type Sentence = Bilingual & {
  id: string;
  category: string;
  level: Level;
  /** When to say it. */
  situation: string;
  alternatives: string[];
  tone: Tone;
};

/** `answer` is the index of the right option. */
export type Question = {
  question: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explanationMr: string;
};

export type GrammarTopic = {
  id: string;
  title: string;
  titleMr: string;
  level: Level;
  explanation: string;
  explanationMr: string;
  rules: Bilingual[];
  structure: string[];
  positive: Bilingual[];
  negative: Bilingual[];
  questions: Bilingual[];
  mistakes: { wrong: string; right: string; reasonMr: string }[];
  exercises: { prompt: string; answer: string }[];
  quiz: Question[];
};

export type QuizKind = 'fill-blank' | 'choose-word' | 'correction' | 'grammar' | 'synonym-antonym';

export type QuizQuestion = Question & { id: string; kind: QuizKind; level: Level };

export type InterviewQuestion = {
  id: string;
  category: string;
  question: string;
  questionMr: string;
  answer: string;
  explanationMr: string;
  vocabulary: Bilingual[];
  alternatives: string[];
};

export type Subcategory = { id: string; name: string; nameMr: string };
export type Category = Subcategory & { subcategories: Subcategory[] };
