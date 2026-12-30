"use client"

import type { ComponentType, ReactNode } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

const TAB_STAGGER = 70;

export interface PanelTabItem {
  value: string;
  label: string;
  icon?: ComponentType<{ className?: string }>;
  /** One-line summary under the label; shown by the `card` variant only. */
  description?: string;
  content: ReactNode;
}

interface PanelTabsProps {
  tabs: PanelTabItem[];
  value: string;
  onValueChange: (value: string) => void;
  actions?: ReactNode;
  className?: string;
  /** Stretch the tabs to share the full row equally, however many there are. */
  fullWidth?: boolean;
  /** `pill`: compact rounded tabs. `card`: larger tiles with an icon badge and description, for top-level sections. */
  variant?: 'pill' | 'card';
}

export function PanelTabs({ tabs, value, onValueChange, actions, className, fullWidth = false, variant = 'pill' }: PanelTabsProps) {
  const isCard = variant === 'card';

  return (
    <Tabs value={value} onValueChange={onValueChange} className={cn('w-full', className)}>
      <div className={cn(isCard ? 'mb-5' : 'mb-6 border-b border-border/60')}>
        <div className={cn('flex items-center justify-between', !isCard && 'pb-4', (fullWidth || isCard) && 'gap-3')}>
          <TabsList
            className={cn(
              'h-auto flex-wrap justify-start gap-1 bg-transparent p-0',
              fullWidth && 'w-full flex-1 gap-2',
              // Equal columns that drop to fewer per row instead of squashing the descriptions.
              isCard && 'grid w-full flex-1 grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-2.5'
            )}
          >
            {tabs.map(({ value: tabValue, label, icon: Icon, description }, i) => (
              <TabsTrigger
                key={tabValue}
                value={tabValue}
                style={{ animationDelay: `${i * TAB_STAGGER}ms`, animationFillMode: 'backwards' }}
                className={cn(
                  'animate__animated animate__fadeInUp animate__faster group',
                  'transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.97] motion-reduce:transition-none',
                  isCard
                    ? [
                        'grid h-auto grid-cols-[auto_minmax(0,1fr)] items-center justify-start gap-x-3 gap-y-0.5 whitespace-normal rounded-md px-3.5 py-3 text-left',
                        'border border-border/60 bg-muted/40 hover:border-primary/40 active:scale-[0.99]',
                        'data-[state=active]:border-primary data-[state=active]:bg-primary/10 data-[state=active]:text-foreground data-[state=active]:shadow-none',
                      ]
                    : [
                        'h-8 rounded-full border border-border/60 bg-muted/40 px-3 text-xs font-medium text-foreground/80',
                        'hover:border-primary/30 hover:bg-primary/5 hover:text-foreground',
                        'data-[state=active]:border-primary/30 data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:font-semibold data-[state=active]:shadow-none',
                        // Equal shares of the row; min-w-fit wraps a tab to the next line rather than squashing its label.
                        fullWidth && 'h-9 min-w-fit flex-1 basis-0',
                      ]
                )}
              >
                {isCard ? (
                  <>
                    <span
                      className={cn(
                        'row-span-2 grid h-9 w-9 place-items-center rounded-sm bg-muted text-muted-foreground',
                        'transition-colors duration-200 group-hover:text-foreground',
                        'group-data-[state=active]:bg-primary group-data-[state=active]:text-primary-foreground'
                      )}
                    >
                      {Icon && <Icon className="h-4 w-4" />}
                    </span>
                    <span className="truncate text-sm font-semibold text-foreground">{label}</span>
                    {description && <span className="truncate text-xs font-normal text-muted-foreground">{description}</span>}
                  </>
                ) : (
                  <>
                    {Icon && (
                      <Icon className="mr-1.5 h-3.5 w-3.5 transition-transform duration-200 ease-out group-data-[state=active]:scale-110 motion-reduce:transition-none" />
                    )}
                    {label}
                  </>
                )}
              </TabsTrigger>
            ))}
          </TabsList>

          {actions}
        </div>
      </div>

      {tabs.map(({ value: tabValue, content }) => (
        <TabsContent key={tabValue} value={tabValue} className="animate__animated animate__fadeIn animate__faster mt-0">
          {content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
