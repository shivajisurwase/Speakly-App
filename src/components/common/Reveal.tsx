"use client"

import { useState, type ReactNode } from 'react';
import { FadeIn, type FadeInProps } from '@/components/ui/motion';

type RevealProps = {
  /** Play the entrance. Read once at mount: a later re-render never cuts the animation short. Default true. */
  play?: boolean;
  /** Position in a staggered group; each step delays the entrance a little more. */
  index?: number;
  direction?: FadeInProps['direction'];
  staggerStep?: number;
  className?: string;
  children: ReactNode;
};

/**
 * Entrance animation for a card or panel, built on FadeIn. Pass `play={false}` for remounts that shouldn't replay it
 * (e.g. a form section re-created after a preset or discard); the children then render with no wrapper at all.
 */
export function Reveal({ play = true, index = 0, direction = 'up', staggerStep = 0.07, className, children }: RevealProps) {
  const [animate] = useState(play);
  if (!animate) return <>{children}</>;
  return (
    <FadeIn direction={direction} index={index} staggerStep={staggerStep} className={className}>
      {children}
    </FadeIn>
  );
}
