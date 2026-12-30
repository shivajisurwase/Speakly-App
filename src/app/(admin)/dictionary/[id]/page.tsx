import type { Metadata, Route } from 'next';
import { notFound } from 'next/navigation';
import { LearningPage } from '@/components/learning/learning-page';
import { PreviousNext } from '@/components/learning/previous-next';
import { WordDetail } from '@/components/learning/word-detail';
import { getSubcategory, getWord, neighbours, words } from '@/data';
import { RecordView } from '@/features/learning/record-view';
import { getT } from '@/lib/i18n/server';

export const generateStaticParams = () => words.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<'/dictionary/[id]'>): Promise<Metadata> {
  const word = getWord((await params).id);
  return word ? { title: `${word.en} – ${word.mr}`, description: `${word.en}: ${word.definition} ${word.explanationMr}` } : {};
}

export default async function WordPage({ params }: PageProps<'/dictionary/[id]'>) {
  const word = getWord((await params).id);
  if (!word) notFound();
  const t = await getT('Dictionary');
  const { previous, next } = neighbours(words, word.id);

  return (
    <LearningPage
      section="dictionary"
      title={word.en}
      parents={[
        { href: '/dictionary', label: t('title') },
        { href: `/categories/${word.category}` as Route, label: getSubcategory(word.category)?.name ?? '' },
      ]}
      hideTitle
    >
      <RecordView id={word.id} en={word.en} mr={word.mr} />
      <WordDetail word={word} />
      <PreviousNext previous={{ href: `/dictionary/${previous.id}`, label: previous.en }} next={{ href: `/dictionary/${next.id}`, label: next.en }} />
    </LearningPage>
  );
}
