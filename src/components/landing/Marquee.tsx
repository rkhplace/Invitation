"use client";

import { motion, useReducedMotion } from "motion/react";

const ITEMS = [
  "Desain kustom",
  "RSVP real-time",
  "Amplop digital",
  "Galeri prewedding",
  "Buku tamu",
  "QR check-in",
  "Hitung mundur",
  "Musik latar",
  "Peta & rute",
  "Live streaming",
  "Nama tamu otomatis",
  "Revisi cepat",
];

export default function Marquee() {
  const reduced = useReducedMotion();

  return (
    <div className="overflow-hidden border-y border-white/10 bg-ink py-4 text-cream">
      <motion.div
        className="flex w-max"
        animate={reduced ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 34, ease: "linear", repeat: Infinity }}
      >
        {/* Two identical halves make the -50% wrap seamless. */}
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-6 whitespace-nowrap px-6 font-serif text-[1.05rem] italic opacity-90 sm:gap-9 sm:px-9 sm:text-[1.15rem]"
          >
            {item}
            <i className="text-[0.6rem] not-italic text-gold-2">✦</i>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
