"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
};

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Photo reveal: a curtain slides up off the picture while the picture
 * itself settles back from a slight zoom.
 *
 * The earlier version clipped the photo's own container from
 * `inset(0 0 100%)` to open. That made *invisible* the resting state, so
 * a single missed trigger left a blank hole where the couple should be —
 * which is exactly what happened. Now the photograph is always painted at
 * full opacity and never depends on an animation to exist; only the
 * decorative curtain on top of it is animated, and a timer removes that
 * curtain outright if it has not already retreated. The worst case is a
 * photo that appears without ceremony, never one that fails to appear.
 */
export default function MaskReveal({ children, className, style, delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [curtain, setCurtain] = useState(true);

  useEffect(() => {
    if (reduced) {
      setCurtain(false);
      return;
    }
    // Unmounting is a React state change, not an animation — it happens
    // even if the animation loop is starved or the observer never fires.
    const failsafe = window.setTimeout(() => setCurtain(false), 5000);
    return () => window.clearTimeout(failsafe);
  }, [reduced]);

  return (
    <div ref={ref} className={`relative ${className ?? ""}`} style={style}>
      <motion.div
        className="h-full w-full"
        initial={reduced ? false : { scale: 1.14 }}
        animate={{ scale: inView || !curtain ? 1 : 1.14 }}
        transition={{ duration: reduced ? 0 : 1.5, delay, ease: EASE }}
      >
        {children}
      </motion.div>

      {/*
       * Deliberately not wrapped in AnimatePresence: an exit animation
       * would make removal wait on the animation loop again, which is the
       * very dependency this component exists to avoid. Plain conditional
       * rendering means React tears the curtain out immediately.
       */}
      {curtain && !reduced && (
        <motion.span
          aria-hidden
          className="absolute inset-0 origin-bottom"
          style={{ background: "var(--i-panel)" }}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: inView ? 0 : 1 }}
          transition={{ duration: 1.05, delay, ease: EASE }}
          onAnimationComplete={() => {
            if (inView) setCurtain(false);
          }}
        />
      )}
    </div>
  );
}
