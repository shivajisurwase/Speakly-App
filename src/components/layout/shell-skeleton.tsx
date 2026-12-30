import { getT } from '@/lib/i18n/server';

/** The empty frame of the admin layout, in the same sizes, so nothing moves when the real one arrives. */
export async function ShellSkeleton() {
  const t = await getT('Common');

  return (
    <div role="status" aria-label={t('loading')} className="flex h-dvh overflow-hidden bg-background">
      <div className="hidden w-64 border-r border-border md:block">
        <div className="h-14 border-b shadow-md" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="h-14 border-b shadow-md" />
        <div className="flex-1 bg-surface-page" />
        <div className="h-16 border-t border-border md:hidden" />
      </div>
    </div>
  );
}
