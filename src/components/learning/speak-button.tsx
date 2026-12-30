'use client';

import { Volume2 } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { canSpeak, onVoicesChange, speak, type SpokenLanguage } from '@/lib/speak';
import { cn } from '@/lib/utils';
import { useSettings } from '@/store/settings-store';
import { ICON_BUTTON } from './bookmark-button';

type SpeakButtonProps = { text: string; language?: SpokenLanguage; className?: string };

/** Reads the text aloud with a voice of the device (see src/lib/speak.ts). Hidden where there is none for the language, and for Marathi when switched off in Settings. */
export function SpeakButton({ text, language = 'en', className }: SpeakButtonProps) {
  const { t } = useTranslation('Shared');
  const isAvailable = useSyncExternalStore(onVoicesChange, () => canSpeak(language), () => language === 'en');
  // Not before the settings are read, so buttons that are switched off don't flash.
  const isOn = useSettings((state) => language === 'en' || (state.isReady && state.hasMarathiVoice));
  if (!isAvailable || !isOn) return null;

  const label = t(language === 'mr' ? 'listenMarathi' : 'listen', { name: text });
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => speak(text, language)}
      className={cn(ICON_BUTTON, language === 'mr' && 'text-brand-teal-text hover:text-brand-teal-text', className)}
    >
      <Volume2 size={20} aria-hidden />
    </button>
  );
}
