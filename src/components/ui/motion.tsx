"use client"

import * as React from "react"
import { cn } from "@/lib/utils"


const ENTRANCE_CLASS = {
  down: "animate__fadeInDown",
  up: "animate__fadeInUp",
  left: "animate__fadeInLeft",
  right: "animate__fadeInRight",
  scale: "animate__zoomIn",
  backInUp: "animate__backInUp",
} as const

type FadeSlideDirection = keyof typeof ENTRANCE_CLASS

export interface FadeInProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: FadeSlideDirection
  interactive?: boolean
  duration?: number
  index?: number
  staggerStep?: number
}

export const FadeIn = React.forwardRef<HTMLDivElement, FadeInProps>(
  ({ direction = "down", interactive = false, duration, index, staggerStep = 0.05, className, style, ...props }, ref) => {
    const delay = index ? index * staggerStep : 0
    const seconds = duration ?? (direction === "backInUp" ? 0.7 : 0.4)

    return (
      <div
        ref={ref}
        className={cn(
          "animate__animated",
          ENTRANCE_CLASS[direction],
          interactive && "transition-transform duration-150 ease-out hover:scale-[1.01] active:scale-[0.99] motion-reduce:transition-none",
          className
        )}
        style={{
          ["--animate-duration" as string]: `${seconds}s`,
          animationDelay: `${delay}s`,
          animationFillMode: "backwards",
          ...style,
        }}
        {...props}
      />
    )
  }
)
FadeIn.displayName = "FadeIn"

export interface ExpandCollapseProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean
  duration?: number
}

export const ExpandCollapse = ({ open, duration = 0.2, className, children, style, ...props }: ExpandCollapseProps) => (
  <div
    className="grid transition-[grid-template-rows,opacity] ease-in-out motion-reduce:transition-none"
    style={{
      gridTemplateRows: open ? "1fr" : "0fr",
      opacity: open ? 1 : 0,
      transitionDuration: `${duration}s`,
    }}
    aria-hidden={!open}
    {...(!open ? { inert: true } : {})}
  >
    <div className={cn("min-h-0 overflow-hidden", className)} style={style} {...props}>
      {children}
    </div>
  </div>
)
