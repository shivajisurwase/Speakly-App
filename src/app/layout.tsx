import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Noto_Sans_Devanagari } from 'next/font/google';
import type { ReactNode } from 'react';
import { getMessages, getT } from '@/lib/i18n/server';
import { DEFAULT_LOCALE } from '@/lib/i18n/settings';
import { Providers } from './providers';
import 'animate.css';
import './globals.css';

const geistSans = Geist({ subsets: ['latin', 'latin-ext'], variable: '--font-geist-sans' });
const geistMono = Geist_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-geist-mono', preload: false });
// Geist has no Marathi letters; the browser takes those from this one.
const devanagari = Noto_Sans_Devanagari({ subsets: ['devanagari'], variable: '--font-devanagari' });

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT('Common');
  const name = t('appName');
  return {
    title: { default: name, template: `%s | ${name}` },
    description: t('appDescription'),
    applicationName: name,
    openGraph: { type: 'website', siteName: name, title: name, description: t('appDescription') },
  };
}

export const viewport: Viewport = {
  // Lets the bottom bar keep clear of the home indicator on iPhones.
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f6f8' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0d10' },
  ],
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const messages = await getMessages(DEFAULT_LOCALE);

  return (
    // next-themes sets the theme class on <html> before React starts, so the two differ on purpose.
    <html lang={DEFAULT_LOCALE} className={`${geistSans.variable} ${geistMono.variable} ${devanagari.variable}`} suppressHydrationWarning>
      <body>
        <Providers locale={DEFAULT_LOCALE} messages={messages}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
