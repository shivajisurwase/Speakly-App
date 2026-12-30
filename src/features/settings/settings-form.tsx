'use client';

import { Trash2, Volume2 } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Panel, Section } from '@/components/learning/bits';
import { Chips } from '@/components/learning/filters';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { LevelPicker } from '@/features/learning/lesson-path';
import { useConfirm } from '@/hooks/use-confirm';
import { canSpeak, onVoicesChange } from '@/lib/speak';
import { useAppDispatch } from '@/store/hooks';
import { DAILY_GOALS, useSettings } from '@/store/settings-store';
import { progressReset } from '@/store/slices/progress-slice';

const THEMES = ['light', 'dark', 'system'] as const;

export function SettingsForm() {
  const { t } = useTranslation('Settings');
  const { t: tCommon } = useTranslation('Common');
  const { theme, setTheme } = useTheme();
  const dispatch = useAppDispatch();
  const isReady = useSettings((state) => state.isReady);
  const goal = useSettings((state) => state.dailyGoal);
  const setDailyGoal = useSettings((state) => state.setDailyGoal);
  const hasMarathiVoice = useSettings((state) => state.hasMarathiVoice);
  const setHasMarathiVoice = useSettings((state) => state.setHasMarathiVoice);
  const canSpeakMarathi = useSyncExternalStore(onVoicesChange, () => canSpeak('mr'), () => true);
  const { confirm, ConfirmationDialog } = useConfirm();

  const reset = async () => {
    const isSure = await confirm({ title: t('reset'), description: t('resetConfirm'), confirmLabel: t('reset'), cancelLabel: tCommon('cancel') });
    if (!isSure) return;
    dispatch(progressReset());
    toast.success(t('resetDone'));
  };

  return (
    <div className="space-y-6">
      <Section title={t('theme')}>
        {/* The server doesn't know the theme, so none is marked until the settings are read. */}
        <Chips label={t('theme')} options={THEMES.map((value) => ({ value: value as string, label: t(value) }))} value={(isReady && theme) || ''} onChange={setTheme} />
      </Section>
      <Section title={t('voice')}>
        <Panel>
          <label className="flex cursor-pointer items-center gap-3">
            <Volume2 size={20} className="shrink-0 text-brand-teal-text" aria-hidden />
            <span className="min-w-0 flex-1">
              <span className="block text-label-lg text-ink">{t('marathiVoice')}</span>
              <span id="marathi-voice-text" className="block text-body-sm text-ink-secondary">
                {t(canSpeakMarathi ? 'marathiVoiceText' : 'marathiVoiceMissing')}
              </span>
            </span>
            <Switch
              aria-label={t('marathiVoice')}
              aria-describedby="marathi-voice-text"
              checked={hasMarathiVoice}
              onCheckedChange={setHasMarathiVoice}
            />
          </label>
        </Panel>
      </Section>
      <Section title={t('level')}>
        <LevelPicker />
      </Section>
      <Section title={t('goal')}>
        <Chips
          label={t('goal')}
          options={DAILY_GOALS.map((value) => ({ value: String(value), label: t('goalWords', { total: value }) }))}
          value={String(goal)}
          onChange={(value) => setDailyGoal(Number(value))}
        />
      </Section>
      <Section title={t('reset')}>
        <Panel className="flex flex-wrap items-center justify-between gap-3">
          <p className="min-w-0 flex-1 basis-60 text-body-sm text-ink-secondary">{t('resetText')}</p>
          <Button variant="outline" className="text-danger-text" icon={<Trash2 />} onClick={reset}>
            {t('reset')}
          </Button>
        </Panel>
      </Section>
      {ConfirmationDialog}
    </div>
  );
}
