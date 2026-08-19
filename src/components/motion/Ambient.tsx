"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useIsMobile } from "@/lib/useIsMobile";

type Kind = "dust" | "petals" | "none";

/**
 * Slow ambient particles behind the invitation content.
 *
 * Kept deliberately cheap: a dozen or so transform-only elements, no
 * canvas, no per-frame JS. Phones halve the count, and reduced-motion
 * removes them entirely.
 */
export default function Ambient({ kind }: { kind: Kind }) {
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  const count = kind === "none" ? 0 : isMobile ? 10 : 18;

  // Deterministic pseudo-random so server and client markup agree.
  const bits = useMemo(() => {
    const rnd = (seed: number) => {
      const x = Math.sin(seed * 12.9898) * 43758.5453;
      return x - Math.floor(x);
    };
    return Array.from({ length: count }, (_, i) => ({
      left: rnd(i + 1) * 100,
      size: kind === "petals" ? 6 + rnd(i + 40) * 8 : 2 + rnd(i + 40) * 2.5,
      delay: rnd(i + 80) * 14,
      duration: (kind === "petals" ? 15 : 20) + rnd(i + 120) * 12,
      drift: (rnd(i + 160) - 0.5) * 90,
      spin: rnd(i + 200) * 360,
      opacity: 0.25 + rnd(i + 240) * 0.45,
    }));
  }, [count, kind]);

  if (kind === "none" || reduced || count === 0) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-1 overflow-hidden"
    >
      {bits.map((b, i) => (
        <motion.span
          key={i}
          className="absolute block"
          style={{
            left: `${b.left}%`,
            top: "-8%",
            width: b.size,
            height: kind === "petals" ? b.size * 0.72 : b.size,
            borderRadius: kind === "petals" ? "60% 0 60% 0" : "50%",
            background:
              kind === "petals"
                ? "color-mix(in srgb, var(--i-accent) 55%, white)"
                : "var(--i-accent)",
            filter: kind === "dust" ? "blur(0.4px)" : "none",
          }}
          initial={{ y: "0vh", opacity: 0, rotate: b.spin }}
          animate={{
            y: "116vh",
            x: [0, b.drift, b.drift * 0.4],
            opacity: [0, b.opacity, b.opacity, 0],
            rotate: kind === "petals" ? b.spin + 220 : b.spin,
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: "linear",
            opacity: { times: [0, 0.12, 0.8, 1], duration: b.duration, delay: b.delay, repeat: Infinity },
          }}
        />
      ))}
    </div>
  );
}
