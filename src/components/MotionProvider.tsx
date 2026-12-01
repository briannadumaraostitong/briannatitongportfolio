"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/*
  Wraps the whole app (in layout.tsx).
  - MotionConfig reducedMotion="user": if the visitor's OS has "reduce motion" on,
    Motion skips movement (the y slide) and only fades opacity, so content still appears.
  - LazyMotion + domAnimation: loads only the animation features we use, which keeps the
    JavaScript small. `strict` makes sure components use the light `m.div` (not `motion.div`).
*/
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
