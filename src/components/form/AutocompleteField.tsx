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
import type { SelectFieldOption } from './SelectField';

export interface AutocompleteOption<T extends string = string> extends SelectFieldOption<T> {
  /** Text the search matches; defaults to the label and description when they are plain text. */
  searchText?: string;
}

export interface AutocompleteGroup<T extends string = string> {
  label: ReactNode;
  options: AutocompleteOption<T>[];
  /** Text the search matches for every option in the group; defaults to the label when it is plain text. */
  searchText?: string;
}

export type AutocompleteItem<T extends string = string> = AutocompleteOption<T> | AutocompleteGroup<T>;

export interface AutocompleteFieldProps<T extends string = string> {
  /** Plain options, groups of options, or both. Same option shape as SelectField. */
  options: AutocompleteItem<T>[];
  value: T | '';
  /** Called with '' when cleared; `option` is undefined then. */
  onChange: (value: T | '', option?: AutocompleteOption<T>) => void;
  placeholder?: ReactNode;

  /** Show the clear (x) button while a value is picked. Default true; off when `required` or `disabled`. */
  clearable?: boolean;
  searchPlaceholder?: string;
  /** Shown when there are no options at all. */
  emptyMessage?: ReactNode;
  /** Shown when a search matches nothing. */
  noResultsMessage?: ReactNode;
  /** Show how many options each group has, next to its heading. Default true. */
  showGroupCount?: boolean;

  id?: string;
  /** Renders a hidden input so the value posts with a plain <form>. */
  name?: string;
  disabled?: boolean;
  required?: boolean;
  'aria-label'?: string;

  /** FieldShell parts; without label, description and error the field renders bare. */
  label?: ReactNode;
  description?: ReactNode;
  error?: FieldErrorLike;
  className?: string;
  labelClassName?: string;

  size?: 'sm' | 'default';
  triggerClassName?: string;
  contentClassName?: string;
}

const isGroup = <T extends string>(item: AutocompleteItem<T>): item is AutocompleteGroup<T> => 'options' in item;
const plainText = (node: ReactNode) => (typeof node === 'string' || typeof node === 'number' ? String(node) : '');

/**
 * Searchable dropdown: a select-style box that opens a list with a search box on top, filtering as you type.
 * Takes plain options and/or groups (searching a group's name lists all of it). Controlled: `value` + `onChange`;
 * inside react-hook-form wrap it in ControlledFormField.
 */
export function AutocompleteField<T extends string = string>({
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  clearable = true,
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
}: AutocompleteFieldProps<T>) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const [open, setOpen] = useState(false);

  // Plain options are listed first, then each group under its heading.
  const plainOptions = useMemo(() => options.filter((item): item is AutocompleteOption<T> => !isGroup(item)), [options]);
  const groups = useMemo(() => options.filter((item): item is AutocompleteGroup<T> => isGroup(item)), [options]);
  const allOptions = useMemo(() => [...plainOptions, ...groups.flatMap((g) => g.options)], [plainOptions, groups]);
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

  const renderOption = (o: AutocompleteOption<T>, groupText = '') => {
    const Icon = o.icon;
    return (
      <Fragment key={o.value}>
        <CommandItem
          value={o.value}
          keywords={[`${o.searchText ?? `${plainText(o.label)} ${plainText(o.description)}`} ${groupText}`.toLowerCase()]}
          disabled={o.disabled}
          className={cn('pr-8', o.className)}
          style={o.style}
          onSelect={() => select(o.value)}
        >
          <span className="flex w-full min-w-0 items-center gap-2">
            {Icon && <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />}
            <span className="flex min-w-0 flex-1 flex-col">
              <span>{o.label}</span>
              {o.description && <span className="text-xs text-muted-foreground">{o.description}</span>}
            </span>
            {o.meta !== undefined && <span className="ml-auto text-xs tabular-nums text-muted-foreground">{o.meta}</span>}
          </span>
          {o.value === value && <Check className="absolute right-2 h-4 w-4 text-primary" />}
        </CommandItem>
        {o.separatorAfter && <CommandSeparator className="my-1" />}
      </Fragment>
    );
  };

  const selectedContent = (() => {
    if (!selected) return placeholder;
    if (selected.selectedLabel !== undefined) return selected.selectedLabel;
    const Icon = selected.icon;
    return Icon ? (
      <span className="flex items-center gap-2">
        <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
        {selected.label}
      </span>
    ) : (
      selected.label
    );
  })();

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
          <span className={cn('min-w-0 flex-1 truncate text-left', !selected && 'text-muted-foreground')}>{selectedContent}</span>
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

      <PopoverContent align="start" className={cn('w-[var(--radix-popover-trigger-width)] min-w-[220px] p-0', contentClassName)}>
        <Command
          // Match only the label / description / group text, never the option value (often a GUID).
          filter={(_, search, keywords) => (keywords?.join(' ').includes(search.trim().toLowerCase()) ? 1 : 0)}
        >
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList className="max-h-72">
            <CommandEmpty>{allOptions.length ? noResultsMessage : emptyMessage}</CommandEmpty>
            {plainOptions.length > 0 && <CommandGroup>{plainOptions.map((o) => renderOption(o))}</CommandGroup>}
            {groups.map((item, i) => {
              const groupText = item.searchText ?? plainText(item.label);
              return (
                <Fragment key={`group-${i}`}>
                  {(i > 0 || plainOptions.length > 0) && <CommandSeparator className="my-1" />}
                  <CommandGroup
                    heading={
                      <span className="flex items-center gap-2 rounded-sm border-l-2 border-primary bg-primary/10 px-2 py-1 text-xs font-semibold text-foreground">
                        {item.label}
                        {showGroupCount && (
                          <span className="ml-auto rounded-full bg-background/60 px-1.5 text-[10px] font-medium tabular-nums text-muted-foreground">
                            {item.options.length}
                          </span>
                        )}
                      </span>
                    }
                    className="[&_[cmdk-group-heading]]:px-0 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-0"
                  >
                    {item.options.map((o) => renderOption(o, groupText))}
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
