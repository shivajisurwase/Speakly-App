"use client"

import {
  forwardRef,
  memo,
  useCallback,
  useId,
  useImperativeHandle,
  useRef,
  type ChangeEvent,
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type ForwardedRef,
  type ReactElement,
  type ReactNode,
  type RefAttributes,
} from 'react';
import {
  useController,
  useFormContext,
  type Control,
  type FieldError,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { FieldShell } from './FieldShell';
import { SelectField } from './SelectField';
import {
  getDescribedBy,
  getErrorMessage,
  resolveValidationState,
  SUCCESS_INPUT_CLASS,
  toPrimitiveError,
  type FieldErrorLike,
  type FieldValidationState,
} from './fieldUtils';

/**
 * Controlled fields: the parent owns the value and passes `value` + `onChange`, so they work with
 * useState, a store, or react-hook-form (through ControlledFormField). Every change re-renders the
 * owner; use the Uncontrolled* fields for plain text entry that needs none of that.
 */

interface ShellProps {
  label?: string;
  required?: boolean;
  description?: string;
  error?: FieldErrorLike;
  /** Classes for the wrapper around label + control + error. */
  shellClassName?: string;
}

/** What a ref on ControlledInput exposes. The value itself lives with the parent, so there is no get/set. */
export interface ControlledInputHandle {
  focus: () => void;
  blur: () => void;
  select: () => void;
  readonly element: HTMLInputElement | null;
}

export type ControlledInputProps<TName extends string = string> = Omit<
  ComponentPropsWithoutRef<'input'>,
  'name' | 'value' | 'defaultValue' | 'onChange'
> &
  Omit<ShellProps, 'description'> & {
    /** Typed by the generic, so `onValueChange` can hand it back as a key of the form's values. */
    name?: TName;
    value: string | number;
    /** Native change handler. */
    onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
    /**
     * Value-first change handler; `name` is '' when the field has none. Pass one stable callback
     * (useCallback + functional setState) to every field and React.memo re-renders only the field that changed:
     *   const onField = useCallback((v: string, n: keyof Form) => setForm((f) => ({ ...f, [n]: v })), []);
     */
    onValueChange?: (value: string, name: TName) => void;
    /** Shown under the input. */
    helperText?: ReactNode;
    /** Red / green border. An `error` message always shows as 'error'. */
    validationState?: FieldValidationState;
    /** Render only the input (still red on error); for a parent that already supplies a FieldShell. */
    bare?: boolean;
  };

function ControlledInputInner<TName extends string>(
  {
    id,
    name,
    label,
    required,
    helperText,
    error,
    validationState,
    shellClassName,
    className,
    bare,
    value,
    onChange,
    onValueChange,
    'aria-describedby': ariaDescribedBy,
    ...rest
  }: ControlledInputProps<TName>,
  ref: ForwardedRef<ControlledInputHandle>
) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const inputRef = useRef<HTMLInputElement>(null);

  useImperativeHandle(
    ref,
    () => ({
      focus: () => inputRef.current?.focus(),
      blur: () => inputRef.current?.blur(),
      select: () => inputRef.current?.select(),
      get element() {
        return inputRef.current;
      },
    }),
    []
  );

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      onChange?.(e);
      onValueChange?.(e.target.value, (name ?? '') as TName);
    },
    [onChange, onValueChange, name]
  );

  const state = resolveValidationState(error, validationState);
  const input = (
    <Input
      ref={inputRef}
      id={fieldId}
      name={name}
      value={value}
      error={toPrimitiveError(error, state)}
      aria-required={required || undefined}
      aria-describedby={
        bare
          ? ariaDescribedBy
          : getDescribedBy(fieldId, { hasError: !!getErrorMessage(error), hasHelper: !!helperText }, ariaDescribedBy)
      }
      className={cn(state === 'success' && SUCCESS_INPUT_CLASS, className)}
      {...rest}
      onChange={handleChange}
    />
  );
  if (bare) return input;

  return (
    <FieldShell
      id={fieldId}
      label={label}
      required={required}
      description={helperText}
      error={error}
      className={shellClassName}
    >
      {input}
    </FieldShell>
  );
}

const MemoControlledInput = memo(forwardRef(ControlledInputInner));
MemoControlledInput.displayName = 'ControlledInput';

/**
 * Text-like input whose value the parent owns. Use it when each keystroke must reach React state:
 * live validation, values that drive other UI, or form state kept in useState / a store.
 * Memoised, so it skips re-rendering when its props are unchanged; keep `error` a string (or stable object)
 * and the change handler stable for that to pay off.
 */
export const ControlledInput = MemoControlledInput as <TName extends string = string>(
  props: ControlledInputProps<TName> & RefAttributes<ControlledInputHandle>
) => ReactElement | null;

export interface ControlledSelectOption {
  value: string;
  label: ReactNode;
}

export interface ControlledSelectProps extends ShellProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: ControlledSelectOption[];
  placeholder?: string;
  disabled?: boolean;
  triggerClassName?: string;
  /** Clear (x) button; clearing calls `onChange('')`. Default true, off when `required`. */
  clearable?: boolean;
}

/** Thin wrapper over SelectField kept for existing callers and ControlledFormField. */
export function ControlledSelect({ shellClassName, ...props }: ControlledSelectProps) {
  return <SelectField {...props} className={shellClassName} />;
}

export interface ControlledSwitchProps extends ShellProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  color?: ComponentProps<typeof Switch>['color'];
  disabled?: boolean;
  /** Merged over the default bordered row. */
  className?: string;
  labelClassName?: string;
}

export function ControlledSwitch({
  id,
  label,
  description,
  error,
  shellClassName,
  checked,
  onChange,
  color,
  disabled,
  className,
  labelClassName,
}: ControlledSwitchProps) {
  return (
    <FieldShell description={description} error={error} className={shellClassName}>
      <label
        htmlFor={id}
        className={cn(
          'flex items-center justify-between gap-3 rounded-sm border border-border/60 px-3 py-2',
          error && 'border-danger',
          className
        )}
      >
        <span className={cn('text-sm text-foreground', labelClassName)}>{label}</span>
        <Switch id={id} checked={checked} color={color} disabled={disabled} onCheckedChange={onChange} />
      </label>
    </FieldShell>
  );
}

interface ControllerRenderArgs<TValue> {
  value: TValue;
  onChange: (value: TValue) => void;
  onBlur: () => void;
  error?: FieldError;
}

interface ControlledFormFieldProps<TValues extends FieldValues, TName extends FieldPath<TValues>> {
  name: TName;
  /** Defaults to the surrounding <FormProvider>'s control. */
  control?: Control<TValues>;
  children: (args: ControllerRenderArgs<TValues[TName]>) => ReactNode;
}

/**
 * Binds any Controlled* field to react-hook-form without Controller boilerplate:
 *   <ControlledFormField name="method">{(f) => <ControlledSelect {...f} options={...} />}</ControlledFormField>
 */
export function ControlledFormField<TValues extends FieldValues, TName extends FieldPath<TValues>>({
  name,
  control,
  children,
}: ControlledFormFieldProps<TValues, TName>) {
  const context = useFormContext<TValues>();
  const { field, fieldState } = useController<TValues, TName>({ name, control: control ?? context.control });

  return <>{children({ value: field.value, onChange: field.onChange, onBlur: field.onBlur, error: fieldState.error })}</>;
}
