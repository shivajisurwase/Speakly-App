import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CARD_GRID, COLUMNS, Panel, Section } from '@/components/learning/bits';
import { BookmarkButton } from '@/components/learning/bookmark-button';
import { SentenceCard } from '@/components/learning/cards';
import { LearningPage } from '@/components/learning/learning-page';
import { LevelBadge, TAG_CLASS } from '@/components/learning/level-badge';
import { PreviousNext } from '@/components/learning/previous-next';
import { SpokenMr } from '@/components/learning/spoken-mr';
import { SpeakButton } from '@/components/learning/speak-button';
import { getSentence, getSentenceCategory, neighbours, sentences } from '@/data';
import { sentenceSummary } from '@/data/summaries';
import { getT } from '@/lib/i18n/server';

export const generateStaticParams = () => sentences.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<'/sentences/[id]'>): Promise<Metadata> {
  const sentence = getSentence((await params).id);
  return sentence ? { title: sentence.en, description: `${sentence.en} – ${sentence.mr}` } : {};
}

export default async function SentencePage({ params }: PageProps<'/sentences/[id]'>) {
  const sentence = getSentence((await params).id);
  if (!sentence) notFound();
  const t = await getT('Sentences');
  const tShared = await getT('Shared');
  const { previous, next } = neighbours(sentences, sentence.id);
  const categoryName = getSentenceCategory(sentence.category)?.name ?? '';
  const others = sentences.filter((other) => other.category === sentence.category && other.id !== sentence.id).slice(0, 3);

  return (
    <LearningPage section="sentences" title={sentence.en} parents={[{ href: '/sentences', label: t('title') }]} hideTitle>
      <Panel className="space-y-4">
        <div className="flex items-start gap-2">
          <h1 className="min-w-0 flex-1 text-heading-2 text-ink">{sentence.en}</h1>
          <div className="-mr-2 -mt-1 flex">
            <SpeakButton text={sentence.en} />
            <BookmarkButton kind="sentence" id={sentence.id} name={sentence.en} />
          </div>
        </div>
        <SpokenMr className="text-heading-3 text-brand-teal-text">{sentence.mr}</SpokenMr>
        <p className="flex flex-wrap items-center gap-2 text-caption text-ink-muted">
          <span className={`${TAG_CLASS} bg-surface-sunken text-ink-secondary`}>{tShared(`tone.${sentence.tone}`)}</span>
          <LevelBadge level={sentence.level} />
          {categoryName}
        </p>
      </Panel>
      <div className={COLUMNS}>
        <Section title={t('situation')}>
          <Panel>
            <p className="text-body text-ink">{sentence.situation}</p>
          </Panel>
        </Section>
        <Section title={t('alternatives')}>
          <Panel>
            <ul className="divide-y">
              {sentence.alternatives.map((text) => (
                <li key={text} className="flex items-center justify-between gap-2 py-2 first:pt-0 last:pb-0">
                  <span className="text-body text-ink">{text}</span>
                  <SpeakButton text={text} />
                </li>
              ))}
            </ul>
          </Panel>
        </Section>
      </div>
      <PreviousNext previous={{ href: `/sentences/${previous.id}`, label: previous.en }} next={{ href: `/sentences/${next.id}`, label: next.en }} />
      <Section title={t('more', { name: categoryName })}>
        <div className={CARD_GRID}>
          {others.map((other) => (
            <SentenceCard key={other.id} sentence={sentenceSummary(other)} />
          ))}
        </div>
      </Section>
    </LearningPage>
  );
}
