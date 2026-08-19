"use client";

import { useEffect, useState } from "react";
import type { Wish } from "@/lib/rsvp-store";
import type { Invitation } from "@/lib/invitations";

type State = "idle" | "sending" | "done" | "error";

export default function Rsvp({
  slug,
  words,
  guestName,
}: {
  slug: string;
  words: Invitation["words"];
  guestName?: string;
}) {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const [name, setName] = useState(guestName ?? "");
  const [status, setStatus] = useState(words.attendYes);
  const [guests, setGuests] = useState("1 orang");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let alive = true;
    fetch(`/api/rsvp?slug=${encodeURIComponent(slug)}`)
      .then((r) => r.json())
      .then((d) => alive && setWishes(d.wishes ?? []))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [slug]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, name, status, guests, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Gagal mengirim");
      setWishes((w) => [data.wish, ...w]);
      setMessage("");
      setState("done");
      setTimeout(() => setState("idle"), 2600);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengirim");
      setState("error");
    }
  }

  const label = (t: string) => (
    <label
      className="mb-2 block text-[0.6rem] uppercase tracking-[0.24em]"
      style={{ color: "var(--i-muted)" }}
    >
      {t}
    </label>
  );

  return (
    <>
      <form onSubmit={submit} noValidate>
        <div className="mb-4">
          {label("Nama")}
          <input
            className="inv-field"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama lengkap Anda"
            required
          />
        </div>

        <div className="mb-4">
          {label("Kehadiran")}
          <select
            className="inv-field"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>{words.attendYes}</option>
            <option>Masih ragu</option>
            <option>{words.attendNo}</option>
          </select>
        </div>

        <div className="mb-4">
          {label("Jumlah orang")}
          <select
            className="inv-field"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            <option>1 orang</option>
            <option>2 orang</option>
            <option>3 orang</option>
            <option>4 orang</option>
          </select>
        </div>

        <div className="mb-4">
          {label("Ucapan & doa")}
          <textarea
            className="inv-field min-h-24 resize-y"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tulis doa terbaik Anda untuk kedua mempelai"
          />
        </div>

        <button
          type="submit"
          disabled={state === "sending"}
          className="inv-btn inv-btn-solid w-full disabled:opacity-60"
        >
          {state === "sending"
            ? "Mengirim…"
            : state === "done"
              ? "Terima kasih ✓"
              : "Kirim Konfirmasi"}
        </button>

        {state === "error" && (
          <p className="mt-3 text-center text-[0.8rem] text-red-400">{error}</p>
        )}
      </form>

      <div className="mt-8 max-h-[300px] overflow-y-auto pr-2">
        {wishes.map((w) => (
          <div
            key={w.id}
            className="border-t py-4"
            style={{ borderColor: "color-mix(in srgb, var(--i-accent) 16%, transparent)" }}
          >
            <b className="block font-serif text-[1.06rem] font-normal">{w.name}</b>
            <small
              className="text-[0.58rem] uppercase tracking-[0.16em]"
              style={{ color: "var(--i-accent)" }}
            >
              {w.status}
            </small>
            <p className="mt-2 text-[0.89rem]" style={{ color: "var(--i-muted)" }}>
              {w.message}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
