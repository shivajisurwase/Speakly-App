"use client"

import { Fragment, useId, useMemo, useState, type KeyboardEvent, type ReactNode, type SyntheticEvent } from 'react';
import { Check, ChevronDown, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { FieldShell } from './FieldShell';
import { getDescribedBy, getErrorMessage, type FieldErrorLike } from './fieldUtils';

export interface SelectWithGroupOption<T extends string = string> {
  /** Must not be '' (it means "no value"). */
  value: T;
  label: ReactNode;
  /** Second line under the label, shown in the list only. */
  description?: ReactNode;
  /** What the closed box shows when this option is picked; defaults to the label. */
  selectedLabel?: ReactNode;
  /** Text the search matches; defaults to the label and description when they are plain text. */
  searchText?: string;
  disabled?: boolean;
  className?: string;
}

export interface SelectWithGroupGroup<T extends string = string> {
  label: ReactNode;
  options: SelectWithGroupOption<T>[];
  /** Text the search matches for every option in the group; defaults to the label when it is plain text. */
  searchText?: string;
}

export interface SelectWithGroupProps<T extends string = string> {
  groups: SelectWithGroupGroup<T>[];
  value: T | '';
  /** Called with '' when cleared; `option` is undefined then. */
  onChange: (value: T | '', option?: SelectWithGroupOption<T>) => void;
  placeholder?: ReactNode;

  /** Show the clear (x) button while a value is picked. Default true; off when `required` or `disabled`. */
  clearable?: boolean;
  /** Search box at the top of the list. Default true. */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Shown when there are no options at all. */
  emptyMessage?: ReactNode;
  /** Shown when a search matches nothing. */
  noResultsMessage?: ReactNode;
  /** Show how many options each group has, next to its heading. Default true. */
  showGroupCount?: boolean;

  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  'aria-label'?: string;

  /** FieldShell parts; without label, description and error the select renders bare. */
  label?: ReactNode;
  description?: ReactNode;
  error?: FieldErrorLike;
  className?: string;
  labelClassName?: string;

  size?: 'sm' | 'default';
  triggerClassName?: string;
  contentClassName?: string;
}

const plainText = (node: ReactNode) => (typeof node === 'string' || typeof node === 'number' ? String(node) : '');

/**
 * Dropdown whose options are listed under group headings, with a search box that filters options and groups
 * as you type (searching a group's name lists all of it). Controlled: `value` + `onChange`.
 * Use SelectField for a plain list; use this when options belong to groups.
 */
export function SelectWithGroup<T extends string = string>({
  groups,
  value,
  onChange,
  placeholder = 'Select an option',
  clearable = true,
  searchable = true,
  searchPlaceholder = 'Search...',
  emptyMessage = 'No options available',
  noResultsMessage = 'No results found',
  showGroupCount = true,
  id,
  name,
  disabled,
  required,
  'aria-label': ariaLabel,
  label,
  description,
  error,
  className,
  labelClassName,
  size = 'default',
  triggerClassName,
  contentClassName,
}: SelectWithGroupProps<T>) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const [open, setOpen] = useState(false);

  const allOptions = useMemo(() => groups.flatMap((g) => g.options), [groups]);
  const selected = allOptions.find((o) => o.value === value);

  const canClear = clearable && !required && !disabled && !!value;
  const errorMessage = getErrorMessage(error);
  const hasShell = !!(label || description || errorMessage);

  const select = (next: T | '') => {
    onChange(next, allOptions.find((o) => o.value === next));
    setOpen(false);
  };

  // The trigger opens on pointerdown; swallow it so clearing doesn't open the list.
  const stop = (e: SyntheticEvent) => {
    e.stopPropagation();
    e.preventDefault();
  };

  const onTriggerKeyDown = (e: KeyboardEvent) => {
    if (canClear && (e.key === 'Backspace' || e.key === 'Delete')) {
      e.preventDefault();
      select('');
    }
  };

  const control = (
    <Popover open={open} onOpenChange={setOpen}>
      {name && <input type="hidden" name={name} value={value} />}
      <PopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          id={fieldId}
          aria-label={ariaLabel}
          aria-expanded={open}
          aria-invalid={!!errorMessage || undefined}
          aria-required={required || undefined}
          aria-describedby={
            hasShell ? getDescribedBy(fieldId, { hasError: !!errorMessage, hasHelper: !!description }) : undefined
          }
          disabled={disabled}
          onKeyDown={onTriggerKeyDown}
          className={cn(
            // Same look as the app's Select trigger.
            'flex w-full items-center justify-between gap-2 whitespace-nowrap rounded-sm border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background',
            'focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-disabled',
            size === 'sm' ? 'h-7 text-xs' : 'h-control-md',
            errorMessage && 'border-danger focus:ring-danger/40',
            triggerClassName
          )}
        >
          <span className={cn('min-w-0 flex-1 truncate text-left', !selected && 'text-muted-foreground')}>
            {selected ? (selected.selectedLabel ?? selected.label) : placeholder}
          </span>
          {canClear && (
            <span
              role="button"
              aria-label="Clear selection"
              title="Clear"
              className="flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-xs text-muted-foreground hover:bg-muted hover:text-foreground"
              onPointerDown={stop}
              onMouseDown={stop}
              onClick={(e) => {
                stop(e);
                select('');
              }}
            >
              <X className="h-3 w-3" />
            </span>
          )}
          <ChevronDown className={cn('h-4 w-4 shrink-0 opacity-50 transition-transform', open && 'rotate-180')} />
        </button>
      </PopoverTrigger>

      <PopoverContent align="start" className={cn('w-[var(--radix-popover-trigger-width)] min-w-[260px] p-0', contentClassName)}>
        <Command
          // Match only the label / description / group text, never the option value (often a GUID).
          filter={(_, search, keywords) => (keywords?.join(' ').includes(search.trim().toLowerCase()) ? 1 : 0)}
        >
          {searchable && <CommandInput placeholder={searchPlaceholder} />}
          <CommandList className="max-h-72">
            <CommandEmpty>{allOptions.length ? noResultsMessage : emptyMessage}</CommandEmpty>
            {groups.map((group, groupIndex) => {
              const groupText = group.searchText ?? plainText(group.label);
              return (
                <Fragment key={groupIndex}>
                  {groupIndex > 0 && <CommandSeparator className="my-1" />}
                  <CommandGroup
                    heading={
                      <span className="flex items-center gap-2 rounded-sm border-l-2 border-primary bg-primary/10 px-2 py-1 text-xs font-semibold text-foreground">
                        {group.label}
                        {showGroupCount && (
                          <span className="ml-auto rounded-full bg-background/60 px-1.5 text-[10px] font-medium tabular-nums text-muted-foreground">
                            {group.options.length}
                          </span>
                        )}
                      </span>
                    }
                    className="[&_[cmdk-group-heading]]:px-0 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-0"
                  >
                    {group.options.map((o) => (
                      <CommandItem
                        key={o.value}
                        value={o.value}
                        keywords={[
                          `${o.searchText ?? `${plainText(o.label)} ${plainText(o.description)}`} ${groupText}`.toLowerCase(),
                        ]}
                        disabled={o.disabled}
                        className={cn('pl-5 pr-8', o.className)}
                        onSelect={() => select(o.value)}
                      >
                        <span className="flex min-w-0 flex-1 flex-col">
                          <span>{o.label}</span>
                          {o.description && <span className="text-xs text-muted-foreground">{o.description}</span>}
                        </span>
                        {o.value === value && <Check className="absolute right-2 h-4 w-4 text-primary" />}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </Fragment>
              );
            })}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );

  if (!hasShell) return control;

  return (
    <FieldShell
      id={fieldId}
      label={label}
      required={required}
      description={description}
      error={error}
      className={className}
      labelClassName={labelClassName}
    >
      {control}
    </FieldShell>
  );
}
