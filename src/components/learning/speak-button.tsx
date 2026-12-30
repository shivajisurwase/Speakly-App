'use client';

import { Volume2 } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { ICON_BUTTON } from './bookmark-button';

const never = () => () => {};
const useCanSpeak = () => useSyncExternalStore(never, () => 'speechSynthesis' in window, () => true);

function speak(text: string) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = 'en-IN';
  speech.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}

/** Reads English aloud with the voice built into the device. Hidden where there is none. */
export function SpeakButton({ text, className }: { text: string; className?: string }) {
  const { t } = useTranslation('Shared');
  if (!useCanSpeak()) return null;

  return (
    <button type="button" aria-label={t('listen', { name: text })} onClick={() => speak(text)} className={cn(ICON_BUTTON, className)}>
      <Volume2 size={20} aria-hidden />
    </button>
  );
}
