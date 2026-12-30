import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CARD_GRID, Section } from '@/components/learning/bits';
import { GrammarCard, SentenceCard, WordCard } from '@/components/learning/cards';
import { CompleteButton } from '@/components/learning/done-buttons';
import { LearningPage } from '@/components/learning/learning-page';
import { LevelBadge } from '@/components/learning/level-badge';
import { PreviousNext } from '@/components/learning/previous-next';
import { getGrammarTopic, getLesson, neighbours, sentences, wordsIn } from '@/data';
import { LESSONS } from '@/data/lessons';
import { grammarSummary, sentenceSummary, wordSummary } from '@/data/summaries';
import { lessonKey } from '@/features/learning/lesson-summary';
import { getT } from '@/lib/i18n/server';

const WORDS_PER_LESSON = 11;
const SENTENCES_PER_LESSON = 6;

export const generateStaticParams = () => LESSONS.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<'/learn/[id]'>): Promise<Metadata> {
  const lesson = getLesson((await params).id);
  return lesson ? { title: lesson.title, description: `${lesson.title} – ${lesson.titleMr}` } : {};
}

export default async function LessonPage({ params }: PageProps<'/learn/[id]'>) {
  const lesson = getLesson((await params).id);
  if (!lesson) notFound();
  const t = await getT('Learn');
  const topic = getGrammarTopic(lesson.grammarTopic);
  const { previous, next } = neighbours(LESSONS, lesson.id);
  // Lessons that share a sentence category each get their own part of it.
  const sharing = LESSONS.filter((other) => other.sentenceCategory === lesson.sentenceCategory);
  const available = sentences.filter((sentence) => sentence.category === lesson.sentenceCategory);
  const start = Math.min(sharing.indexOf(lesson) * SENTENCES_PER_LESSON, available.length - SENTENCES_PER_LESSON);

  return (
    <LearningPage section="learn" title={lesson.title} titleMr={lesson.titleMr} parents={[{ href: '/learn', label: t('title') }]}>
      <LevelBadge level={lesson.level} />
      <Section title={t('words')}>
        <div className={CARD_GRID}>
          {wordsIn(lesson.wordCategory).slice(0, WORDS_PER_LESSON).map((word) => (
            <WordCard key={word.id} word={wordSummary(word)} />
          ))}
        </div>
      </Section>
      {topic && (
        <Section title={t('grammar')}>
          <GrammarCard topic={grammarSummary(topic)} />
        </Section>
      )}
      <Section title={t('sentences')}>
        <div className={CARD_GRID}>
          {available.slice(start, start + SENTENCES_PER_LESSON).map((sentence) => (
            <SentenceCard key={sentence.id} sentence={sentenceSummary(sentence)} />
          ))}
        </div>
      </Section>
      <CompleteButton lessonKey={lessonKey(lesson.id)} />
      <PreviousNext previous={{ href: `/learn/${previous.id}`, label: previous.title }} next={{ href: `/learn/${next.id}`, label: next.title }} />
    </LearningPage>
  );
}
