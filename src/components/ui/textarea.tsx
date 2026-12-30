import * as React from "react"

import { cn } from "@/lib/utils"
import type { FieldError } from "react-hook-form"

type TextareaProps = React.ComponentProps<"textarea"> & {
  error?: FieldError;
};

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        aria-invalid={!!error}
        className={cn(
          "flex min-h-[60px] w-full rounded-sm border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-disabled md:text-sm",
          error
            ? "border-danger focus-visible:ring-danger/50"
            : "focus-visible:ring-ring",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }
