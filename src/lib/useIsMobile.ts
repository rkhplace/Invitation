"use client";

import { useEffect, useState } from "react";

/**
 * Matches the Tailwind `lg` breakpoint. Returns false during SSR and the
 * first client render so markup stays stable, then corrects on mount.
 */
export function useIsMobile(query = "(max-width: 1023px)") {
  const [is, setIs] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setIs(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);

  return is;
}
