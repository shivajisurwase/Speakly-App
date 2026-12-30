import type { ReactNode } from 'react';
import { Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface InfoTooltipProps {
  content: ReactNode;
  className?: string;
}

/** An "i" icon that shows `content` on hover / keyboard focus. */
export function InfoTooltip({ content, className }: InfoTooltipProps) {
  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        {/* A span, not a button: a disabled <fieldset> would disable a button and block the hover. */}
        <TooltipTrigger asChild>
          <span
            tabIndex={0}
            aria-label="More info"
            className={cn(
              'inline-flex shrink-0 cursor-help rounded-sm p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring',
              className
            )}
          >
            <Info className="h-3.5 w-3.5" />
          </span>
        </TooltipTrigger>
        <TooltipContent align="end" className="max-w-xs border bg-popover text-[11px] leading-snug text-popover-foreground shadow-md">
          {content}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
