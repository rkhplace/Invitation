"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useIsMobile } from "@/lib/useIsMobile";

type Props = {
  children: ReactNode;
  className?: string;
  /**
   * Drift as a fraction of the layer's own height across the scroll pass.
   * 0.2 ≈ subtle. The child must overflow its container so the drift
   * never exposes an edge.
   */
  speed?: number;
};

export default function Parallax({ children, className, speed = 0.2 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Phones repaint large images expensively; halve the travel there.
  const amount = (reduced ? 0 : isMobile ? speed * 0.45 : speed) * 50;
  const y = useTransform(scrollYProgress, [0, 1], [`${-amount}%`, `${amount}%`]);

  return (
    <motion.div ref={ref} className={className} style={{ y, willChange: "transform" }}>
      {children}
    </motion.div>
  );
}
