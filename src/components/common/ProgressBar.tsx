import { cn } from "@/lib/utils";

type ColorVariant = "auto" | "primary" | "success" | "warning" | "danger" | "info";
type SizeVariant = "xs" | "sm" | "md" | "lg";

const sizeMap: Record<SizeVariant, string> = {
  xs: "h-1.5",
  sm: "h-2.5",
  md: "h-4",
  lg: "h-6",
};

const colorMap: Record<Exclude<ColorVariant, "auto">, string> = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  danger:  "bg-danger",
  info:    "bg-info",
};

function resolveColor(variant: ColorVariant, value: number): string {
  if (variant !== "auto") return colorMap[variant];
  if (value <= 30) return "bg-danger";
  if (value <= 60) return "bg-warning";
  return "bg-success";
}

export interface ProgressBarProps {
  value: number;
  label?: string;
  description?: string;
  showPercentage?: boolean;
  size?: SizeVariant;
  color?: ColorVariant;
  animate?: boolean;
  className?: string;
  barClassName?: string;
}

export function ProgressBar({
  value,
  label,
  description,
  showPercentage = true,
  size = "md",
  color = "auto",
  animate = true,
  className,
  barClassName,
}: ProgressBarProps) {
  const safe = Math.min(Math.max(value ?? 0, 0), 100);
  const colorClass = resolveColor(color, safe);
  const isSmall = size === "xs" || size === "sm";

  return (
    <div className={cn("w-full space-y-1", className)}>
      {(label || (showPercentage && isSmall)) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <span className="text-sm font-medium text-foreground truncate">{label}</span>
          )}
          {showPercentage && isSmall && (
            <span className="text-xs text-muted-foreground shrink-0">{safe}%</span>
          )}
        </div>
      )}

      <div
        role="progressbar"
        aria-valuenow={safe}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        className={cn(
          "relative w-full overflow-hidden rounded-full bg-muted",
          sizeMap[size]
        )}
      >
        <div
          className={cn(
            "h-full rounded-full",
            colorClass,
            animate && "transition-all duration-500 ease-out",
            barClassName
          )}
          style={{ width: `${safe}%` }}
        />

        {showPercentage && !isSmall && (
          <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-white mix-blend-difference">
            {safe}%
          </span>
        )}
      </div>

      {description && (
        <p className="text-xs text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

export interface ProgressBarStackedProps {
  segments: Array<{ label: string; value: number; color?: Exclude<ColorVariant, "auto"> }>;
  showLegend?: boolean;
  size?: SizeVariant;
  className?: string;
}

export function ProgressBarStacked({
  segments,
  showLegend = true,
  size = "md",
  className,
}: ProgressBarStackedProps) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      <div
        role="progressbar"
        aria-label="stacked progress"
        className={cn("flex w-full overflow-hidden rounded-full bg-muted", sizeMap[size])}
      >
        {segments.map((seg, i) => (
          <div
            key={i}
            className={cn(
              "h-full transition-all duration-500",
              colorMap[seg.color ?? "primary"]
            )}
            style={{ width: `${(seg.value / total) * 100}%` }}
            title={`${seg.label}: ${seg.value}`}
          />
        ))}
      </div>

      {showLegend && (
        <div className="flex flex-wrap gap-3">
          {segments.map((seg, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div
                className={cn("h-2.5 w-2.5 rounded-full", colorMap[seg.color ?? "primary"])}
              />
              <span className="text-xs text-muted-foreground">
                {seg.label} ({seg.value})
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
