import { cn } from "@/lib/utils";

type SpinnerSize = "xs" | "sm" | "md" | "lg" | "xl";

const sizeMap: Record<SpinnerSize, string> = {
  xs: "h-3 w-3 border-[1.5px]",
  sm: "h-4 w-4 border-2",
  md: "h-6 w-6 border-[2.5px]",
  lg: "h-8 w-8 border-[3.5px]",
  xl: "h-12 w-12 border-[5px]",
};

interface SpinnerProps {
  size?: SpinnerSize;
  className?: string;
  label?: string;
}

export function Spinner({ size = "md", className, label = "Loading..." }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn("app-spinner inline-block rounded-full", sizeMap[size], className)}
    />
  );
}

interface ButtonSpinnerProps {
  size?: SpinnerSize;
  label?: string;
  className?: string;
}

export function ButtonSpinner({ size = "sm", label = "Loading...", className }: ButtonSpinnerProps) {
  return <Spinner size={size} label={label} className={cn("app-spinner--on-color", className)} />;
}

interface FullPageSpinnerProps {
  label?: string;
  className?: string;
}

export function FullPageSpinner({ label = "Loading...", className }: FullPageSpinnerProps) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-overlay flex flex-col items-center justify-center gap-3 bg-background/80 backdrop-blur-sm",
        className
      )}
    >
      <Spinner size="xl" label={label} />
      <p className="text-sm font-semibold text-muted-foreground">{label}</p>
    </div>
  );
}

interface InlineSpinnerProps {
  label?: string;
  className?: string;
  size?: SpinnerSize;
}

export function InlineSpinner({ label = "Loading...", size = "md", className }: InlineSpinnerProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-2 py-8", className)}>
      <Spinner size={size} label={label} />
      <p className="text-xs font-semibold text-muted-foreground">{label}</p>
    </div>
  );
}
