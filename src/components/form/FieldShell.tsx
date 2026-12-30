"use client"

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { getErrorMessage, type FieldErrorLike } from './fieldUtils';

export interface FieldShellProps {
  /** Id of the control inside; wires the label and the error message to it. */
  id?: string;
  label?: ReactNode;
  required?: boolean;
  description?: ReactNode;
  error?: FieldErrorLike;
  className?: string;
  labelClassName?: string;
  children: ReactNode;
}

/**
 * Layout shared by every form field, controlled or not: label, control, error, description.
 * It holds no form state, so it works with react-hook-form and with plain component state alike.
 */
export function FieldShell({
  id,
  label,
  required,
  description,
  error,
  className,
  labelClassName,
  children,
}: FieldShellProps) {
  const message = getErrorMessage(error);

  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <label htmlFor={id} className={cn('text-sm font-medium text-foreground', labelClassName)}>
          {label}
          {required && <span className="ml-0.5 text-destructive">*</span>}
        </label>
      )}
      {children}
      {message && (
        <p id={id ? `${id}-error` : undefined} className="text-xs text-destructive">
          {message}
        </p>
      )}
      {description && (
        <p id={id ? `${id}-help` : undefined} className="text-xs text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
