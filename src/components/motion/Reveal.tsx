"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Seconds to stagger behind neighbours. */
  delay?: number;
  /** Travel distance in px. */
  y?: number;
  /** Fraction of the element that must be visible before it plays. */
  amount?: number;
};

/**
 * Fade + rise on first scroll into view.
 *
 * `amount` is low by design: on a phone a tall block may never reach 50%
 * visibility, which would leave it invisible forever.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  amount = 0.15,
}: Props) {
  const reduced = useReducedMotion();

  const variants: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0 : 0.8, delay, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.div
      // Hook for the <noscript> fallback in layout.tsx — Framer writes
      // opacity:0 into the SSR markup, so without JS this would stay blank.
      data-reveal
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount, margin: "0px 0px -8% 0px" }}
    >
      {children}
    </motion.div>
  );
}
