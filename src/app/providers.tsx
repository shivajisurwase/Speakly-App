'use client';

import { ThemeProvider } from 'next-themes';
import type { ReactNode } from 'react';
import { Toaster } from 'sonner';
import { I18nProvider } from '@/lib/i18n/provider';
import type { Messages } from '@/lib/i18n/settings';
import { StoreProvider } from '@/store/provider';

type ProvidersProps = { locale: string; messages: Messages; children: ReactNode };

export function Providers({ locale, messages, children }: ProvidersProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" disableTransitionOnChange>
      <I18nProvider locale={locale} messages={messages}>
        <StoreProvider>
          <Toaster position="top-center" style={{ zIndex: 'var(--z-toast)' }} />
          {children}
        </StoreProvider>
      </I18nProvider>
    </ThemeProvider>
  );
}
