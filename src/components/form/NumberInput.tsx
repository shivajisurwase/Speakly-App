"use client"

import * as React from "react";
import { cn } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { _allowDecimalKeys, _handlePasteDecimalKeys } from "@/lib/plugins";

const stepperButtonClass = cn(
  "flex shrink-0 items-center justify-center rounded-full bg-muted text-foreground/80",
  "transition-[background-color,color,transform] duration-150 hover:bg-primary/10 hover:text-primary active:scale-90",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  "disabled:pointer-events-none disabled:opacity-40 motion-reduce:transition-none"
);

export interface NumberInputProps {
  name?: string;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number | undefined) => void;
  min?: number;
  max?: number;
  step?: number;
  decimals?: number;
  placeholder?: string;
  disabled?: boolean;
  showSteppers?: boolean;
  /** Unit shown after the value in the stepper, e.g. "px". */
  suffix?: string;
  /** Show the "Range: min – max" hint below the field. */
  showRange?: boolean;
  label?: string;
  className?: string;
  inputClassName?: string;
  /** `sm` uses smaller stepper buttons so the field fits a narrow column; the height stays the same. */
  size?: "default" | "sm";
}

export function NumberInput({
  name,
  value: controlledValue,
  defaultValue,
  onChange,
  min,
  max,
  step: stepProp,
  decimals,
  placeholder,
  disabled = false,
  showSteppers = true,
  suffix,
  showRange = true,
  label,
  className,
  inputClassName,
  size = "default",
}: NumberInputProps) {
  const isSmall = size === "sm";
  const stepperClass = cn(stepperButtonClass, isSmall ? "h-6 w-6" : "h-7 w-7");
  const stepperIconClass = isSmall ? "h-3 w-3" : "h-3.5 w-3.5";
  const formContext = useFormContext();
  const { setValue, watch, formState, trigger } = formContext || {};
  const { errors } = formState || {};
  const formValue: number | undefined = name && watch ? watch(name) : undefined;
  const error = name && errors ? errors[name] : undefined;

  const step = stepProp ?? (decimals != null && decimals > 0 ? 1 / Math.pow(10, decimals) : 1);

  const resolveInitial = () => {
    if (controlledValue !== undefined) return controlledValue;
    if (formValue !== undefined) return formValue;
    return defaultValue;
  };

  const [internalValue, setInternalValue] = React.useState<number | undefined>(resolveInitial());
  const [rawText, setRawText] = React.useState<string>(
    internalValue !== undefined ? String(internalValue) : ""
  );

  const currentValue = controlledValue !== undefined ? controlledValue : internalValue;

  React.useEffect(() => {
    if (formValue !== undefined && formValue !== internalValue) {
      setInternalValue(formValue);
      setRawText(String(formValue));
    }
  }, [formValue]);

  const clamp = (val: number): number => {
    let v = val;
    if (min !== undefined) v = Math.max(v, min);
    if (max !== undefined) v = Math.min(v, max);
    if (decimals !== undefined) v = parseFloat(v.toFixed(decimals));
    return v;
  };

  const commit = (val: number | undefined) => {
    const clamped = val !== undefined ? clamp(val) : undefined;
    setInternalValue(clamped);
    setRawText(clamped !== undefined ? String(clamped) : "");
    if (name && setValue && trigger) {
      setValue(name, clamped, { shouldValidate: true, shouldDirty: true });
      trigger(name);
    }
    onChange?.(clamped);
  };

  const allowDecimal = decimals === undefined ? !Number.isInteger(step) : decimals > 0;
  const allowNegative = min === undefined || min < 0;

  // Keeps only what a number can contain (digits, one ".", a leading "-"), e.g. after drag-drop or autofill.
  const sanitize = (text: string) => {
    const negative = allowNegative && text.trim().startsWith("-");
    const [digits, ...fraction] = text.replace(/[^\d.]/g, "").split(".");
    const whole = allowDecimal && fraction.length > 0 ? `${digits}.${fraction.join("")}` : digits;
    return negative ? `-${whole}` : whole;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      if (e.key === "ArrowUp" ? canIncrement : canDecrement) (e.key === "ArrowUp" ? increment : decrement)();
      return;
    }
    if (e.key === "Enter") {
      handleBlur();
      return;
    }
    // "-" only as the first character, and only when negative values are allowed.
    if (e.key === "-") {
      const input = e.currentTarget;
      if (!allowNegative || input.selectionStart !== 0 || input.value.includes("-")) e.preventDefault();
      return;
    }
    if (e.key === "." && !allowDecimal) {
      e.preventDefault();
      return;
    }
    // Digits, one ".", navigation and Ctrl/Cmd shortcuts; everything else (letters, "e", "+") is blocked.
    _allowDecimalKeys(e);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = sanitize(e.target.value);
    setRawText(raw);
    if (raw === "" || raw === "-") {
      setInternalValue(undefined);
      onChange?.(undefined);
      return;
    }
    const parsed = parseFloat(raw);
    if (!isNaN(parsed)) {
      setInternalValue(parsed);
      onChange?.(parsed);
    }
  };

  const handleBlur = () => {
    const parsed = parseFloat(rawText);
    commit(isNaN(parsed) ? undefined : parsed);
  };

  const increment = () => {
    const base = currentValue ?? (min ?? 0);
    commit(base + step);
  };

  const decrement = () => {
    const base = currentValue ?? (min ?? 0);
    commit(base - step);
  };

  const canDecrement = min === undefined || (currentValue ?? Infinity) > min;
  const canIncrement = max === undefined || (currentValue ?? -Infinity) < max;

  // Shown while typing; on blur the value is clamped into range.
  const typed = parseFloat(rawText);
  const outOfRange =
    !isNaN(typed) && ((min !== undefined && typed < min) || (max !== undefined && typed > max));
  const invalid = !!error || outOfRange;

  const inputProps = {
    type: "text",
    inputMode: allowDecimal ? "decimal" : "numeric",
    autoComplete: "off",
    value: rawText,
    placeholder,
    disabled,
    onKeyDown: handleKeyDown,
    onPaste: _handlePasteDecimalKeys,
    onChange: handleInputChange,
    onBlur: handleBlur,
    "aria-invalid": invalid,
    "aria-valuemin": min,
    "aria-valuemax": max,
    "aria-valuenow": currentValue,
    role: "spinbutton",
  } as const;

  return (
    <div className={cn("space-y-1", className)}>
      {label && (
        <p className="text-sm font-medium text-foreground">{label}</p>
      )}

      {showSteppers ? (
        // Pill stepper: round − / + buttons with the value (and unit) centred between them.
        <div
          className={cn(
            "flex h-control-md items-center rounded-full border border-input bg-surface-raised shadow-sm transition-[color,box-shadow]",
            isSmall ? "gap-0.5 px-1.5" : "gap-1 px-1",
            "focus-within:border-ring focus-within:ring-[2px] focus-within:ring-ring/40",
            invalid && "border-danger focus-within:border-danger focus-within:ring-danger/50",
            disabled && "cursor-not-allowed opacity-50"
          )}
        >
          <button
            type="button"
            className={stepperClass}
            onClick={decrement}
            disabled={disabled || !canDecrement}
            aria-label="Decrease"
          >
            <Minus className={stepperIconClass} />
          </button>

          <label className="flex min-w-0 flex-1 cursor-text items-baseline justify-center gap-1">
            <input
              {...inputProps}
              style={suffix ? { width: `${Math.max(rawText.length, placeholder?.length ?? 1, 1) + 1}ch` } : undefined}
              className={cn(
                "min-w-0 bg-transparent text-center text-sm font-semibold tabular-nums text-foreground outline-none",
                "placeholder:font-normal placeholder:text-muted-foreground disabled:cursor-not-allowed",
                !suffix && "w-full",
                inputClassName
              )}
            />
            {suffix && <span className="shrink-0 text-xs text-muted-foreground">{suffix}</span>}
          </label>

          <button
            type="button"
            className={stepperClass}
            onClick={increment}
            disabled={disabled || !canIncrement}
            aria-label="Increase"
          >
            <Plus className={stepperIconClass} />
          </button>
        </div>
      ) : (
        <input
          {...inputProps}
          className={cn(
            "flex h-control-md w-full rounded-sm bg-surface-raised border border-input px-3 py-1 text-base md:text-sm shadow-sm outline-none transition-[color,box-shadow]",
            "placeholder:text-muted-foreground",
            "focus-visible:border-ring focus-visible:ring-ring/40 focus-visible:ring-[2px]",
            "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-disabled",
            invalid
              ? "border-danger focus-visible:border-danger focus-visible:ring-danger/50"
              : "",
            inputClassName
          )}
        />
      )}

      {outOfRange && !error && (
        <p role="alert" className="text-xs font-medium text-destructive">
          {min !== undefined && typed < min ? `Minimum is ${min}` : `Maximum is ${max}`}
          {" "}— it will be adjusted when you leave the field.
        </p>
      )}

      {showRange && (min !== undefined || max !== undefined) && (
        <p className="text-xs text-muted-foreground">
          {min !== undefined && max !== undefined
            ? `Range: ${min} – ${max}`
            : min !== undefined
            ? `Min: ${min}`
            : `Max: ${max}`}
        </p>
      )}

      {error && (
        <p className="text-sm font-medium text-destructive">
          {error.message?.toString()}
        </p>
      )}
    </div>
  );
}
