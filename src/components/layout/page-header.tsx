import * as React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { _isNotEmpty } from '@/lib/plugins';
import { ChartCandlestick, type LucideIcon } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export interface CustomButton {
  id: string;
  label?: string;
  tooltip?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link' | 'purple' | 'success' | 'primary';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  className?: string;
}

export interface PageHeaderProps {
  title: string;
  description?: string;
  buttons?: CustomButton[];
  icon?: LucideIcon;
  /** Custom elements (e.g. a popover trigger) shown before the buttons. */
  actions?: React.ReactNode;
}

export function PageHeader({ title, description, buttons = [], icon: Icon = ChartCandlestick, actions }: PageHeaderProps) {
  return (
    <div className="page-header flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-md bg-card border border-border/60 shadow-sm">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="w-8 h-8 rounded-sm flex items-center justify-center shrink-0 ring-1 bg-primary/10 text-primary ring-primary/20">
          <Icon size={16} />
        </div>
        <div>
          <h1 className="text-sm font-semibold text-foreground leading-tight">{title}</h1>
          {description && (
            <p className="text-[11px] text-muted-foreground tracking-wider leading-tight mt-0.5">{description}</p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        {actions}
        {_isNotEmpty(buttons) &&
          <TooltipProvider>
            {buttons.map((val, idx) => {
              const resolvedSize = val.label ? val.size || 'sm' : 'icon';
              const tooltipText = val.tooltip ?? (!val.label ? val.id : undefined);
              const btn = (
                <Button
                  key={val.id + idx}
                  variant={val.variant || 'default'}
                  size={resolvedSize}
                  disabled={val.disabled}
                  loading={val.loading}
                  onClick={val.onClick}
                  className={cn(val.className)}
                  icon={val.icon}
                >
                  {val.label}
                </Button>
              );
              if (!tooltipText) return <React.Fragment key={val.id + idx}>{btn}</React.Fragment>;
              return (
                <Tooltip key={val.id + idx}>
                  <TooltipTrigger asChild>{btn}</TooltipTrigger>
                  <TooltipContent>{tooltipText}</TooltipContent>
                </Tooltip>
              );
            })}
          </TooltipProvider>
        }
      </div>
    </div>
  );
}
