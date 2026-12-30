import { grammarTopics, quizQuestions, words } from '@/data';
import type { QuizData } from '@/types/summaries';

/** What quizzes are generated from. A static file made at build time, loaded when a quiz starts. */
export function GET() {
  const data: QuizData = {
    words: words.map(({ id, en, mr, pos, level, category, definition, synonyms, antonyms, examples }) => ({
      id, en, mr, pos, level, category, definition, synonyms, antonyms, example: examples[0],
    })),
    questions: [
      ...quizQuestions,
      ...grammarTopics.flatMap(({ id, level, quiz }) => quiz.map((question, i) => ({ ...question, id: `${id}-${i}`, kind: 'grammar' as const, level }))),
    ],
  };
  return Response.json(data);
}
