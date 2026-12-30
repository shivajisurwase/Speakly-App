import * as React from 'react';
import { cn } from '@/lib/utils';
import type { FieldValues, ControllerRenderProps, FieldError } from 'react-hook-form';

type InputProps = React.ComponentProps<'input'> & {
  field?: ControllerRenderProps<FieldValues, string>;
  error?: FieldError;
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', field, error, ...props }, ref) => {
    return (
      <input
        {...field}
        ref={ref}
        type={type}
        data-slot="input"
        aria-invalid={!!error}
        className={cn(
          'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground border-input flex h-control-md w-full min-w-0 rounded-sm border bg-surface-raised px-3 py-1 text-base shadow-sm transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-disabled md:text-sm',
          error
            ? 'border-danger focus-visible:border-danger focus-visible:ring-danger/50'
            : 'focus-visible:border-ring focus-visible:ring-ring/40 focus-visible:ring-[2px]',
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';

export { Input };
