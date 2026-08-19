"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";

export const WA_NUMBER = "6281234567890";

/**
 * Desktop-only floating button. On phones the sticky MobileCta bar covers
 * this job, and two overlapping floating actions is one too many.
 */
export default function FloatingWa() {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setShow(y > window.innerHeight * 0.9));

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          initial={{ y: "140%" }}
          animate={{ y: "0%" }}
          exit={{ y: "140%" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo Aksara, saya mau tanya undangan digital")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-90 hidden items-center gap-2.5 rounded-full bg-[#1F8A4C] px-5 py-3.5 text-[0.74rem] uppercase tracking-[0.14em] text-white shadow-[0_14px_34px_rgba(31,138,76,.35)] transition-colors hover:bg-[#187038] lg:inline-flex"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
            <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.8-.6-3.1-1.3-5.1-4.4-5.3-4.6-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.4.7-.4h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.4 2.5 1.5.3.1.4.1.6-.1l.9-1c.2-.2.3-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.4z" />
          </svg>
          Chat Kami
        </motion.a>
      )}
    </AnimatePresence>
  );
}
