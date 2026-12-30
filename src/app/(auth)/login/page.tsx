import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AppLogo } from '@/components/branding/AppLogo';
import { BrandWaves } from '@/features/auth/components/brand-waves';
import { ClientFleet } from '@/features/auth/components/client-fleet';
import { LoginForm } from '@/features/auth/components/login-form';
import { LOGIN_FEATURES } from '@/features/auth/components/login-features';
import { SessionExpiredNotice } from '@/features/auth/components/session-expired-notice';
import { getT } from '@/lib/i18n/server';
import { cn } from '@/lib/utils';
import styles from './login.module.css';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('Login');
  return { title: t('metaTitle') };
}

/** Every client's app wired to the one console on the left, the form and the brand band on the right half. */
export default async function LoginPage() {
  const t = await getT('Login');
  const tCommon = await getT('Common');

  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-hidden bg-surface-page text-ink">
      <BrandWaves
        className={cn(
          styles.reveal,
          'pointer-events-none absolute right-0 -z-10 max-lg:bottom-0 max-lg:w-full lg:top-[24%] lg:w-1/2'
        )}
      />
      {/* Reads the query string, so only this part waits for the request; the rest of the page is static. */}
      <Suspense>
        <SessionExpiredNotice />
      </Suspense>

      <header className="flex items-center gap-3 px-6 py-6 sm:px-12 xl:px-20">
        <AppLogo />
        <span className="text-heading-3">{tCommon('appName')}</span>
      </header>

      <main className="flex flex-1 flex-col gap-8 px-4 pb-8 sm:px-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:pb-16 xl:px-20">
        <div className={cn(styles.rise, 'min-w-0 px-2 sm:px-0 lg:max-w-[740px] lg:flex-1')}>
          <h1 className="text-balance text-heading-3 font-medium sm:text-heading-2 sm:font-medium xl:text-heading-1 xl:font-medium">
            {t('headline')}
          </h1>
          <p className="mt-3 text-body text-ink-secondary xl:text-body-lg">{t('tagline')}</p>

          {/* Desktop only, so the login form stays in view on phones and tablets. Short screens also drop the cards. */}
          <ClientFleet consoleLabel={t('console')} className="mt-8 hidden lg:block" />

          <ul className="mt-6 hidden grid-cols-3 gap-3 lg:[@media(min-height:760px)]:grid xl:gap-4">
            {LOGIN_FEATURES.map(({ key, icon: Icon }) => (
              <li key={key} className="rounded-md border border-border bg-surface-raised p-4 shadow-sm">
                <p className="flex items-center gap-2 text-label xl:text-label-lg">
                  <Icon size={18} className="shrink-0 text-brand-teal-text" aria-hidden />
                  {t(`feature.${key}.label`)}
                </p>
                <p className="mt-1 text-body-sm text-ink-secondary xl:text-body">{t(`feature.${key}.copy`)}</p>
              </li>
            ))}
          </ul>
        </div>

        <div
          className={cn(
            styles.rise,
            'w-full max-w-[420px] shrink-0 self-center rounded-lg border border-border bg-card px-6 py-8 shadow-lg sm:px-9'
          )}
        >
          <LoginForm />
        </div>
      </main>
    </div>
  );
}
