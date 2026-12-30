"use client"

import {
  Fragment,
  useCallback,
  useId,
  useMemo,
  useState,
  type ComponentType,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { FieldShell } from './FieldShell';
import { getDescribedBy, getErrorMessage, type FieldErrorLike } from './fieldUtils';

export interface SelectFieldOption<T extends string = string> {
  /** Must not be '' (Radix reserves it for "no value"). */
  value: T;
  label: ReactNode;
  /** Second line under the label, shown in the list only. */
  description?: ReactNode;
  /** Icon before the label, in the list and the trigger. */
  icon?: ComponentType<{ className?: string }>;
  /** Right-aligned extra in the list only, e.g. a count. */
  meta?: ReactNode;
  /** What the trigger shows when this option is picked; defaults to icon + label. */
  selectedLabel?: ReactNode;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Draws a separator line after this option. */
  separatorAfter?: boolean;
}

export interface SelectFieldGroup<T extends string = string> {
  label: ReactNode;
  options: SelectFieldOption<T>[];
}

export type SelectFieldItem<T extends string = string> = SelectFieldOption<T> | SelectFieldGroup<T>;

export interface SelectFieldProps<T extends string = string> {
  options: SelectFieldItem<T>[];
  /** Controlled value. Leave undefined (and use `defaultValue`) for an uncontrolled select. */
  value?: T | '';
  defaultValue?: T | '';
  /** Also called with `clearValue` when the selection is cleared; `option` is undefined when nothing matches. */
  onChange?: (value: T, option?: SelectFieldOption<T>) => void;
  placeholder?: string;

  /** Show the clear (x) button while a value is selected. Default true; off when `required` or `disabled`. */
  clearable?: boolean;
  /** Value the clear button resets to, e.g. 'all' for a filter. Default '' (shows the placeholder). */
  clearValue?: T | '';
  /** Called after a clear, alongside `onChange`. */
  onClear?: () => void;

  id?: string;
  /** Renders a hidden native select so the value posts with a plain <form>. */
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
  /** Custom trigger content for the selected option. */
  renderValue?: (option: SelectFieldOption<T>) => ReactNode;
  /** Custom list content for an option (replaces icon/label/description/meta). */
  renderOption?: (option: SelectFieldOption<T>) => ReactNode;
  emptyMessage?: ReactNode;

  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const isGroup = <T extends string>(item: SelectFieldItem<T>): item is SelectFieldGroup<T> => 'options' in item;

/**
 * App-wide dropdown on top of the Radix select primitive: options as data, clear button,
 * placeholder, label/error/description, sizes, groups, icons, descriptions and counts.
 * Works controlled (`value` + `onChange`), uncontrolled (`defaultValue`) and inside
 * react-hook-form via ControlledFormField.
 */
export function SelectField<T extends string = string>({
  options,
  value,
  defaultValue,
  onChange,
  placeholder,
  clearable = true,
  clearValue = '',
  onClear,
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
  renderValue,
  renderOption,
  emptyMessage = 'No options available',
  open,
  onOpenChange,
}: SelectFieldProps<T>) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const [innerValue, setInnerValue] = useState<T | ''>(defaultValue ?? '');
  const isControlled = value !== undefined;
  const current = isControlled ? value : innerValue;

  const flatOptions = useMemo(() => options.flatMap((item) => (isGroup(item) ? item.options : [item])), [options]);
  const selected = flatOptions.find((o) => o.value === current);

  const commit = useCallback(
    (next: T | '') => {
      if (!isControlled) setInnerValue(next);
      onChange?.(next as T, flatOptions.find((o) => o.value === next));
    },
    [isControlled, onChange, flatOptions]
  );

  const canClear = clearable && !required && !disabled && !!current && current !== clearValue;

  const clear = () => {
    commit(clearValue);
    onClear?.();
  };

  // The trigger opens on pointerdown (mouse) and click (touch); swallow both so clearing doesn't open the list.
  const stop = (e: SyntheticEvent) => {
    e.stopPropagation();
    e.preventDefault();
  };

  const onTriggerKeyDown = (e: KeyboardEvent) => {
    if (canClear && (e.key === 'Backspace' || e.key === 'Delete')) {
      e.preventDefault();
      clear();
    }
  };

  const errorMessage = getErrorMessage(error);
  const hasShell = !!(label || description || errorMessage);

  const renderItem = (o: SelectFieldOption<T>) => {
    const Icon = o.icon;
    return (
      <Fragment key={o.value}>
        <SelectItem value={o.value} disabled={o.disabled} className={o.className} style={o.style}>
          {renderOption ? (
            renderOption(o)
          ) : (
            <span className="flex w-full items-center gap-2">
              {Icon && <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />}
              <span className="flex min-w-0 flex-1 flex-col">
                <span>{o.label}</span>
                {o.description && <span className="text-xs text-muted-foreground">{o.description}</span>}
              </span>
              {o.meta !== undefined && <span className="ml-auto text-xs tabular-nums text-muted-foreground">{o.meta}</span>}
            </span>
          )}
        </SelectItem>
        {o.separatorAfter && <SelectSeparator />}
      </Fragment>
    );
  };

  const selectedContent = (() => {
    if (!selected) return undefined;
    if (renderValue) return renderValue(selected);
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
    <Select
      // An unknown value shows the placeholder instead of an empty trigger.
      value={selected ? current : ''}
      onValueChange={(v) => commit(v as T)}
      disabled={disabled}
      required={required}
      name={name}
      open={open}
      onOpenChange={onOpenChange}
    >
      <SelectTrigger
        id={fieldId}
        aria-label={ariaLabel}
        aria-invalid={!!errorMessage || undefined}
        aria-required={required || undefined}
        aria-describedby={
          hasShell ? getDescribedBy(fieldId, { hasError: !!errorMessage, hasHelper: !!description }) : undefined
        }
        onKeyDown={onTriggerKeyDown}
        className={cn(
          'gap-2',
          size === 'sm' ? 'h-7 text-xs' : 'h-control-md',
          errorMessage && 'border-danger focus:ring-danger/40',
          triggerClassName
        )}
      >
        <SelectValue placeholder={placeholder}>{selectedContent}</SelectValue>
        {/* A div, not a span: the trigger applies line-clamp to its direct span children. */}
        {canClear && (
          <div
            role="button"
            aria-label="Clear selection"
            title="Clear"
            className="ml-auto flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-xs text-muted-foreground hover:bg-muted hover:text-foreground"
            onPointerDown={stop}
            onMouseDown={stop}
            onClick={(e) => {
              stop(e);
              clear();
            }}
          >
            <X className="h-3 w-3" />
          </div>
        )}
      </SelectTrigger>
      <SelectContent className={contentClassName}>
        {flatOptions.length === 0 ? (
          <div className="px-2 py-1.5 text-sm text-muted-foreground">{emptyMessage}</div>
        ) : (
          options.map((item, i) =>
            isGroup(item) ? (
              <SelectGroup key={`group-${i}`}>
                <SelectLabel className="text-xs text-muted-foreground">{item.label}</SelectLabel>
                {item.options.map(renderItem)}
              </SelectGroup>
            ) : (
              renderItem(item)
            )
          )
        )}
      </SelectContent>
    </Select>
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
