"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

function diff(target: number) {
  const d = Math.max(0, target - Date.now());
  return {
    days: Math.floor(d / 864e5),
    hours: pad(Math.floor(d / 36e5) % 24),
    minutes: pad(Math.floor(d / 6e4) % 60),
    seconds: pad(Math.floor(d / 1e3) % 60),
  };
}

export default function Countdown({ startsAt }: { startsAt: string }) {
  const target = new Date(startsAt).getTime();
  // Render zeros on the server so markup matches, then tick on the client.
  const [t, setT] = useState({ days: 0, hours: "00", minutes: "00", seconds: "00" });

  useEffect(() => {
    setT(diff(target));
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const cells: [string, string | number][] = [
    ["Hari", t.days],
    ["Jam", t.hours],
    ["Menit", t.minutes],
    ["Detik", t.seconds],
  ];

  return (
    <div className="mx-auto grid max-w-[400px] grid-cols-4 gap-2">
      {cells.map(([label, value]) => (
        <div
          key={label}
          className="inv-panel-2 border px-2 py-4 text-center"
          style={{ borderColor: "color-mix(in srgb, var(--i-accent) 25%, transparent)" }}
        >
          <b
            className="block font-serif text-[1.85rem] font-normal leading-none"
            style={{ color: "var(--i-accent)" }}
          >
            {value}
          </b>
          <small
            className="text-[0.55rem] uppercase tracking-[0.18em]"
            style={{ color: "var(--i-muted)" }}
          >
            {label}
          </small>
        </div>
      ))}
    </div>
  );
}
