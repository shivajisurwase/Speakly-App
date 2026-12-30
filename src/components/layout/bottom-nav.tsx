'use client';

import { AppLink } from '@/components/common/AppLink';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { MOBILE_MENUS } from '@/config/mobile-menus';
import { cn } from '@/lib/utils';

/** The main menu on phones, where the sidebar is hidden. */
export function BottomNav() {
  const { t } = useTranslation('Layout');
  const pathname = usePathname();

  return (
    <nav
      aria-label={t('mainMenu')}
      className="shrink-0 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {MOBILE_MENUS.map(({ key, href, icon: Icon, also }) => {
          const active = [href, ...also].some((path) => pathname === path || pathname.startsWith(`${path}/`));
          return (
            <li key={key}>
              <AppLink
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-16 flex-col items-center justify-center gap-0.5 text-caption transition-colors has-[[data-pending]]:text-primary',
                  active ? 'text-primary' : 'text-ink-secondary'
                )}
              >
                <span
                  className={cn(
                    'grid h-7 w-12 place-items-center rounded-pill transition-colors',
                    active && 'bg-primary/15'
                  )}
                >
                  <Icon size={21} aria-hidden />
                </span>
                {t(`tabs.${key}`)}
              </AppLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
