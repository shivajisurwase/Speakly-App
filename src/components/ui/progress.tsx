"use client"

import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"
import { cn } from "@/lib/utils"

const progressSizes = {
  sm: "h-4",
  md: "h-5",
  lg: "h-6",
}

export interface ProgressProps
  extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> {
  value: number
  label?: string
  showPercentage?: boolean
  size?: keyof typeof progressSizes
}

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(({ className, value, label, showPercentage = true, size = "md", ...props }, ref) => {
  const safeValue = Math.min(Math.max(value ?? 0, 0), 100)

  const textColor = "text-ink"

  return (
    <div className="w-full max-w-[100px] space-y-2">
      {label && <div className="flex justify-between text-sm font-medium">{label}</div>}

      <ProgressPrimitive.Root
        ref={ref}
        className={cn(
          "relative w-full overflow-hidden rounded-full bg-muted",
          progressSizes[size],
          className
        )}
        {...props}
      >
        <ProgressPrimitive.Indicator
          className="h-full bg-primary transition-all"
          style={{ transform: `translateX(-${100 - safeValue}%)` }}
        />

        {showPercentage && (
          <span
            className={cn(
              "absolute inset-0 flex items-center justify-center text-xs font-medium",
              textColor
            )}
          >
            {safeValue}%
          </span>
        )}
      </ProgressPrimitive.Root>
    </div>
  )
})

Progress.displayName = ProgressPrimitive.Root.displayName

export { Progress }
