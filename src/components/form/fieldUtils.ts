import type { FieldError } from 'react-hook-form';

/** An error as a form page may hold it: RHF's FieldError, a plain message, or nothing. */
export type FieldErrorLike = FieldError | string | undefined;

/** Visual state of a field. An error message always wins over the state the caller asks for. */
export type FieldValidationState = 'default' | 'error' | 'success';

export const getErrorMessage = (error: FieldErrorLike): string | undefined =>
  typeof error === 'string' ? error || undefined : error?.message || undefined;

/** Primitives (Input, Textarea) type their `error` prop as FieldError; this lets string errors reach them. */
export const toFieldError = (error: FieldErrorLike): FieldError | undefined => {
  if (!error) return undefined;
  return typeof error === 'string' ? { type: 'validation', message: error } : error;
};

export const resolveValidationState = (
  error: FieldErrorLike,
  requested: FieldValidationState | undefined
): FieldValidationState => (error ? 'error' : (requested ?? 'default'));

/** The `error` to hand a primitive so it draws red, including `validationState="error"` with no message. */
export const toPrimitiveError = (error: FieldErrorLike, state: FieldValidationState): FieldError | undefined =>
  toFieldError(error) ?? (state === 'error' ? { type: 'validation' } : undefined);

/** Merged over the primitive's border classes when a field is in the success state. */
export const SUCCESS_INPUT_CLASS =
  'border-success focus-visible:border-success focus-visible:ring-success/40 focus-visible:ring-[2px]';

/** aria-describedby for a control inside FieldShell: the caller's own ids, then FieldShell's error and helper text. */
export const getDescribedBy = (
  id: string,
  { hasError, hasHelper }: { hasError: boolean; hasHelper: boolean },
  own?: string
): string | undefined =>
  [own, hasError && `${id}-error`, hasHelper && `${id}-help`].filter(Boolean).join(' ') || undefined;
