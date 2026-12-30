import type { CSSProperties } from "react";

type AnimateSpeed = "faster" | "fast" | "slow";

export function enter(effect: string, delayMs = 0, speed: AnimateSpeed = "fast"): { className: string; style: CSSProperties } {
  return {
    className: `animate__animated animate__${effect} animate__${speed}`,
    style: { animationDelay: `${delayMs}ms` },
  };
}
