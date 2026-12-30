'use client';

import { useTranslation } from 'react-i18next';
import type { QuizTexts } from './generate';

export function useQuizTexts(): QuizTexts {
  const { t } = useTranslation('Quiz');
  return {
    askMarathi: t('askMarathi'),
    askEnglish: t('askEnglish'),
    askDefinition: t('askDefinition'),
    askBlank: t('askBlank'),
    askSynonym: t('askSynonym'),
    askAntonym: t('askAntonym'),
  };
}
