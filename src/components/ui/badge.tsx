import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border-0 px-3 py-0.5 text-xs font-semibold uppercase tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default:
          "bg-brand-teal-tint text-brand-teal-text",
        primary:
          "bg-info-tint text-info-text",
        secondary:
          "bg-secondary text-secondary-foreground",
        success:
          "bg-success-tint text-success-text",
        warning:
          "bg-warning-tint text-warning-text",
        danger:
          "bg-danger-tint text-danger-text",
        destructive:
          "bg-danger-tint text-danger-text",
        outline: "border border-border text-foreground bg-transparent",
      },
      size: {
        xs: "px-1.5 py-0 text-[10px]",
        sm: "px-3 py-1 text-xs",
        md: "px-3.5 py-1 text-sm",
        lg: "px-4 py-1.5 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  text?: string
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, size, text, ...props }, ref) => {
    const lowerText = text?.toLowerCase() || ""
    let autoVariant = variant

    if (lowerText.includes("progress") || lowerText.includes("pending") || lowerText.includes("no")  ) {
      autoVariant = "warning"
    } else if (
      lowerText.includes("completed") ||
      lowerText.includes("done") ||
      lowerText.includes("complete") ||
      lowerText.includes("approved") || 
      lowerText.includes("yes") ||
      lowerText === "active"
    ) {
      autoVariant = "success"
    } else if (lowerText.includes("rejected") || lowerText.includes("inactive")) {
      autoVariant = "danger"
    }

    return (
      <div
        ref={ref}
        className={cn(badgeVariants({ variant: autoVariant, size }), className)}
        {...props}
      >
        {text}
      </div>
    )
  }
)

Badge.displayName = "Badge"

export { Badge }
