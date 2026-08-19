"use client";

import { useMemo } from "react";
import { useReducedMotion } from "motion/react";
import { useIsMobile } from "@/lib/useIsMobile";

type Kind = "dust" | "petals" | "none";

/**
 * Slow ambient particles behind the invitation content.
 *
 * These used to be Framer `motion.span`s, which meant a dozen independent
 * JS animation loops fighting scroll for the main thread. They are now
 * plain elements driven by a CSS keyframe animating only transform and
 * opacity, so the compositor handles them off the main thread.
 */
export default function Ambient({ kind }: { kind: Kind }) {
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  const count = kind === "none" ? 0 : isMobile ? 8 : 16;

  // Deterministic pseudo-random so server and client markup agree.
  const bits = useMemo(() => {
    const rnd = (seed: number) => {
      const x = Math.sin(seed * 12.9898) * 43758.5453;
      return x - Math.floor(x);
    };
    return Array.from({ length: count }, (_, i) => {
      const spin = Math.round(rnd(i + 200) * 360);
      return {
        left: rnd(i + 1) * 100,
        size: kind === "petals" ? 6 + rnd(i + 40) * 8 : 2 + rnd(i + 40) * 2.5,
        delay: rnd(i + 80) * 16,
        duration: (kind === "petals" ? 17 : 24) + rnd(i + 120) * 12,
        drift: Math.round((rnd(i + 160) - 0.5) * 90),
        spin,
        turn: kind === "petals" ? spin + 220 : spin,
        peak: 0.25 + rnd(i + 240) * 0.4,
      };
    });
  }, [count, kind]);

  if (kind === "none" || reduced || count === 0) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-1 overflow-hidden">
      {bits.map((b, i) => (
        <span
          key={i}
          className="ambient-bit"
          style={
            {
              left: `${b.left}%`,
              width: b.size,
              height: kind === "petals" ? b.size * 0.72 : b.size,
              borderRadius: kind === "petals" ? "60% 0 60% 0" : "50%",
              background:
                kind === "petals"
                  ? "color-mix(in srgb, var(--i-accent) 55%, white)"
                  : "var(--i-accent)",
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
              "--a-spin": `${b.spin}deg`,
              "--a-turn": `${b.turn}deg`,
              "--a-drift": `${b.drift}px`,
              "--a-peak": b.peak,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
