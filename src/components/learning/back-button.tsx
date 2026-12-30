'use client';

import { ArrowLeft } from 'lucide-react';
import type { Route } from 'next';
import { AppLink } from '@/components/common/AppLink';
import { useRouter } from 'next/navigation';
import type { MouseEvent } from 'react';

/** Goes to the page the learner came from. Opened from outside the app, there is none: then it goes to `parent`. */
export function BackButton({ parent, label }: { parent: Route; label: string }) {
  const router = useRouter();

  // `navigation` counts only this app's pages. Older browsers don't have it and go to `parent`.
  const onClick = (event: MouseEvent) => {
    // Opening in a new tab keeps working as for any link.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const { navigation } = window as { navigation?: { canGoBack: boolean | null } };
    if (!navigation?.canGoBack) return;
    event.preventDefault();
    router.back();
  };

  return (
    <AppLink
      href={parent}
      onClick={onClick}
      aria-label={label}
      title={label}
      className="-mr-1 grid size-10 shrink-0 place-items-center rounded-sm border bg-card text-ink-secondary transition-colors hover:bg-accent hover:text-ink focus-visible:shadow-focus focus-visible:outline-none"
    >
      <ArrowLeft size={18} aria-hidden />
    </AppLink>
  );
}
