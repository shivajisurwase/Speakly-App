"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import type { FieldError } from "react-hook-form"

export type MaterialInputProps = React.ComponentProps<"input"> & {
  label: string
  icon?: React.ReactNode
  endAdornment?: React.ReactNode
  error?: FieldError | string
  invalid?: boolean
  accentColor?: string
  variant?: "outlined" | "standard"
}

const MaterialInput = React.forwardRef<HTMLInputElement, MaterialInputProps>(
  (
    {
      id,
      label,
      icon,
      endAdornment,
      error,
      invalid = false,
      accentColor = "var(--focus)",
      variant = "outlined",
      className,
      onFocus,
      onBlur,
      onChange,
      defaultValue,
      value,
      ...props
    },
    ref
  ) => {
    const [focused, setFocused] = React.useState(false)
    const [hasValue, setHasValue] = React.useState(
      () => !!(value ?? defaultValue ?? "")
    )
    const [autofilled, setAutofilled] = React.useState(false)
    const errorMessage = typeof error === "string" ? error : error?.message
    const hasError = invalid || !!errorMessage
    const floated = focused || hasValue || autofilled

    const innerRef = React.useRef<HTMLInputElement | null>(null)
    const setRefs = React.useCallback(
      (node: HTMLInputElement | null) => {
        innerRef.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [ref]
    )

    React.useLayoutEffect(() => {
      if (innerRef.current?.value) setHasValue(true)
    }, [])

    React.useEffect(() => {
      if (value !== undefined) setHasValue(!!value)
    }, [value])
    const outlined = variant === "outlined"

    return (
      <div className="flex flex-col gap-1">
        <div
          className="relative"
          style={{ "--mat-accent": accentColor } as React.CSSProperties}
        >
          {icon && (
            <span
              className={cn(
                "pointer-events-none absolute top-1/2 -translate-y-1/2 transition-colors duration-150",
                outlined ? "left-3" : "left-0",
                floated ? "text-[color:var(--mat-accent)]" : "text-muted-foreground"
              )}
            >
              {icon}
            </span>
          )}

          <input
            {...props}
            id={id}
            ref={setRefs}
            value={value}
            defaultValue={defaultValue}
            placeholder=" "
            aria-invalid={hasError}
            aria-describedby={errorMessage ? `${id}-error` : undefined}
            onFocus={(e) => {
              setFocused(true)
              onFocus?.(e)
            }}
            onBlur={(e) => {
              setFocused(false)
              onBlur?.(e)
            }}
            onChange={(e) => {
              setHasValue(!!e.target.value)
              onChange?.(e)
            }}
            onAnimationStart={(e) => {
              if (e.animationName === "mat-autofill-start") setAutofilled(true)
              else if (e.animationName === "mat-autofill-cancel") setAutofilled(false)
              props.onAnimationStart?.(e)
            }}
            className={cn(
              "mat-input peer w-full bg-transparent text-sm text-foreground outline-none transition-colors duration-150",
              outlined
                ? cn(
                    "h-12 rounded-md border bg-card",
                    icon ? "pl-9" : "pl-3.5",
                    endAdornment ? "pr-9" : "pr-3.5",
                    hasError
                      ? "border-danger focus:border-danger"
                      : "border-input focus:border-[color:var(--mat-accent)]"
                  )
                : cn(
                    "h-10 border-0 border-b pb-1.5",
                    icon ? "pl-6" : "pl-0",
                    endAdornment ? "pr-8" : "pr-0",
                    hasError
                      ? "border-danger focus:border-danger"
                      : "border-input focus:border-[color:var(--mat-accent)]"
                  ),
              className
            )}
            {...(outlined &&
              !hasError && {
                style: focused
                  ? { boxShadow: `0 0 0 3px color-mix(in srgb, ${accentColor} 20%, transparent)` }
                  : undefined,
              })}
          />

          {!outlined && (
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-center scale-x-0 transition-transform duration-200",
                hasError ? "bg-danger" : "bg-[color:var(--mat-accent)]",
                focused && "scale-x-100"
              )}
            />
          )}

          <label
            htmlFor={id}
            className={cn(
              "pointer-events-none absolute origin-left select-none transition-all duration-150",
              outlined ? "left-3.5 bg-card px-1" : "left-0",
              outlined && icon && !floated && "left-9",
              !outlined && icon && !floated && "left-6",
              floated
                ? "top-0 -translate-y-1/2 text-[11px] font-medium"
                : "top-1/2 -translate-y-1/2 text-sm text-muted-foreground",
              floated && !hasError && "text-[color:var(--mat-accent)]",
              floated && hasError && "text-danger-text"
            )}
          >
            {label}
          </label>

          {endAdornment && (
            <span
              className={cn(
                "absolute top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center",
                outlined ? "right-0" : "-right-1"
              )}
            >
              {endAdornment}
            </span>
          )}
        </div>

        {errorMessage && (
          <p id={`${id}-error`} role="alert" className="text-[11px] text-danger-text">
            {errorMessage}
          </p>
        )}
      </div>
    )
  }
)

MaterialInput.displayName = "MaterialInput"

export { MaterialInput }
