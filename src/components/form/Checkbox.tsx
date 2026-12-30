"use client"

import * as React from "react";
import { cn } from "@/lib/utils";
import { Checkbox as CheckboxPrimitive } from "@/components/ui/checkbox";
import { useFormContext } from "react-hook-form";

export interface CheckboxOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface CheckboxGroupProps {
  options: CheckboxOption[];
  name?: string;
  value?: string[];
  onChange?: (values: string[]) => void;
  label?: string;
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  className?: string;
}

export function CheckboxGroup({
  options,
  name,
  value: controlledValue,
  onChange,
  label,
  orientation = "vertical",
  disabled = false,
  className,
}: CheckboxGroupProps) {
  const formContext = useFormContext();
  const { setValue, watch, formState, trigger } = formContext || {};
  const { errors } = formState || {};
  const formValue: string[] | undefined = name && watch ? watch(name) : undefined;
  const error = name && errors ? errors[name] : undefined;

  const [internalValue, setInternalValue] = React.useState<string[]>(
    controlledValue ?? formValue ?? []
  );

  const currentValue = controlledValue !== undefined ? controlledValue : internalValue;

  React.useEffect(() => {
    if (formValue !== undefined) {
      setInternalValue(formValue);
    }
  }, [formValue]);

  const handleToggle = (val: string) => {
    const next = currentValue.includes(val)
      ? currentValue.filter((v) => v !== val)
      : [...currentValue, val];

    setInternalValue(next);
    if (name && setValue && trigger) {
      setValue(name, next, { shouldValidate: true, shouldDirty: true });
      trigger(name);
    }
    onChange?.(next);
  };

  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <p className="text-sm font-medium leading-none text-foreground">{label}</p>
      )}
      <div
        className={cn(
          "flex gap-3",
          orientation === "vertical" ? "flex-col" : "flex-row flex-wrap"
        )}
      >
        {options.map((opt) => {
          const isChecked = currentValue.includes(opt.value);
          const isDisabled = disabled || opt.disabled;
          const id = `chk-${name ?? "group"}-${opt.value}`;

          return (
            <label
              key={opt.value}
              htmlFor={id}
              className={cn(
                "flex items-center gap-2 cursor-pointer select-none",
                isDisabled && "cursor-not-allowed opacity-50"
              )}
            >
              <CheckboxPrimitive
                id={id}
                checked={isChecked}
                disabled={isDisabled}
                onCheckedChange={() => handleToggle(opt.value)}
              />
              <span className="text-sm text-foreground">{opt.label}</span>
            </label>
          );
        })}
      </div>
      {error && (
        <p className="text-sm font-medium text-destructive mt-1">
          {error.message?.toString()}
        </p>
      )}
    </div>
  );
}

interface SingleCheckboxProps {
  id?: string;
  name?: string;
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  description?: string;
}

export function Checkbox({
  id,
  name,
  label,
  checked: controlledChecked,
  defaultChecked,
  onChange,
  disabled = false,
  className,
  description,
}: SingleCheckboxProps) {
  const formContext = useFormContext();
  const { setValue, watch, formState, trigger } = formContext || {};
  const { errors } = formState || {};
  const formValue: boolean | undefined = name && watch ? watch(name) : undefined;
  const error = name && errors ? errors[name] : undefined;

  const [internalChecked, setInternalChecked] = React.useState<boolean>(
    controlledChecked ?? defaultChecked ?? formValue ?? false
  );

  const currentChecked = controlledChecked !== undefined ? controlledChecked : internalChecked;
  const generatedId = React.useId();
  const inputId = id ?? `chk-${name ?? generatedId}`;

  React.useEffect(() => {
    if (formValue !== undefined && formValue !== internalChecked) {
      setInternalChecked(formValue);
    }
  }, [formValue, internalChecked]);

  const handleChange = (val: boolean) => {
    setInternalChecked(val);
    if (name && setValue && trigger) {
      setValue(name, val, { shouldValidate: true, shouldDirty: true });
      trigger(name);
    }
    onChange?.(val);
  };

  return (
    <div className={cn("space-y-1", className)}>
      <label
        htmlFor={inputId}
        className={cn(
          "flex items-start gap-2 cursor-pointer select-none",
          disabled && "cursor-not-allowed opacity-50"
        )}
      >
        <CheckboxPrimitive
          id={inputId}
          checked={currentChecked}
          disabled={disabled}
          onCheckedChange={(val) => handleChange(val === true)}
          className="mt-0.5"
        />
        {label && (
          <div className="space-y-0.5">
            <span className="text-sm font-medium text-foreground leading-none">{label}</span>
            {description && (
              <p className="text-xs text-muted-foreground">{description}</p>
            )}
          </div>
        )}
      </label>
      {error && (
        <p className="text-sm font-medium text-destructive">
          {error.message?.toString()}
        </p>
      )}
    </div>
  );
}
