import { cn } from "@/lib/utils";
import { ClientPhone } from "./client-phone";
import { CLIENT_COLORS, type ClientApp } from "./client-apps";

/** Where each phone stands, and the cable that runs to it from the console. */
const CLIENTS: { app: ClientApp; x: number; y: number; cable: string }[] = [
  { app: "shop", x: 14, y: 36, cable: "M220 266H82Q62 266 62 246V212" },
  { app: "banking", x: 138, y: 14, cable: "M250 246V240Q250 226 236 226H200Q186 226 186 212V190" },
  { app: "investing", x: 262, y: 0, cable: "M310 246V176" },
  { app: "delivery", x: 386, y: 14, cable: "M370 246V240Q370 226 384 226H420Q434 226 434 212V190" },
  { app: "health", x: 510, y: 36, cable: "M400 266H538Q558 266 558 246V212" },
];

/** Decorative: several clients' mobile apps, all connected to the one super admin console. */
export function ClientFleet({ consoleLabel, className }: { consoleLabel: string; className?: string }) {
  return (
    <svg viewBox="0 0 620 292" className={cn("h-auto w-full", className)} aria-hidden>
      <style>{`
        @keyframes fleet-signal { from { stroke-dashoffset: 14; } to { stroke-dashoffset: -220; } }
        .fleet-signal { stroke-dasharray: 14 400; animation: fleet-signal 3.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .fleet-signal { animation: none; visibility: hidden; } }
      `}</style>

      {CLIENTS.map(({ app, cable }, i) => (
        <g key={app} fill="none" stroke={CLIENT_COLORS[app]} strokeLinecap="round">
          {/* A casing in the surface colour, so every client's colour reads on the coloured background. */}
          <path d={cable} strokeWidth="6" stroke="var(--surface-raised)" />
          <path d={cable} strokeWidth="2" />
          <path d={cable} strokeWidth="4" className="fleet-signal" style={{ animationDelay: `${i * 0.35}s` }} />
        </g>
      ))}

      {CLIENTS.map(({ app, x, y }) => (
        <g key={app} transform={`translate(${x} ${y})`}>
          <ClientPhone app={app} />
        </g>
      ))}

      <rect x="220" y="246" width="180" height="40" rx="20" className="fill-surface-inverse" />
      <text x="310" y="271" textAnchor="middle" fill="var(--ink-inverse)" fontSize="15" fontWeight="600">
        {consoleLabel}
      </text>
    </svg>
  );
}
