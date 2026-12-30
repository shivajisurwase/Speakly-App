'use client';

import { createInstance } from 'i18next';
import { useState, type ReactNode } from 'react';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import { i18nOptions, type Messages } from './settings';

type I18nProviderProps = { locale: string; messages: Messages; children: ReactNode };

export function I18nProvider({ locale, messages, children }: I18nProviderProps) {
  const [instance] = useState(() => {
    const i18n = createInstance().use(initReactI18next);
    void i18n.init({ ...i18nOptions(locale, messages), react: { useSuspense: false } });
    return i18n;
  });

  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}
