"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  /** One entry per line — each rises out of its own mask. */
  lines: ReactNode[];
  className?: string;
  delay?: number;
  stagger?: number;
  /** Play on mount instead of on scroll (use above the fold). */
  immediate?: boolean;
};

export default function LineReveal({
  lines,
  className,
  delay = 0,
  stagger = 0.09,
  immediate = false,
}: Props) {
  const reduced = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { delayChildren: delay, staggerChildren: reduced ? 0 : stagger } },
  };

  const line: Variants = {
    hidden: { y: reduced ? "0%" : "105%" },
    show: {
      y: "0%",
      transition: { duration: reduced ? 0 : 0.95, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const play = immediate
    ? { animate: "show" as const }
    : {
        whileInView: "show" as const,
        viewport: { once: true, amount: 0.4 } as const,
      };

  return (
    <motion.div
      data-line-reveal
      className={className}
      variants={container}
      initial="hidden"
      {...play}
    >
      {lines.map((content, i) => (
        // The mask is a plain span; only the inner element moves.
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span className="block" variants={line}>
            {content}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}
