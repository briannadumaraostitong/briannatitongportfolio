"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

type FadeInProps = {
  children: ReactNode;
  /** Seconds to wait before starting, for staggering items in a grid */
  delay?: number;
  className?: string;
};

/*
  Scroll reveal: fades content up 24px the first time it scrolls into view.
  - once: true -> it never hides again when scrolling back up.
  - amount: 0.2 -> starts when 20% of the element is visible.
  - Only opacity/transform change, so there is no layout shift.
  - data-reveal lets the <noscript> rule in layout.tsx show it if JavaScript is off.
*/
export function FadeIn({ children, delay = 0, className }: FadeInProps) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
    >
      {children}
    </m.div>
  );
}
