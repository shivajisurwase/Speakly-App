import 'server-only';
import { createInstance } from 'i18next';
import { cacheLife, cacheTag } from 'next/cache';
import { cache } from 'react';
import { DEFAULT_LOCALE, i18nOptions, type Messages, type Namespace } from './settings';

/**
 * The texts of one language, cached across requests. To load them from the API, fetch them here: the cache then keeps
 * them until `updateTag('translations')` is called from a Server Action.
 */
export async function getMessages(locale: string): Promise<Messages> {
  'use cache';
  cacheLife('max');
  cacheTag('translations');
  return (await import(`@/locales/${locale}.json`)).default;
}

const getInstance = cache(async (locale: string) => {
  const instance = createInstance();
  await instance.init(i18nOptions(locale, await getMessages(locale)));
  return instance;
});

/** `t` for Server Components, Server Actions and metadata. Client Components use `useTranslation`. */
export async function getT<N extends Namespace>(namespace: N) {
  return (await getInstance(DEFAULT_LOCALE)).getFixedT(null, namespace);
}
