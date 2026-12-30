import type { InitOptions } from 'i18next';
import type en from '@/locales/en.json';

export const DEFAULT_LOCALE = 'en';

/** The English file sets the namespaces and keys every language must have. */
export type Messages = typeof en;
export type Namespace = keyof Messages;

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'Common';
    resources: Messages;
  }
}

/** Shared by the server and browser instances, so both render the same text. */
export const i18nOptions = (locale: string, messages: Messages): InitOptions => ({
  lng: locale,
  fallbackLng: DEFAULT_LOCALE,
  defaultNS: 'Common',
  resources: { [locale]: messages },
  // React already escapes what it renders.
  interpolation: { escapeValue: false },
  initAsync: false,
});
