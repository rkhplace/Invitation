"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  /** Direction the mask opens from. */
  from?: "bottom" | "left";
};

/**
 * Photo reveal: the frame unmasks while the image inside settles back
 * from a slight zoom. Two counter-moving layers is what makes it read as
 * "unveiling" rather than "fading in".
 */
export default function MaskReveal({
  children,
  className,
  style,
  delay = 0,
  from = "bottom",
}: Props) {
  const reduced = useReducedMotion();

  const closed =
    from === "bottom" ? "inset(0% 0% 100% 0%)" : "inset(0% 100% 0% 0%)";

  const mask: Variants = {
    hidden: { clipPath: reduced ? "inset(0% 0% 0% 0%)" : closed },
    show: {
      clipPath: "inset(0% 0% 0% 0%)",
      transition: { duration: reduced ? 0 : 1.25, delay, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const inner: Variants = {
    hidden: { scale: reduced ? 1 : 1.22 },
    show: {
      scale: 1,
      transition: { duration: reduced ? 0 : 1.6, delay, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.div
      data-reveal
      className={className}
      variants={mask}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      style={{ ...style, willChange: "clip-path" }}
    >
      <motion.div variants={inner} className="h-full w-full">
        {children}
      </motion.div>
    </motion.div>
  );
}
