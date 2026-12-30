import type { Lesson } from '@/data/lessons';

export type LessonSummary = Pick<Lesson, 'id' | 'level' | 'title' | 'titleMr'>;
export const lessonSummary = ({ id, level, title, titleMr }: Lesson): LessonSummary => ({ id, level, title, titleMr });
export const lessonKey = (id: string) => `lesson:${id}`;
