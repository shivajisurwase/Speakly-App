"use client"

import * as React from "react";
import { cn } from "@/lib/utils";
import { useFormContext } from "react-hook-form";

export interface TextareaWithCountProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> {
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  maxLength?: number;
  label?: string;
  hint?: string;
  className?: string;
  textareaClassName?: string;
  autoResize?: boolean;
  maxRows?: number;
}

export function TextareaWithCount({
  name,
  value: controlledValue,
  defaultValue,
  onChange,
  maxLength,
  label,
  hint,
  placeholder,
  disabled = false,
  rows = 3,
  autoResize = false,
  maxRows,
  className,
  textareaClassName,
  ...rest
}: TextareaWithCountProps) {
  const formContext = useFormContext();
  const { setValue, watch, formState, trigger } = formContext || {};
  const { errors } = formState || {};
  const formValue: string | undefined = name && watch ? watch(name) : undefined;
  const error = name && errors ? errors[name] : undefined;

  const [internalValue, setInternalValue] = React.useState<string>(
    controlledValue ?? formValue ?? defaultValue ?? ""
  );
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const currentValue = controlledValue !== undefined ? controlledValue : internalValue;
  const charCount = currentValue.length;
  const isOver = maxLength !== undefined && charCount > maxLength;

  React.useEffect(() => {
    if (formValue !== undefined && formValue !== internalValue) {
      setInternalValue(formValue);
    }
  }, [formValue]);

  React.useEffect(() => {
    if (autoResize && textareaRef.current) {
      const el = textareaRef.current;
      el.style.height = "auto";
      const lineHeight = parseInt(getComputedStyle(el).lineHeight) || 20;
      const maxH = maxRows ? lineHeight * maxRows + 16 : Infinity;
      el.style.height = `${Math.min(el.scrollHeight, maxH)}px`;
      el.style.overflowY = el.scrollHeight > maxH ? "auto" : "hidden";
    }
  }, [currentValue, autoResize, maxRows]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setInternalValue(val);
    if (name && setValue && trigger) {
      setValue(name, val, { shouldValidate: true, shouldDirty: true });
      trigger(name);
    }
    onChange?.(val);
  };

  return (
    <div className={cn("space-y-1", className)}>
      {label && (
        <label
          htmlFor={name}
          className="text-sm font-medium leading-none text-foreground"
        >
          {label}
        </label>
      )}

      <textarea
        ref={textareaRef}
        id={name}
        name={name}
        value={currentValue}
        placeholder={placeholder}
        disabled={disabled}
        rows={autoResize ? undefined : rows}
        maxLength={maxLength}
        onChange={handleChange}
        aria-invalid={!!error}
        className={cn(
          "flex w-full rounded-sm border border-input bg-background px-3 py-2 text-sm ring-offset-background",
          "placeholder:text-muted-foreground",
          "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:border-primary",
          "disabled:cursor-not-allowed disabled:opacity-disabled resize-none",
          error && "border-destructive",
          textareaClassName
        )}
        {...rest}
      />

      <div className="flex items-start justify-between gap-2">
        <div className="space-y-0.5">
          {hint && !error && (
            <p className="text-xs text-muted-foreground">{hint}</p>
          )}
          {error && (
            <p className="text-xs font-medium text-destructive">
              {error.message?.toString()}
            </p>
          )}
        </div>
        {maxLength !== undefined && (
          <span
            className={cn(
              "text-xs shrink-0 tabular-nums",
              isOver ? "text-destructive font-medium" : "text-muted-foreground"
            )}
          >
            {charCount}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
}
