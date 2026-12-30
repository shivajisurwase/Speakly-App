"use client"

"use client"

import * as React from "react"
import * as SwitchPrimitive from "@radix-ui/react-switch"
import { cn } from "@/lib/utils"

type SwitchColor = "primary" | "secondary" | "success" | "danger" | "warning" | "info"
type LabelPosition = "left" | "right"

interface SwitchProps extends React.ComponentProps<typeof SwitchPrimitive.Root> {
  color?: SwitchColor
  label?: string
  labelPosition?: LabelPosition
}

const colorMap: Record<SwitchColor, string> = {
  primary: "data-[state=checked]:bg-primary",
  secondary: "data-[state=checked]:bg-secondary",
  success: "data-[state=checked]:bg-success",
  danger: "data-[state=checked]:bg-danger",
  warning: "data-[state=checked]:bg-warning",
  info: "data-[state=checked]:bg-info",
}

const Switch = ({
  className,
  color = "primary",
  label,
  labelPosition = "right",
  ...props
}: SwitchProps) => {
  return (
    <div className={cn("inline-flex items-center gap-2", props.disabled && "opacity-50")}>
      {label && labelPosition === "left" && (
        <span
        >
          {label}
        </span>
      )}

      <SwitchPrimitive.Root
        data-slot="switch"
        className={cn(
          "peer data-[state=unchecked]:bg-border-control focus-visible:border-ring focus-visible:ring-ring/50 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-sm transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-disabled",
          colorMap[color],
          className
        )}
        {...props}
      >
        <SwitchPrimitive.Thumb
          data-slot="switch-thumb"
          className={cn(
            "bg-control-thumb pointer-events-none block h-4 w-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
          )}
        />
      </SwitchPrimitive.Root>

      {label && labelPosition === "right" && (
        <span
        >
          {label}
        </span>
      )}
    </div>
  )
}

export { Switch }
