"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const pad = (n: number) => String(n).padStart(2, "0");

function diff(target: number) {
  const d = Math.max(0, target - Date.now());
  return {
    days: String(Math.floor(d / 864e5)),
    hours: pad(Math.floor(d / 36e5) % 24),
    minutes: pad(Math.floor(d / 6e4) % 60),
    seconds: pad(Math.floor(d / 1e3) % 60),
  };
}

/** One digit column — the old value rolls out as the new one rolls in. */
function Digit({ char, reduced }: { char: string; reduced: boolean | null }) {
  if (reduced) return <span className="inline-block">{char}</span>;

  return (
    <span className="relative inline-block h-[1em] w-[0.62em] overflow-hidden align-baseline">
      <AnimatePresence initial={false}>
        <motion.span
          key={char}
          initial={{ y: "105%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-105%" }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {char}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Countdown({ startsAt }: { startsAt: string }) {
  const target = new Date(startsAt).getTime();
  const reduced = useReducedMotion();
  // Zeros on the server so hydration matches, then tick on the client.
  const [t, setT] = useState({ days: "0", hours: "00", minutes: "00", seconds: "00" });

  useEffect(() => {
    setT(diff(target));
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const cells: [string, string][] = [
    ["Hari", t.days],
    ["Jam", t.hours],
    ["Menit", t.minutes],
    ["Detik", t.seconds],
  ];

  return (
    <div className="mx-auto grid max-w-[400px] grid-cols-4 gap-2">
      {cells.map(([label, value], i) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="inv-panel-2 border px-2 py-4 text-center"
          style={{ borderColor: "color-mix(in srgb, var(--i-accent) 25%, transparent)" }}
        >
          <b
            className="flex justify-center font-serif text-[1.85rem] font-normal leading-none tabular-nums"
            style={{ color: "var(--i-accent)" }}
          >
            {value.split("").map((c, idx) => (
              <Digit key={idx} char={c} reduced={reduced} />
            ))}
          </b>
          <small
            className="mt-1 block text-[0.55rem] uppercase tracking-[0.18em]"
            style={{ color: "var(--i-muted)" }}
          >
            {label}
          </small>
        </motion.div>
      ))}
    </div>
  );
}
