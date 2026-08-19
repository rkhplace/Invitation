"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { unsplash } from "@/lib/invitations";
import { setScrollLocked } from "@/lib/smooth";

export default function Gallery({
  photos,
  variant,
}: {
  photos: string[];
  variant: "mosaic" | "rail";
}) {
  const [index, setIndex] = useState<number | null>(null);
  const isOpen = index !== null;

  // Freeze the page behind the lightbox, and always release on unmount.
  useEffect(() => {
    setScrollLocked(isOpen);
    return () => setScrollLocked(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i === null ? i : (i + 1) % photos.length));
      if (e.key === "ArrowLeft")
        setIndex((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, photos.length]);

  const step = (dir: number) =>
    setIndex((i) => (i === null ? i : (i + dir + photos.length) % photos.length));

  return (
    <>
      <div
        className={
          variant === "rail"
            ? "-mx-[clamp(20px,5vw,70px)] flex snap-x snap-mandatory gap-2 overflow-x-auto px-[clamp(20px,5vw,70px)] pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            : "grid grid-cols-2 gap-2"
        }
      >
        {photos.map((id, i) => (
          <motion.figure
            key={id}
            data-reveal
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setIndex(i)}
            className={`m-0 cursor-zoom-in overflow-hidden ${
              variant === "rail"
                ? "w-[clamp(200px,58vw,300px)] flex-none snap-start"
                : i === 0
                  ? "row-span-2"
                  : ""
            }`}
            style={{ background: "var(--i-panel-2)" }}
          >
            <div
              className={`relative ${
                variant === "rail" ? "aspect-3/4" : i === 0 ? "aspect-[1/2.03]" : "aspect-square"
              }`}
            >
              <Image
                src={unsplash(id, 700)}
                alt={`Galeri ${i + 1}`}
                fill
                sizes="(max-width: 520px) 50vw, 250px"
                className="object-cover"
              />
            </div>
          </motion.figure>
        ))}
      </div>

      {variant === "rail" && (
        <p
          className="mt-3 text-[0.62rem] uppercase tracking-[0.24em]"
          style={{ color: "var(--i-muted)" }}
        >
          Geser ke samping →
        </p>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[95] flex touch-none items-center justify-center bg-black/95"
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau foto"
            onClick={() => setIndex(null)}
          >
            <motion.div
              key={index}
              // Drag down (or up) to dismiss — the gesture phone users expect.
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.55}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.y) > 110 || Math.abs(info.velocity.y) > 550) {
                  setIndex(null);
                }
              }}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-[78svh] w-full max-w-3xl cursor-grab active:cursor-grabbing"
            >
              <Image
                src={unsplash(photos[index], 1400)}
                alt={`Galeri ${index + 1}`}
                fill
                sizes="100vw"
                className="pointer-events-none object-contain"
                priority
              />
            </motion.div>

            {/* Controls sit outside the draggable layer so a swipe never hits them. */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIndex(null);
              }}
              aria-label="Tutup"
              className="absolute right-3 top-[max(0.75rem,env(safe-area-inset-top))] flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl leading-none text-white backdrop-blur-sm"
            >
              ×
            </button>

            <div className="absolute inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] flex items-center justify-center gap-5">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="Foto sebelumnya"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm"
              >
                ‹
              </button>
              <span className="text-[0.7rem] tracking-[0.2em] text-white/70">
                {index + 1} / {photos.length}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="Foto berikutnya"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm"
              >
                ›
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
