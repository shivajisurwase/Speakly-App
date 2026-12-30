import { Bookmark, ChartColumn, Mic, PenLine, Settings } from 'lucide-react';
import type { Metadata } from 'next';
import { CARD_GRID, Section } from '@/components/learning/bits';
import { RowCard } from '@/components/learning/cards';
import { LearningPage } from '@/components/learning/learning-page';
import { LearnerSummary } from '@/features/profile/learner-summary';
import { getT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('Profile');
  return { title: t('title') };
}

/** On phones this is also the way to the pages that only the sidebar lists. */
export default async function ProfilePage() {
  const t = await getT('Profile');
  const [tSaved, tProgress, tSettings, tGrammar, tInterview] = await Promise.all([
    getT('Saved'), getT('Progress'), getT('Settings'), getT('Grammar'), getT('Interview'),
  ]);

  return (
    <LearningPage section="profile" title={t('title')} titleMr={t('titleMr')}>
      <LearnerSummary />
      <Section title={t('menu')}>
        <div className={CARD_GRID}>
          <RowCard href="/saved" title={tSaved('title')} titleMr={tSaved('titleMr')} icon={<Bookmark aria-hidden />} />
          <RowCard href="/progress" title={tProgress('title')} titleMr={tProgress('titleMr')} icon={<ChartColumn aria-hidden />} />
          <RowCard href="/grammar" title={tGrammar('title')} titleMr={tGrammar('titleMr')} icon={<PenLine aria-hidden />} />
          <RowCard href="/interview" title={tInterview('title')} titleMr={tInterview('titleMr')} icon={<Mic aria-hidden />} />
          <RowCard href="/settings" title={tSettings('title')} titleMr={tSettings('titleMr')} icon={<Settings aria-hidden />} />
        </div>
      </Section>
    </LearningPage>
  );
}
