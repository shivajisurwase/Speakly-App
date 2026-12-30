import { Lightbulb } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COLUMNS, Panel, Section } from '@/components/learning/bits';
import { BookmarkButton } from '@/components/learning/bookmark-button';
import { LearningPage } from '@/components/learning/learning-page';
import { PreviousNext } from '@/components/learning/previous-next';
import { SpokenMr } from '@/components/learning/spoken-mr';
import { SpeakButton } from '@/components/learning/speak-button';
import { getInterviewCategory, getInterviewQuestion, interviewQuestions, neighbours } from '@/data';
import { getT } from '@/lib/i18n/server';

export const generateStaticParams = () => interviewQuestions.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<'/interview/[id]'>): Promise<Metadata> {
  const item = getInterviewQuestion((await params).id);
  return item ? { title: item.question, description: item.answer } : {};
}

export default async function InterviewQuestionPage({ params }: PageProps<'/interview/[id]'>) {
  const item = getInterviewQuestion((await params).id);
  if (!item) notFound();
  const t = await getT('Interview');
  const { previous, next } = neighbours(interviewQuestions, item.id);

  return (
    <LearningPage section="interview" title={item.question} parents={[{ href: '/interview', label: t('title') }]} hideTitle>
      <Panel className="space-y-3">
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <p className="text-caption text-ink-muted">{getInterviewCategory(item.category)?.name}</p>
            <h1 className="mt-1 text-heading-2 text-ink">{item.question}</h1>
          </div>
          <div className="-mr-2 -mt-1 flex">
            <SpeakButton text={item.question} />
            <BookmarkButton kind="interview" id={item.id} name={item.question} />
          </div>
        </div>
        <SpokenMr className="text-body-lg text-brand-teal-text">{item.questionMr}</SpokenMr>
        <p className="flex items-center gap-2 text-body-sm text-ink-secondary">
          <Lightbulb size={16} className="shrink-0 text-warning-text" aria-hidden />
          {t('showAnswer')}
        </p>
      </Panel>
      <div className={COLUMNS}>
        <Section title={t('answer')} action={<SpeakButton text={item.answer} />}>
          <Panel>
            <p className="text-body-lg text-ink">{item.answer}</p>
          </Panel>
        </Section>
        <Section title={t('explanation')}>
          <Panel>
            <SpokenMr className="text-body text-ink">{item.explanationMr}</SpokenMr>
          </Panel>
        </Section>
        <Section title={t('vocabulary')}>
          <Panel>
            <dl className="grid gap-3 sm:grid-cols-2">
              {item.vocabulary.map(({ en, mr }) => (
                <div key={en}>
                  <dt className="text-label text-ink">{en}</dt>
                  <dd lang="mr" className="text-body-sm text-ink-secondary">
                    {mr}
                  </dd>
                </div>
              ))}
            </dl>
          </Panel>
        </Section>
        <Section title={t('alternatives')}>
          <ul className="space-y-3">
            {item.alternatives.map((text) => (
              <li key={text}>
                <Panel className="flex items-start gap-2">
                  <p className="min-w-0 flex-1 text-body text-ink">{text}</p>
                  <SpeakButton text={text} className="-mr-2 -mt-2" />
                </Panel>
              </li>
            ))}
          </ul>
        </Section>
      </div>
      <PreviousNext previous={{ href: `/interview/${previous.id}`, label: previous.question }} next={{ href: `/interview/${next.id}`, label: next.question }} />
    </LearningPage>
  );
}
