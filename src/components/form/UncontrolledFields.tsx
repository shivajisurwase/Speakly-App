"use client"

import {
  forwardRef,
  memo,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type FocusEvent,
  type ForwardedRef,
  type ReactElement,
  type ReactNode,
  type RefAttributes,
} from 'react';
import { get, useFormContext, type FieldError } from 'react-hook-form';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MaterialInput } from '@/components/ui/material-input';
import { FieldShell } from './FieldShell';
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
 * Uncontrolled fields: the DOM node owns the value, so typing never re-renders the page.
 * Inside a <FormProvider> they register with react-hook-form, which reads the value on submit.
 * Outside one they stand alone: read values through a ref handle or `new FormData(formElement)`.
 * Use the Controlled* fields when every keystroke must reach React state.
 */

interface ShellProps {
  label?: string;
  required?: boolean;
  description?: string;
  /** Classes for the wrapper around label + control + error. */
  shellClassName?: string;
}

type NativeProps<T extends 'input' | 'textarea'> = Omit<ComponentProps<T>, 'name' | 'ref'>;

/**
 * register() plus the field's error when a FormProvider is present, with the caller's own
 * onChange/onBlur still honoured. Without a provider (or with `standalone`) it only passes the handlers on.
 */
function useFieldRegistration<T extends HTMLInputElement | HTMLTextAreaElement>(
  name: string,
  { onChange, onBlur }: { onChange?: (e: ChangeEvent<T>) => void; onBlur?: (e: FocusEvent<T>) => void },
  standalone = false
) {
  // null outside a FormProvider.
  const context = useFormContext();
  const form = standalone ? null : context;
  const registered = form?.register(name);
  const error = form ? (get(form.formState.errors, name) as FieldError | undefined) : undefined;

  return {
    form,
    error,
    registered: {
      name,
      ref: registered?.ref,
      onChange: (e: ChangeEvent<T>) => {
        void registered?.onChange(e);
        onChange?.(e);
      },
      onBlur: (e: FocusEvent<T>) => {
        void registered?.onBlur(e);
        onBlur?.(e);
      },
    },
  };
}

/** What a ref on UncontrolledInput exposes; this is how a parent reads and writes the value. */
export interface UncontrolledInputHandle {
  getValue: () => string;
  setValue: (value: string) => void;
  /** Back to `defaultValue` (or the form's default under react-hook-form) and clears the `validate` error. */
  reset: () => void;
  clear: () => void;
  /** Runs the `validate` prop now, shows its message, and returns whether the value passed. */
  validate: () => boolean;
  focus: () => void;
  blur: () => void;
  select: () => void;
  readonly element: HTMLInputElement | null;
}

export type UncontrolledInputProps<TName extends string = string> = Omit<
  ComponentPropsWithoutRef<'input'>,
  'name' | 'value' | 'defaultValue'
> &
  Omit<ShellProps, 'description'> & {
    name: TName;
    defaultValue?: string | number;
    /** Shown under the input. */
    helperText?: ReactNode;
    /** An error from outside, e.g. after a server round-trip. Wins over react-hook-form's and `validate`'s. */
    error?: FieldErrorLike;
    /** Red / green border. An error message always shows as 'error'. */
    validationState?: FieldValidationState;
    /**
     * Field-level check run on blur and through the handle's validate(); returns the message or undefined.
     * Once the field shows an error it re-checks on each keystroke so the message clears as soon as it is fixed.
     * Its state is local, so only this field re-renders. Under react-hook-form prefer the form's resolver.
     */
    validate?: (value: string) => string | undefined;
    /** Skip react-hook-form registration even inside a FormProvider. */
    standalone?: boolean;
  };

function UncontrolledInputInner<TName extends string>(
  {
    name,
    id,
    label,
    required,
    helperText,
    shellClassName,
    className,
    error: errorProp,
    validationState,
    validate,
    standalone,
    defaultValue,
    onChange,
    onBlur,
    'aria-describedby': ariaDescribedBy,
    ...rest
  }: UncontrolledInputProps<TName>,
  ref: ForwardedRef<UncontrolledInputHandle>
) {
  const fieldId = id ?? name;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [localError, setLocalError] = useState<string>();

  const runValidation = useCallback(
    (value: string) => {
      if (!validate) return true;
      const message = validate(value);
      setLocalError(message);
      return !message;
    },
    [validate]
  );

  const { form, error: formError, registered } = useFieldRegistration<HTMLInputElement>(
    name,
    {
      onChange: (e) => {
        if (localError) runValidation(e.target.value);
        onChange?.(e);
      },
      onBlur: (e) => {
        runValidation(e.target.value);
        onBlur?.(e);
      },
    },
    standalone
  );

  useImperativeHandle(ref, () => {
    const getValue = () => (form ? String(form.getValues(name) ?? '') : (inputRef.current?.value ?? ''));
    const setValue = (value: string) => {
      if (form) form.setValue(name as string, value, { shouldDirty: true });
      else if (inputRef.current) inputRef.current.value = value;
    };

    return {
      getValue,
      setValue,
      reset: () => {
        setLocalError(undefined);
        if (form) form.resetField(name);
        else if (inputRef.current) inputRef.current.value = defaultValue == null ? '' : String(defaultValue);
      },
      clear: () => setValue(''),
      validate: () => runValidation(getValue()),
      focus: () => inputRef.current?.focus(),
      blur: () => inputRef.current?.blur(),
      select: () => inputRef.current?.select(),
      get element() {
        return inputRef.current;
      },
    };
  }, [form, name, defaultValue, runValidation]);

  const error = errorProp || formError || localError;
  const state = resolveValidationState(error, validationState);

  return (
    <FieldShell
      id={fieldId}
      label={label}
      required={required}
      description={helperText}
      error={error}
      className={shellClassName}
    >
      <Input
        id={fieldId}
        defaultValue={defaultValue}
        error={toPrimitiveError(error, state)}
        aria-required={required || undefined}
        aria-describedby={getDescribedBy(
          fieldId,
          { hasError: !!getErrorMessage(error), hasHelper: !!helperText },
          ariaDescribedBy
        )}
        className={cn(state === 'success' && SUCCESS_INPUT_CLASS, className)}
        {...rest}
        {...registered}
        ref={(node) => {
          inputRef.current = node;
          registered.ref?.(node);
        }}
      />
    </FieldShell>
  );
}

const MemoUncontrolledInput = memo(forwardRef(UncontrolledInputInner));
MemoUncontrolledInput.displayName = 'UncontrolledInput';

/**
 * Text-like input that keeps its value in the DOM. Use it for large forms and for values only
 * needed on submit. Memoised, so a standalone field re-renders only when its own props change
 * (under react-hook-form the FormProvider's context still re-renders it with the form).
 */
export const UncontrolledInput = MemoUncontrolledInput as <TName extends string = string>(
  props: UncontrolledInputProps<TName> & RefAttributes<UncontrolledInputHandle>
) => ReactElement | null;

export type UncontrolledTextareaProps = NativeProps<'textarea'> & ShellProps & { name: string };

export function UncontrolledTextarea({
  name,
  id,
  label,
  required,
  description,
  shellClassName,
  onChange,
  onBlur,
  ...rest
}: UncontrolledTextareaProps) {
  const fieldId = id ?? name;
  const { registered, error } = useFieldRegistration<HTMLTextAreaElement>(name, { onChange, onBlur });

  return (
    <FieldShell
      id={fieldId}
      label={label}
      required={required}
      description={description}
      error={error}
      className={shellClassName}
    >
      <Textarea id={fieldId} error={error} {...rest} {...registered} />
    </FieldShell>
  );
}

/** MaterialInput draws its own floating label and error text, so it skips FieldShell. */
export type UncontrolledMaterialInputProps = Omit<ComponentProps<typeof MaterialInput>, 'name' | 'error' | 'ref'> & {
  name: string;
};

export function UncontrolledMaterialInput({ name, onChange, onBlur, ...rest }: UncontrolledMaterialInputProps) {
  const { registered, error } = useFieldRegistration<HTMLInputElement>(name, { onChange, onBlur });

  return <MaterialInput error={error} {...rest} {...registered} />;
}
