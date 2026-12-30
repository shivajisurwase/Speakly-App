import { ArrowLeftRight, BookOpen, Languages, ListChecks, PenLine, Puzzle, Shuffle, SpellCheck, TextCursorInput, type LucideIcon } from 'lucide-react';
import type { QuizType } from './generate';

export const QUIZ_ICONS: Record<QuizType, LucideIcon> = {
  mixed: Shuffle, 'en-mr': Languages, 'mr-en': Languages, vocabulary: BookOpen, 'fill-blank': TextCursorInput, 'choose-word': ListChecks,
  correction: SpellCheck, grammar: PenLine, 'synonym-antonym': ArrowLeftRight, match: Puzzle,
};
