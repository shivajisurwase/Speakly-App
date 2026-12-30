import 'server-only';
import type { GrammarSummary, InterviewSummary, SentenceSummary, WordSummary } from '@/types/summaries';
import type { GrammarTopic, InterviewQuestion, Sentence, Word } from '@/types/learning';
import { getInterviewCategory, getSentenceCategory, getSubcategory } from '.';

// What list pages send to the browser: only the fields a card shows.

export const wordSummary = ({ id, en, mr, pos, level, category }: Word): WordSummary => ({
  id, en, mr, pos, level, category, categoryName: getSubcategory(category)?.name ?? '',
});

export const sentenceSummary = ({ id, en, mr, category, level, situation, tone }: Sentence): SentenceSummary => ({
  id, en, mr, category, level, situation, tone, categoryName: getSentenceCategory(category)?.name ?? '',
});

export const grammarSummary = ({ id, title, titleMr, level, explanation }: GrammarTopic): GrammarSummary => ({
  id, title, titleMr, level, explanation,
});

export const interviewSummary = ({ id, question, questionMr, category }: InterviewQuestion): InterviewSummary => ({
  id, question, questionMr, category, categoryName: getInterviewCategory(category)?.name ?? '',
});
