import { Bookmark, Settings } from 'lucide-react';
import { AppLink } from '@/components/common/AppLink';
import { AppLogo } from '@/components/branding/AppLogo';
import { SearchBar } from '@/features/search/search-bar';
import { getT } from '@/lib/i18n/server';
import { ThemeToggle } from './theme-toggle';

const ICON_LINK =
  'hidden size-9 place-items-center rounded-sm text-foreground transition-colors hover:bg-accent focus-visible:shadow-focus focus-visible:outline-none md:grid';

/** Rendered on the server; only the interactive parts are Client Components. */
export async function Header() {
  const t = await getT('Common');
  const tLayout = await getT('Layout');

  return (
    <header className="h-14 shrink-0 border-b bg-background px-3 sm:px-4">
      <div className="flex h-full items-center gap-3">
        <AppLink href="/dashboard" aria-label={t('goToDashboard')} className="shrink-0 rounded-sm md:hidden">
          <AppLogo />
        </AppLink>
        <div className="min-w-0 flex-1">
          <SearchBar />
        </div>
        <div className="flex items-center gap-1">
          <AppLink href="/saved" aria-label={tLayout('openSaved')} className={ICON_LINK}>
            <Bookmark size={20} aria-hidden />
          </AppLink>
          <ThemeToggle />
          {/* Phones: these two are on the Profile page, in the bottom bar. */}
          <AppLink href="/settings" aria-label={tLayout('openSettings')} className={ICON_LINK}>
            <Settings size={20} aria-hidden />
          </AppLink>
        </div>
      </div>
    </header>
  );
}
