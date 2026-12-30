import { cn } from '@/lib/utils';
import { Mr } from './bits';
import { SpeakButton } from './speak-button';

/** Marathi text with a button that reads it aloud. `className` styles the text. */
export function SpokenMr({ children, className }: { children: string; className?: string }) {
  return (
    <div className="flex items-start gap-2">
      <Mr as="p" className={cn('min-w-0 flex-1', className)}>
        {children}
      </Mr>
      <SpeakButton text={children} language="mr" className="-my-2 -mr-2" />
    </div>
  );
}
