import type { Metadata } from 'next';
import { LearningPage } from '@/components/learning/learning-page';
import { SettingsForm } from '@/features/settings/settings-form';
import { getT } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('Settings');
  return { title: t('title'), description: t('description') };
}

export default async function SettingsPage() {
  const t = await getT('Settings');

  return (
    <LearningPage section="settings" title={t('title')} titleMr={t('titleMr')}>
      <SettingsForm />
    </LearningPage>
  );
}
