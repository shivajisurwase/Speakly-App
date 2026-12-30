import type { ReactNode } from "react";
import { CLIENT_COLORS, type ClientApp } from "./client-apps";

const PHONE_WIDTH = 96;
const PHONE_HEIGHT = 176;

const LINE = "fill-ink/15";

const SCREENS: Record<ClientApp, ReactNode> = {
  shop: (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${12 + (i % 2) * 38} ${52 + Math.floor(i / 2) * 52})`}>
          <rect width="34" height="32" rx="6" fill="currentColor" opacity={i === 0 || i === 3 ? 0.75 : 0.25} />
          <rect y="37" width="24" height="4" rx="2" className={LINE} />
        </g>
      ))}
    </>
  ),
  banking: (
    <>
      <rect x="12" y="52" width="72" height="40" rx="7" fill="currentColor" />
      <rect x="19" y="60" width="14" height="10" rx="2.5" fill="#fff" opacity="0.7" />
      <rect x="19" y="80" width="36" height="4" rx="2" fill="#fff" opacity="0.7" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(12 ${102 + i * 18})`}>
          <circle cx="6" cy="6" r="6" fill="currentColor" opacity="0.3" />
          <rect x="17" y="4" width={[30, 24, 34][i]} height="4" rx="2" className={LINE} />
          <rect x="60" y="4" width="12" height="4" rx="2" fill="currentColor" opacity="0.6" />
        </g>
      ))}
    </>
  ),
  investing: (
    <>
      <rect x="12" y="52" width="44" height="8" rx="4" fill="currentColor" />
      <rect x="12" y="65" width="26" height="4" rx="2" className={LINE} />
      <path d="M12 118 26 106 38 111 52 92 64 97 84 78V126H12Z" fill="currentColor" opacity="0.18" />
      <path
        d="M12 118 26 106 38 111 52 92 64 97 84 78"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="12" y="138" width="72" height="16" rx="8" fill="currentColor" />
    </>
  ),
  delivery: (
    <>
      <rect x="12" y="52" width="72" height="72" rx="7" fill="currentColor" opacity="0.14" />
      <path d="M22 112V88H52V66H72" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 6" />
      <circle cx="22" cy="112" r="4.5" fill="currentColor" />
      <path d="M72 70c-6-7-8-9-8-13a8 8 0 0 1 16 0c0 4-2 6-8 13Z" fill="currentColor" />
      <rect x="12" y="133" width="48" height="5" rx="2.5" className={LINE} />
      <rect x="12" y="144" width="32" height="4" rx="2" className={LINE} />
    </>
  ),
  health: (
    <>
      <circle cx="48" cy="82" r="24" fill="none" stroke="currentColor" strokeWidth="8" opacity="0.2" />
      <circle cx="48" cy="82" r="24" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeDasharray="104 151" transform="rotate(-90 48 82)" />
      {[18, 30, 24, 36, 28, 20].map((height, i) => (
        <rect key={i} x={14 + i * 12} y={156 - height} width="7" height={height} rx="3" fill="currentColor" opacity={i === 3 ? 1 : 0.35} />
      ))}
    </>
  ),
};

/** A 96 x 176 drawing of one client's app, to be placed inside an <svg>. */
export function ClientPhone({ app }: { app: ClientApp }) {
  return (
    <g style={{ color: CLIENT_COLORS[app] }}>
      <rect width={PHONE_WIDTH} height={PHONE_HEIGHT} rx="17" className="fill-brand-charcoal dark:fill-border-strong" />
      <rect x="4" y="4" width={PHONE_WIDTH - 8} height={PHONE_HEIGHT - 8} rx="13" className="fill-surface-raised" />
      <path d="M4 17A13 13 0 0 1 17 4H79A13 13 0 0 1 92 17V42H4Z" fill="currentColor" />
      <rect x="36" y="9" width="24" height="5" rx="2.5" fill="#000" opacity="0.35" />
      <circle cx="18" cy="29" r="6" fill="#fff" />
      <rect x="29" y="27" width="30" height="4.5" rx="2.25" fill="#fff" opacity="0.8" />
      {SCREENS[app]}
    </g>
  );
}
