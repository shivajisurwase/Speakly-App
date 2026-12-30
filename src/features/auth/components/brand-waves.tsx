import { cn } from "@/lib/utils";
import { HEIGHT, LEFT, RIBBONS, TOP, WIDTH } from "./brand-waves-art";

/** Decorative: the Globatech band of fine lines, fading in from the left. It stretches to the size it is given. */
export function BrandWaves({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-auto", className)}
      viewBox={`${LEFT} ${TOP} ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      fill="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="brand-waves-gradient" gradientUnits="userSpaceOnUse" x1={LEFT} x2="240" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <mask id="brand-waves-fade" maskUnits="userSpaceOnUse" x={LEFT} y={TOP} width={WIDTH} height={HEIGHT}>
          <rect x={LEFT} y={TOP} width={WIDTH} height={HEIGHT} fill="url(#brand-waves-gradient)" />
        </mask>
      </defs>
      <g mask="url(#brand-waves-fade)">
        {/* A separate file (src/app/brand-waves.svg), because the lines are far larger than the rest of the page. */}
        {RIBBONS.map(({ id, className: color }) => (
          <use key={id} href={`/brand-waves.svg#${id}`} className={color} />
        ))}
      </g>
    </svg>
  );
}
