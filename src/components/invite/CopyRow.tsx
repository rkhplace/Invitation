"use client";

import { useState } from "react";

export default function CopyRow({
  label,
  value,
  display,
  holder,
  buttonLabel = "Salin Nomor",
}: {
  label: string;
  value: string;
  display?: React.ReactNode;
  holder: string;
  buttonLabel?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = value;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1900);
  }

  return (
    <div
      className="brackets inv-panel-2 relative mb-3 border p-6 text-center"
      style={{ borderColor: "color-mix(in srgb, var(--i-accent) 25%, transparent)" }}
    >
      <p
        className="mb-2 text-[0.6rem] uppercase tracking-[0.26em]"
        style={{ color: "var(--i-accent)" }}
      >
        {label}
      </p>
      <div className="mb-1 font-serif text-[1.55rem] leading-snug">{display ?? value}</div>
      <p className="mb-4 text-[0.79rem]" style={{ color: "var(--i-muted)" }}>
        {holder}
      </p>
      <button
        onClick={copy}
        className="inline-flex min-h-11 items-center rounded-full border px-5 py-2.5 text-[0.6rem] uppercase tracking-[0.2em] transition-colors active:scale-97"
        style={
          copied
            ? { background: "var(--i-accent)", color: "var(--i-bg)", borderColor: "var(--i-accent)" }
            : {
                color: "var(--i-accent)",
                borderColor: "color-mix(in srgb, var(--i-accent) 45%, transparent)",
              }
        }
      >
        {copied ? "Tersalin ✓" : buttonLabel}
      </button>
    </div>
  );
}
