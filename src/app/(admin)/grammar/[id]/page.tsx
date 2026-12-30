import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COLUMNS, Mr, Panel, Section } from '@/components/learning/bits';
import { BookmarkButton } from '@/components/learning/bookmark-button';
import { CompleteButton } from '@/components/learning/done-buttons';
import { Examples } from '@/components/learning/examples';
import { LearningPage } from '@/components/learning/learning-page';
import { LevelBadge } from '@/components/learning/level-badge';
import { PreviousNext } from '@/components/learning/previous-next';
import { SpokenMr } from '@/components/learning/spoken-mr';
import { getGrammarTopic, grammarTopics, neighbours } from '@/data';
import { Exercises } from '@/features/learning/exercises';
import { getT } from '@/lib/i18n/server';

export const generateStaticParams = () => grammarTopics.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<'/grammar/[id]'>): Promise<Metadata> {
  const topic = getGrammarTopic((await params).id);
  return topic ? { title: topic.title, description: topic.explanation } : {};
}

export default async function GrammarTopicPage({ params }: PageProps<'/grammar/[id]'>) {
  const topic = getGrammarTopic((await params).id);
  if (!topic) notFound();
  const t = await getT('Grammar');
  const { previous, next } = neighbours(grammarTopics, topic.id);

  return (
    <LearningPage section="grammar" title={topic.title} parents={[{ href: '/grammar', label: t('title') }]} hideTitle>
      <header className="flex items-start gap-2">
        <div className="min-w-0 flex-1 space-y-1">
          <h1 className="text-heading-1 text-ink">{topic.title}</h1>
          <Mr as="p" className="text-body-lg text-ink-secondary">
            {topic.titleMr}
          </Mr>
          <LevelBadge level={topic.level} />
        </div>
        <BookmarkButton kind="grammar" id={topic.id} name={topic.title} />
      </header>

      <div className={COLUMNS}>
        <Section title={t('explanation')}>
          <Panel className="space-y-3">
            <p className="text-body text-ink">{topic.explanation}</p>
            <div className="border-t pt-3">
              <SpokenMr className="text-body text-ink-secondary">{topic.explanationMr}</SpokenMr>
            </div>
          </Panel>
        </Section>
        <Section title={t('structure')}>
          <ul className="space-y-2">
            {topic.structure.map((line) => (
              <li key={line} className="rounded-sm bg-brand-teal-tint px-4 py-3 text-label-lg text-brand-teal-text">
                {line}
              </li>
            ))}
          </ul>
        </Section>
        <Section title={t('rules')}>
          <Panel>
            <ol className="divide-y">
              {topic.rules.map((rule, i) => (
                <li key={rule.en} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                  <span className="grid size-6 shrink-0 place-items-center rounded-pill bg-surface-sunken text-caption text-ink-secondary">{i + 1}</span>
                  <div>
                    <p className="text-body text-ink">{rule.en}</p>
                    <Mr as="p" className="mt-0.5 text-body-sm text-ink-secondary">
                      {rule.mr}
                    </Mr>
                  </div>
                </li>
              ))}
            </ol>
          </Panel>
        </Section>
        {(['positive', 'negative', 'questions'] as const).map((key) => (
          <Section key={key} title={t(key)}>
            <Panel>
              <Examples items={topic[key]} />
            </Panel>
          </Section>
        ))}
        <Section title={t('mistakes')}>
          <ul className="space-y-3">
            {topic.mistakes.map(({ wrong, right, reasonMr }) => (
              <li key={wrong}>
                <Panel className="space-y-1.5 text-body">
                  <p className="text-danger-text">
                    <span className="text-label">{t('wrong')}: </span>
                    {wrong}
                  </p>
                  <p className="text-success-text">
                    <span className="text-label">{t('right')}: </span>
                    {right}
                  </p>
                  <Mr as="p" className="text-body-sm text-ink-secondary">
                    {reasonMr}
                  </Mr>
                </Panel>
              </li>
            ))}
          </ul>
        </Section>
        <Section title={t('exercises')}>
          <Panel>
            <Exercises items={topic.exercises} />
          </Panel>
        </Section>
      </div>
      <CompleteButton lessonKey={`grammar:${topic.id}`} />
      <PreviousNext previous={{ href: `/grammar/${previous.id}`, label: previous.title }} next={{ href: `/grammar/${next.id}`, label: next.title }} />
    </LearningPage>
  );
}
