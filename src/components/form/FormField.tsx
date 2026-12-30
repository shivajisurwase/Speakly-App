"use client"

import { Controller, useFormContext } from 'react-hook-form';

interface FormFieldProps {
  name: string;
  component: React.ElementType;
  rules?: object;
  label?: string;
  required?: boolean;
  [x: string]: unknown;
}

export function FormField({ name, component: Component, rules, label, required, ...rest }: FormFieldProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <div className="mb-4">
          {label && (
            <label className="text-sm font-medium leading-none mb-1.5 block">
              {label}
              {required && <span className="text-danger-text ml-1">*</span>}
            </label>
          )}
          <Component {...field} {...rest} error={fieldState.error} />
          {fieldState.error && (
            <p className="text-danger-text text-sm mt-1">{fieldState.error.message}</p>
          )}
        </div>
      )}
    />
  );
}
