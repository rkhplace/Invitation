"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { scrollTo } from "@/lib/smooth";
import { WA_NUMBER } from "./FloatingWa";

/**
 * Phone-only sticky action bar. On a small screen the pricing section is a
 * long way from wherever the reader happens to be, so keep the two things
 * that matter — see prices, start a chat — permanently in thumb reach.
 */
export default function MobileCta() {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    // Hide again over the footer so it never covers the contact details.
    setShow(y > window.innerHeight * 0.85 && y < max - window.innerHeight * 0.5);
  });

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: "130%" }}
          animate={{ y: "0%" }}
          exit={{ y: "130%" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-90 flex gap-2 border-t border-line-soft bg-cream/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden"
        >
          <button
            onClick={() => scrollTo("#harga", -64)}
            className="flex h-12 flex-1 items-center justify-center rounded-full border border-line text-[0.7rem] uppercase tracking-[0.18em]"
          >
            Lihat Harga
          </button>
          <a
            href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo Aksara, saya mau buat undangan digital")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 flex-1 items-center justify-center rounded-full bg-ink text-[0.7rem] uppercase tracking-[0.18em] text-cream"
          >
            Chat WhatsApp
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
