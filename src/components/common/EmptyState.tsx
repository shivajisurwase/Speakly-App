import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { LucideIcon } from "lucide-react";

interface ActionButton {
  label: string;
  onClick: () => void;
  variant?: "default" | "outline" | "secondary" | "ghost" | "destructive";
  icon?: LucideIcon;
}

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: ActionButton;
  secondaryAction?: ActionButton;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "plain" | "dashed";
}

const iconSizeMap = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-14 w-14",
};

const wrapperSizeMap = {
  sm: "py-6",
  md: "py-10",
  lg: "py-16",
};

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  secondaryAction,
  className,
  size = "md",
  variant = "plain",
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 text-center",
        wrapperSizeMap[size],
        variant === "dashed" && "rounded-md border-2 border-dashed border-border bg-muted/20",
        className
      )}
    >
      {Icon && (
        <div
          className={cn(
            "rounded-lg p-3",
            variant === "dashed" ? "bg-primary/10" : "bg-muted"
          )}
        >
          <Icon
            className={cn(variant === "dashed" ? "text-primary" : "text-muted-foreground", iconSizeMap[size])}
            strokeWidth={1.5}
          />
        </div>
      )}

      <div className="space-y-1 max-w-xs">
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>
        {description && (
          <p className={cn("text-xs leading-relaxed", variant === "dashed" ? "text-primary" : "text-muted-foreground")}>
            {description}
          </p>
        )}
      </div>

      {(action || secondaryAction) && (
        <div className="flex items-center gap-2 mt-1">
          {action && (
            <Button
              size="sm"
              variant={action.variant ?? "default"}
              onClick={action.onClick}
            >
              {action.icon && <action.icon className="mr-1.5 h-4 w-4" />}
              {action.label}
            </Button>
          )}
          {secondaryAction && (
            <Button
              size="sm"
              variant={secondaryAction.variant ?? "outline"}
              onClick={secondaryAction.onClick}
            >
              {secondaryAction.icon && <secondaryAction.icon className="mr-1.5 h-4 w-4" />}
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
