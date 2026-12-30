import { grammarTopics, interviewQuestions, sentences, words, getInterviewCategory, getSentenceCategory, getSubcategory } from '@/data';
import type { SearchEntry } from '@/types/summaries';

/** The words and sentences for the search, and the texts of everything that can be saved. A static file made at build time; src/features/search loads it on first use. */
export function GET() {
  const entries: SearchEntry[] = [
    ...words.map((word) => ({
      k: 'word' as const,
      id: word.id,
      en: word.en,
      mr: word.mr,
      note: getSubcategory(word.category)?.name ?? '',
      more: [...word.synonyms, ...word.antonyms, ...word.examples.flatMap(({ en, mr }) => [en, mr])].join(' '),
    })),
    ...sentences.map((sentence) => ({
      k: 'sentence' as const,
      id: sentence.id,
      en: sentence.en,
      mr: sentence.mr,
      note: getSentenceCategory(sentence.category)?.name ?? '',
      more: sentence.alternatives.join(' '),
    })),
    ...grammarTopics.map((topic) => ({
      k: 'grammar' as const,
      id: topic.id,
      en: topic.title,
      mr: topic.titleMr,
      note: topic.level,
      more: topic.structure.join(' '),
    })),
    ...interviewQuestions.map((question) => ({
      k: 'interview' as const,
      id: question.id,
      en: question.question,
      mr: question.questionMr,
      note: getInterviewCategory(question.category)?.name ?? '',
      more: question.vocabulary.map((word) => word.en).join(', '),
    })),
  ];
  return Response.json(entries);
}
