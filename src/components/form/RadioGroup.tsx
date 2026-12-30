"use client"

import * as React from "react";
import { cn } from "@/lib/utils";
import { useFormContext } from "react-hook-form";

export interface RadioOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  options: RadioOption[];
  name?: string;
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  className?: string;
}

export function RadioGroup({
  options,
  name,
  value: controlledValue,
  onChange,
  label,
  orientation = "vertical",
  disabled = false,
  className,
}: RadioGroupProps) {
  const formContext = useFormContext();
  const { setValue, watch, formState, trigger } = formContext || {};
  const { errors } = formState || {};
  const formValue = name && watch ? watch(name) : undefined;
  const error = name && errors ? errors[name] : undefined;

  const [internalValue, setInternalValue] = React.useState<string>(
    controlledValue ?? formValue ?? ""
  );

  const currentValue = controlledValue !== undefined ? controlledValue : internalValue;

  React.useEffect(() => {
    if (formValue !== undefined && formValue !== internalValue) {
      setInternalValue(formValue);
    }
  }, [formValue, internalValue]);

  const handleChange = (val: string) => {
    setInternalValue(val);
    if (name && setValue && trigger) {
      setValue(name, val, { shouldValidate: true, shouldDirty: true });
      trigger(name);
    }
    onChange?.(val);
  };

  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <p className="text-sm font-medium leading-none text-foreground">{label}</p>
      )}
      <div
        role="radiogroup"
        aria-label={label}
        className={cn(
          "flex gap-3",
          orientation === "vertical" ? "flex-col" : "flex-row flex-wrap"
        )}
      >
        {options.map((opt) => {
          const isChecked = currentValue === opt.value;
          const isDisabled = disabled || opt.disabled;
          const id = `radio-${name ?? "group"}-${opt.value}`;

          return (
            <label
              key={opt.value}
              htmlFor={id}
              className={cn(
                "flex items-center gap-2 cursor-pointer select-none",
                isDisabled && "cursor-not-allowed opacity-50"
              )}
            >
              <div
                className={cn(
                  "relative flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                  isChecked
                    ? "border-primary bg-primary"
                    : "border-input bg-background",
                  !isDisabled && !isChecked && "hover:border-primary/60"
                )}
              >
                {isChecked && (
                  <div className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
                )}
                <input
                  type="radio"
                  id={id}
                  name={name}
                  value={opt.value}
                  checked={isChecked}
                  disabled={isDisabled}
                  onChange={() => handleChange(opt.value)}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  aria-checked={isChecked}
                />
              </div>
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
