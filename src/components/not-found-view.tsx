import { LayoutDashboard, Sparkles } from "lucide-react";
import { AppLink } from "@/components/common/AppLink";
import { BackButton } from "@/components/back-button";
import { buttonVariants } from "@/components/ui/button";
import { enter } from "@/lib/animate";
import { getT } from "@/lib/i18n/server";

const PRIMARY = "var(--selected)";
const MUTED = "var(--ink-muted)";
const CARD = "var(--surface-raised)";

function ComingSoonIllustration() {
  return (
    <svg viewBox="0 0 320 240" className="h-auto w-full max-w-[340px]" aria-hidden>
      <circle cx="160" cy="128" r="100" fill={PRIMARY} opacity="0.07" />
      <circle cx="160" cy="128" r="72" fill={PRIMARY} opacity="0.07" />
      <ellipse cx="160" cy="226" rx="84" ry="7" fill={MUTED} opacity="0.18" />

      <g transform="translate(78 110)">
        <g className="cs-spin">
          <circle r="12" fill="none" stroke={PRIMARY} strokeWidth="6" strokeDasharray="4.2 3" opacity="0.55" />
          <circle r="4" fill={PRIMARY} opacity="0.55" />
        </g>
      </g>
      <g transform="translate(94 88)">
        <g className="cs-spin-reverse">
          <circle r="7" fill="none" stroke={PRIMARY} strokeWidth="4" strokeDasharray="2.8 2.2" opacity="0.4" />
          <circle r="2.4" fill={PRIMARY} opacity="0.4" />
        </g>
      </g>

      <rect x="112" y="68" width="96" height="152" rx="16" fill={CARD} stroke={PRIMARY} strokeWidth="3" />
      <rect x="120" y="80" width="80" height="128" rx="10" fill={PRIMARY} opacity="0.06" />
      <rect x="146" y="74" width="28" height="5" rx="2.5" fill={PRIMARY} opacity="0.5" />

      <rect x="128" y="94" width="40" height="6" rx="3" fill={PRIMARY} opacity="0.4" />
      <rect x="128" y="106" width="62" height="4" rx="2" fill={MUTED} opacity="0.3" />
      <rect x="128" y="118" width="64" height="36" rx="6" fill={PRIMARY} opacity="0.12" />
      <g fill={PRIMARY} opacity="0.65">
        <rect x="136" y="138" width="6" height="10" rx="1.5" />
        <rect x="146" y="132" width="6" height="16" rx="1.5" />
        <rect x="156" y="128" width="6" height="20" rx="1.5" />
        <rect x="166" y="135" width="6" height="13" rx="1.5" />
        <rect x="176" y="124" width="6" height="24" rx="1.5" />
      </g>
      <rect x="128" y="164" width="56" height="4" rx="2" fill={MUTED} opacity="0.3" />
      <rect x="128" y="174" width="38" height="4" rx="2" fill={MUTED} opacity="0.3" />
      <rect x="128" y="190" width="64" height="10" rx="5" fill={PRIMARY} opacity="0.7" />

      <path d="M196 90c12-10 18-18 28-24" fill="none" stroke={PRIMARY} strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round" opacity="0.45" />

      <g transform="translate(240 58) rotate(38)">
        <g className="cs-float">
          <path className="cs-flame" d="M-5 20Q0 38 5 20Z" fill="var(--warning)" />
          <path d="M-8 8-16 22-8 20ZM8 8l8 14-8-2Z" fill={PRIMARY} opacity="0.7" />
          <path d="M0-30c12 12 12 40 8 50H-8c-4-10-4-38 8-50Z" fill={PRIMARY} />
          <circle cy="-8" r="5" fill={CARD} stroke={PRIMARY} strokeWidth="2" />
        </g>
      </g>

      {[
        { x: 66, y: 54, s: 1, d: "0s" },
        { x: 262, y: 150, s: 0.8, d: "0.8s" },
        { x: 282, y: 34, s: 0.6, d: "1.6s" },
        { x: 52, y: 176, s: 0.7, d: "1.2s" },
      ].map(({ x, y, s, d }) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
          <path className="cs-twinkle" style={{ animationDelay: d }} d="M0-8 2 -2 8 0 2 2 0 8-2 2-8 0-2-2Z" fill={PRIMARY} opacity="0.6" />
        </g>
      ))}
    </svg>
  );
}

/** Shown inside the admin layout for addresses that have no page yet. */
export async function NotFoundView() {
  const t = await getT("Common");

  const art = enter("fadeIn", 0);
  const badge = enter("fadeInUp", 150, "faster");
  const actions = enter("fadeInUp", 390, "faster");

  return (
    <div className="flex h-full flex-col items-center justify-center px-6 py-10 text-center">
      <style>{`
        @keyframes cs-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes cs-flicker { 0%, 100% { transform: scaleY(1); opacity: 1; } 50% { transform: scaleY(0.7); opacity: 0.75; } }
        @keyframes cs-rotate { to { transform: rotate(360deg); } }
        @keyframes cs-twinkle { 0%, 100% { transform: scale(1); opacity: 0.6; } 50% { transform: scale(0.5); opacity: 0.2; } }
        .cs-float { animation: cs-float 3s ease-in-out infinite; }
        .cs-flame { transform-box: fill-box; transform-origin: top center; animation: cs-flicker 0.35s ease-in-out infinite; }
        .cs-twinkle { transform-box: fill-box; transform-origin: center; animation: cs-twinkle 2.4s ease-in-out infinite; }
        .cs-spin, .cs-spin-reverse { transform-box: fill-box; transform-origin: center; animation: cs-rotate 8s linear infinite; }
        .cs-spin-reverse { animation-direction: reverse; animation-duration: 6s; }
        @media (prefers-reduced-motion: reduce) {
          .cs-float, .cs-flame, .cs-twinkle, .cs-spin, .cs-spin-reverse { animation: none; }
        }
      `}</style>

      <div className={art.className} style={art.style}>
        <ComingSoonIllustration />
      </div>

      <span
        className={`mt-6 inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary ${badge.className}`}
        style={badge.style}
      >
        <Sparkles size={13} aria-hidden />
        {t("comingSoon")}
      </span>

      <div className={`mt-6 flex flex-wrap items-center justify-center gap-3 ${actions.className}`} style={actions.style}>
        <BackButton />
        <AppLink href="/dashboard" className={buttonVariants()}>
          <LayoutDashboard size={15} />
          {t("goToDashboard")}
        </AppLink>
      </div>
    </div>
  );
}
