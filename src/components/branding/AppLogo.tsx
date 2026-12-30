import { cn } from '@/lib/utils';

/** The app's mark: अ and A side by side. */
export function AppLogo({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('grid size-9 shrink-0 place-items-center rounded-sm bg-selected text-label-lg text-on-selected', className)}>
      अA
    </span>
  );
}
