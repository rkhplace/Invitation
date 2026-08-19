"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { scrollTo, setScrollLocked, releaseScrollLock } from "@/lib/smooth";

const LINKS = [
  { href: "#kisah", label: "Tentang" },
  { href: "#template", label: "Template" },
  { href: "#fitur", label: "Fitur" },
  { href: "#harga", label: "Harga" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > window.innerHeight * 0.7);
    // Never hide the bar while the menu is open, or near the top.
    setHidden(!open && y > prev && y > window.innerHeight * 1.05);
  });

  useEffect(() => releaseScrollLock, []);

  const go = (href: string) => {
    if (open) {
      setOpen(false);
      setScrollLocked(false);
    }
    // Wait for the lock release to restore scroll position first.
    requestAnimationFrame(() => scrollTo(href, -64));
  };

  const toggleMenu = () => {
    const next = !open;
    setOpen(next);
    setScrollLocked(next);
  };

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`nav fixed inset-x-0 top-0 z-[100] flex items-center justify-between gap-4 px-[clamp(16px,5vw,72px)] pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 text-white transition-[background,backdrop-filter,box-shadow,color] duration-500 ${
          solid ? "nav-solid" : ""
        }`}
      >
        <button
          onClick={() => scrollTo(0)}
          className="tap flex flex-none items-baseline gap-2"
          aria-label="Ke atas"
        >
          <b className="font-serif text-xl font-medium uppercase tracking-[0.24em] sm:text-2xl sm:tracking-[0.26em]">
            Aksara
          </b>
          <i className="hidden text-[0.54rem] not-italic uppercase tracking-[0.3em] opacity-60 sm:inline">
            Undangan
          </i>
        </button>

        <nav className="hidden lg:block">
          <ul className="flex gap-8">
            {LINKS.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className="nav-link tap relative text-[0.73rem] uppercase tracking-[0.19em] opacity-85 transition-opacity hover:opacity-100"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <button
          onClick={() => go("#harga")}
          className="hidden flex-none rounded-full border border-current px-5 py-3 text-[0.68rem] uppercase tracking-[0.2em] transition-colors duration-500 hover:border-gold hover:bg-gold hover:text-white lg:inline-flex"
        >
          Buat Undangan
        </button>

        {/* 44×44 hit area — the previous burger was 31px tall. */}
        <button
          onClick={toggleMenu}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          className="relative z-[102] -mr-2 flex h-11 w-11 flex-none items-center justify-center lg:hidden"
        >
          <span className="relative block h-4 w-6">
            <motion.span
              animate={{ y: open ? 7 : 0, rotate: open ? 45 : 0 }}
              transition={{ duration: 0.3 }}
              className="absolute left-0 top-0 block h-px w-6 bg-current"
            />
            <motion.span
              animate={{ opacity: open ? 0 : 1 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 top-[7px] block h-px w-6 bg-current"
            />
            <motion.span
              animate={{ y: open ? -7 : 0, rotate: open ? -45 : 0 }}
              transition={{ duration: 0.3 }}
              className="absolute left-0 top-[14px] block h-px w-6 bg-current"
            />
          </span>
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[99] flex flex-col items-center justify-center gap-1 bg-ink text-center text-cream"
          >
            {LINKS.map((l, i) => (
              <motion.button
                key={l.href}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.05, duration: 0.4 }}
                onClick={() => go(l.href)}
                className="px-8 py-3 font-serif text-[2.1rem] leading-tight opacity-90 active:text-gold-2"
              >
                {l.label}
              </motion.button>
            ))}
            <motion.a
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + LINKS.length * 0.05, duration: 0.4 }}
              href="#harga"
              onClick={(e) => {
                e.preventDefault();
                go("#harga");
              }}
              className="mt-6 rounded-full border border-gold px-7 py-3.5 text-[0.7rem] uppercase tracking-[0.2em] text-gold-2"
            >
              Buat Undangan
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
