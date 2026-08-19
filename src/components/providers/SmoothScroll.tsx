"use client";

import { useEffect } from "react";
import { setLenis } from "@/lib/smooth";

/**
 * Lenis inertia scrolling — **desktop only, on purpose**.
 *
 * Most guests open a wedding invitation on a phone, and smooth-scroll
 * libraries are a net loss there: they replace the OS momentum curve
 * users expect, fight iOS rubber-banding, and add a frame of latency to
 * every swipe. Touch devices get plain native scrolling instead.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    let lenis: import("lenis").default | null = null;
    let raf = 0;
    let cancelled = false;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      setLenis(lenis);

      const loop = (time: number) => {
        lenis?.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
