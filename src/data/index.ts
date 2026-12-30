import 'server-only';
import { CATEGORIES, INTERVIEW_CATEGORIES, SENTENCE_CATEGORIES } from './categories';
import { dailySentences } from './daily-sentences';
import { sentenceGrammar } from './grammar/sentences';
import { tenseGrammar } from './grammar/tenses';
import { usageGrammar } from './grammar/verbs-and-usage';
import { wordGrammar } from './grammar/words-and-phrases';
import { interviewQuestions } from './interview-questions';
import { LESSONS } from './lessons';
import { advancedWords } from './vocabulary/advanced';
import { dailyLifeWords } from './vocabulary/daily-life';
import { familyHomeWords } from './vocabulary/family-home';
import { friendsSocialWords } from './vocabulary/friends-social';
import { interviewWords } from './vocabulary/interview';
import { officeWords } from './vocabulary/office';
import { technicalWords } from './vocabulary/technical';

// The only way into the datasets. 'server-only' keeps them out of the browser bundle: pages send just what they show.

export const words = [
  ...dailyLifeWords,
  ...familyHomeWords,
  ...friendsSocialWords,
  ...officeWords,
  ...interviewWords,
  ...technicalWords,
  ...advancedWords,
];
export const sentences = dailySentences;
export const grammarTopics = [...wordGrammar, ...usageGrammar, ...tenseGrammar, ...sentenceGrammar];
export { interviewQuestions };
export { quizQuestions } from './quizzes';

const byId = <T extends { id: string }>(items: T[]) => new Map(items.map((item) => [item.id, item]));
const wordsById = byId(words);
const wordsByText = new Map(words.map((word) => [word.en.toLowerCase(), word]));
const sentencesById = byId(sentences);
const grammarById = byId(grammarTopics);
const interviewById = byId(interviewQuestions);
const lessonsById = byId(LESSONS);
export const subcategories = CATEGORIES.flatMap((parent) => parent.subcategories.map((sub) => ({ ...sub, parent })));
const subcategoriesById = byId(subcategories);
const sentenceCategoriesById = byId(SENTENCE_CATEGORIES);
const interviewCategoriesById = byId(INTERVIEW_CATEGORIES);

export const getWord = (id: string) => wordsById.get(id);
/** The dictionary entry for a synonym or related word, if there is one. */
export const findWord = (text: string) => wordsByText.get(text.toLowerCase());
export const getSentence = (id: string) => sentencesById.get(id);
export const getGrammarTopic = (id: string) => grammarById.get(id);
export const getInterviewQuestion = (id: string) => interviewById.get(id);
export const getLesson = (id: string) => lessonsById.get(id);
export const getSubcategory = (id: string) => subcategoriesById.get(id);
export const getSentenceCategory = (id: string) => sentenceCategoriesById.get(id);
export const getInterviewCategory = (id: string) => interviewCategoriesById.get(id);
export const wordsIn = (category: string) => words.filter((word) => word.category === category);

/** The items before and after `id`, going round at both ends. */
export function neighbours<T extends { id: string }>(items: T[], id: string): { previous: T; next: T } {
  const at = items.findIndex((item) => item.id === id);
  return { previous: items[(at - 1 + items.length) % items.length], next: items[(at + 1) % items.length] };
}
