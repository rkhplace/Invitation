"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { setScrollLocked, releaseScrollLock, scrollTo } from "@/lib/smooth";
import { unsplash, type Invitation as Inv } from "@/lib/invitations";
import Ambient from "@/components/motion/Ambient";
import MaskReveal from "@/components/motion/MaskReveal";
import Parallax from "@/components/motion/Parallax";
import Countdown from "./Countdown";
import Gallery from "./Gallery";
import Rsvp from "./Rsvp";
import CopyRow from "./CopyRow";

const EASE = [0.16, 1, 0.3, 1] as const;

/* Cover choreography — content staggers in, then the whole panel
   rises like a curtain to hand the guest over to the invitation. */
const coverStage: Variants = {
  hidden: { clipPath: "inset(0% 0% 0% 0%)" },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { staggerChildren: 0.11, delayChildren: 0.2 },
  },
  exit: {
    clipPath: "inset(0% 0% 100% 0%)",
    transition: { duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.34 },
  },
};

const coverItem: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
  exit: { opacity: 0, y: -22, transition: { duration: 0.4, ease: [0.4, 0, 1, 1] } },
};

/* ---------------- small pieces ---------------- */

/** Section eyebrow whose rules draw outward from the label. */
function Orn({ children }: { children: ReactNode }) {
  const rule = {
    hidden: { scaleX: 0 },
    show: { scaleX: 1, transition: { duration: 0.8, ease: EASE } },
  };

  return (
    <motion.p
      className="mb-5 flex items-center justify-center gap-3.5 text-[0.6rem] uppercase tracking-[0.3em]"
      style={{ color: "var(--i-accent)" }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.8 }}
      transition={{ staggerChildren: 0.05 }}
    >
      <motion.span
        variants={rule}
        className="h-px w-10 origin-right bg-current opacity-50"
      />
      <motion.span variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}>
        {children}
      </motion.span>
      <motion.span
        variants={rule}
        className="h-px w-10 origin-left bg-current opacity-50"
      />
    </motion.p>
  );
}

/** Heading that rises out of a mask, one line at a time. */
function Title({ plain, accent }: { plain: string; accent?: string }) {
  const reduced = useReducedMotion();
  const line: Variants = {
    hidden: { y: reduced ? "0%" : "110%" },
    show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
  };

  return (
    <motion.h2
      data-line-reveal
      className="mb-2 text-center font-serif text-[clamp(1.9rem,7.5vw,2.6rem)] font-normal leading-tight"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ staggerChildren: 0.08 }}
    >
      <span className="block overflow-hidden pb-[0.06em]">
        <motion.span className="block" variants={line}>
          {plain}
        </motion.span>
      </span>
      {accent && (
        <span className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block italic"
            variants={line}
            style={{ color: "var(--i-accent)" }}
          >
            {accent}
          </motion.span>
        </span>
      )}
    </motion.h2>
  );
}

function Sub({ children }: { children: ReactNode }) {
  return (
    <p
      className="mx-auto mb-9 max-w-[34ch] text-center text-[0.92rem]"
      style={{ color: "var(--i-muted)" }}
    >
      {children}
    </p>
  );
}

/**
 * Scroll-linked section.
 *
 * The previous version faded the whole block in once and then froze, so
 * every section travelled at exactly scroll speed — flat, and each
 * boundary read as a hard cut. Now two things happen continuously as the
 * section crosses the screen:
 *
 *   1. The content drifts against the section background, so foreground
 *      and background move at different rates. That difference is what
 *      the eye reads as depth.
 *   2. The section dims on the way in and on the way out, so neighbours
 *      overlap in attention instead of switching abruptly.
 */
function Section({
  children,
  className = "",
  /** Set false for full-bleed sections that own their own motion. */
  drift = true,
}: {
  children: ReactNode;
  className?: string;
  drift?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  /*
   * No useSpring here, on purpose. Wrapping scroll progress in a spring
   * gave every section its own continuously-running animation loop — ten
   * sections meant ten extra loops per frame, which is what made scrolling
   * stutter. Scroll position is already a smooth, frame-synced signal;
   * reading it directly is both cheaper and more responsive.
   */
  // Dim late and gently — a section is only faded once it is clearly on
  // its way out. Anything heavier reads as a rendering fault on a phone
  // in daylight rather than as depth.
  const opacity = useTransform(scrollYProgress, [0, 0.14, 0.86, 1], [0, 1, 1, 0.55]);
  const y = useTransform(scrollYProgress, [0, 1], drift ? [32, -32] : [0, 0]);

  if (reduced) {
    return (
      <section ref={ref} className={className}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      ref={ref}
      // Keeps the <noscript> safety net in layout.tsx covering sections —
      // their opacity now starts at 0 from a MotionValue, not a variant.
      data-reveal
      className={className}
      style={{ opacity }}
    >
      {/*
       * Only wrap when drifting. A transformed wrapper becomes the
       * containing block for absolutely-positioned children, which would
       * re-anchor the full-bleed background photos in the quote and
       * closing sections.
       */}
      {drift ? <motion.div style={{ y }}>{children}</motion.div> : children}
    </motion.section>
  );
}

/** Story timeline whose spine draws itself as the section scrolls past. */
function StoryTimeline({ story }: { story: Inv["story"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: scaleY } = useScroll({
    target: ref,
    offset: ["start 82%", "end 65%"],
  });

  return (
    <div ref={ref} className="relative pl-7">
      <motion.div
        className="absolute bottom-2 left-[5px] top-2 w-px origin-top"
        style={{
          background: "linear-gradient(var(--i-accent), transparent)",
          scaleY: reduced ? 1 : scaleY,
        }}
      />
      {story.map((s, i) => (
        <motion.div
          key={s.year}
          className="relative pb-7"
          initial={{ opacity: 0, x: -14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.65, delay: i * 0.05, ease: EASE }}
        >
          <motion.span
            className="absolute -left-7 top-2 h-[11px] w-[11px] rounded-full border"
            style={{ background: "var(--i-panel)", borderColor: "var(--i-accent)" }}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.45, delay: i * 0.05 + 0.15, ease: [0.34, 1.56, 0.64, 1] }}
          />
          <b
            className="mb-1 block text-[0.62rem] uppercase tracking-[0.26em]"
            style={{ color: "var(--i-accent)" }}
          >
            {s.year}
          </b>
          <h5 className="mb-1 font-serif text-[1.3rem] font-normal">{s.title}</h5>
          <p className="text-[0.89rem]" style={{ color: "var(--i-muted)" }}>
            {s.text}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

function FloatingButton({
  onClick,
  label,
  side,
  children,
}: {
  onClick: () => void;
  label: string;
  side: "left" | "right";
  children: ReactNode;
}) {
  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      whileTap={{ scale: 0.9 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      aria-label={label}
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-70 flex h-12 w-12 items-center justify-center rounded-full border ${
        side === "right" ? "right-4" : "left-4"
      }`}
      style={{
        background: "var(--i-panel)",
        borderColor: "color-mix(in srgb, var(--i-accent) 45%, transparent)",
        color: "var(--i-accent)",
      }}
    >
      {children}
    </motion.button>
  );
}

/* ---------------- main ---------------- */

export default function Invitation({
  data,
  guestName,
}: {
  data: Inv;
  guestName?: string;
}) {
  const [opened, setOpened] = useState(false);
  const [dark, setDark] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const readProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  const base = data.theme;
  const isWide = base.layout === "wide";
  const t = dark && data.themeDark ? { ...base, ...data.themeDark } : base;

  const themeVars = {
    "--i-bg": t.bg,
    "--i-panel": t.panel,
    "--i-panel-2": t.panel2,
    "--i-fg": t.fg,
    "--i-muted": t.muted,
    "--i-accent": t.accent,
    "--i-accent-soft": t.accentSoft,
  } as CSSProperties;

  // Cover holds the page still; always release, including on unmount.
  useEffect(() => {
    setScrollLocked(!opened);
    return releaseScrollLock;
  }, [opened]);

  function toggleMusic() {
    if (!audio.current) {
      audio.current = new Audio("/audio/song.mp3");
      audio.current.loop = true;
      audio.current.volume = 0.55;
    }
    const next = !musicOn;
    setMusicOn(next);
    if (next) audio.current.play().catch(() => {});
    else audio.current.pause();
  }

  function open() {
    setOpened(true);
    // Autoplay is allowed here because it rides the guest's own tap.
    toggleMusic();
  }

  function downloadIcs() {
    const start = new Date(data.startsAt);
    const end = new Date(start.getTime() + 6 * 36e5);
    const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Aksara//Undangan//ID",
      "BEGIN:VEVENT",
      `UID:${data.slug}-${Date.now()}@aksara.id`,
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:Pernikahan ${data.bride.name.split(" ")[0]} & ${data.groom.name.split(" ")[0]}`,
      `LOCATION:${data.events.at(-1)?.venue ?? ""}`,
      `DESCRIPTION:${data.events.map((e) => `${e.title} ${e.time}`).join(" - ")}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = `pernikahan-${data.slug}.ics`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const nameFont = t.script ? "font-[family-name:var(--font-parisienne)]" : "font-serif";
  const cardWidth = isWide ? "w-full" : "mx-auto w-full max-w-[500px]";
  const sectionPad = isWide
    ? "py-[clamp(60px,10vw,130px)] px-[clamp(20px,5vw,70px)]"
    : "py-[clamp(58px,12vw,92px)] px-[clamp(22px,6vw,40px)]";

  const brideFirst = data.bride.name.split(" ")[0];
  const groomFirst = data.groom.name.split(" ")[0];
  const shaped = t.frame === "arch" || t.frame === "gunungan";
  const shapeClass = t.frame === "arch" ? "frame-arch" : "frame-gunungan";

  const guestBlock = (
    <motion.div variants={coverItem}>
      <small
        className="mb-2 block text-[0.6rem] uppercase tracking-[0.22em]"
        style={{ color: "var(--i-muted)" }}
      >
        Kepada Yth. Bapak/Ibu/Saudara/i
      </small>
      <b className="mb-5 block text-balance font-serif text-[1.35rem] font-normal leading-snug">
        {guestName ?? "Tamu Undangan"}
      </b>
      {/*
       * A slow expanding ring draws the thumb to the one thing to press.
       * This used to animate box-shadow with var(--i-accent) in the
       * keyframes — Framer cannot interpolate a CSS variable there, so it
       * silently resolved to "none". A real element is both visible and
       * cheaper to animate.
       */}
      <span className="relative inline-flex">
        {!reduced && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full border"
            style={{ borderColor: "var(--i-accent)" }}
            // Explicit resting state — without it the ring sits at full
            // opacity during the 1.4s delay, then snaps.
            initial={{ scale: 1, opacity: 0 }}
            animate={{ scale: [1, 1.28], opacity: [0.55, 0] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: "easeOut", delay: 1.4 }}
          />
        )}
        <motion.button
          onClick={open}
          className="inv-btn inv-btn-solid relative"
          whileTap={{ scale: 0.95 }}
        >
          Buka Undangan
        </motion.button>
      </span>
    </motion.div>
  );

  return (
    <div
      className="inv min-h-svh transition-colors duration-700"
      style={themeVars}
    >
      {/* light / dark switch (Editorial only) */}
      {base.themeToggle && data.themeDark && (
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setDark((v) => !v)}
          aria-label={dark ? "Mode terang" : "Mode gelap"}
          aria-pressed={dark}
          className="fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-[80] flex h-11 w-11 items-center justify-center rounded-full border text-[0.8rem]"
          style={{
            background: "var(--i-panel)",
            borderColor: "color-mix(in srgb, var(--i-fg) 20%, transparent)",
            color: "var(--i-fg)",
          }}
        >
          {dark ? "☀" : "☾"}
        </motion.button>
      )}

      {/* Reading progress — a long invitation benefits from a sense of place. */}
      {opened && (
        <motion.div
          aria-hidden
          style={{ scaleX: readProgress, background: "var(--i-accent)" }}
          className="fixed inset-x-0 top-0 z-[75] h-[2px] origin-left"
        />
      )}

      {/* Particles drifting over the whole invitation, not just the cover. */}
      {opened && (
        <div className="pointer-events-none fixed inset-0 z-50">
          <Ambient kind={t.ambient} />
        </div>
      )}

      {/* ambient backdrop for column layouts */}
      {!isWide && (
        <div aria-hidden className="fixed inset-0 z-0 overflow-hidden">
          {/*
           * A 64px-wide source stretched to fill the screen. The blur comes
           * free from upscaling, so there is no filter for the GPU to
           * recompute — the previous blur(40px) over a full-viewport image
           * was the single most expensive thing on the page while scrolling.
           * eslint-disable-next-line @next/next/no-img-element
           */}
          <img
            src={unsplash(data.photos.cover, 64)}
            alt=""
            className="h-full w-full scale-110 object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: "color-mix(in srgb, var(--i-bg) 76%, transparent)" }}
          />
        </div>
      )}

      {/* ---------------- cover ---------------- */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            key="cover"
            variants={coverStage}
            initial="hidden"
            animate="visible"
            exit="exit"
            /*
             * overflow-y-auto is the fix for short phones: previously the
             * cover was a fixed-height flex centre, so on a 640px screen the
             * portrait + names + guest block overflowed and the "Buka
             * Undangan" button was clipped off the bottom. Now it scrolls.
             */
            className="fixed inset-0 z-60 overflow-y-auto overscroll-contain"
          >
            {t.frame === "none" ? (
              /* Editorial: split on desktop, stacked and scrollable on phones */
              <div
                className="grid min-h-svh grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]"
                style={{ background: t.bg }}
              >
                <motion.div
                  variants={{
                    hidden: { clipPath: "inset(0% 0% 100% 0%)" },
                    visible: {
                      clipPath: "inset(0% 0% 0% 0%)",
                      transition: { duration: 1.1, ease: EASE },
                    },
                    exit: {},
                  }}
                  className="relative h-[34svh] overflow-hidden lg:order-2 lg:h-auto"
                >
                  <motion.div
                    className="absolute inset-0"
                    animate={reduced ? undefined : { scale: [1.03, 1.12] }}
                    transition={{
                      duration: 24,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                    }}
                  >
                    <Image
                      src={unsplash(data.photos.cover, 1200)}
                      alt=""
                      fill
                      priority
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </motion.div>
                </motion.div>

                <div className="flex flex-col justify-between gap-8 px-[clamp(22px,6vw,64px)] pb-[max(2rem,env(safe-area-inset-bottom))] pt-8 lg:order-1 lg:min-h-svh lg:pt-[clamp(26px,5vw,64px)]">
                  <div
                    className="hidden justify-between gap-4 text-[0.62rem] uppercase tracking-[0.34em] lg:flex"
                    style={{ color: t.muted }}
                  >
                    <span>Aksara — {data.templateLabel}</span>
                    <span>{data.city}, ID</span>
                  </div>

                  <div>
                    <motion.p
                      variants={coverItem}
                      className="mb-3 text-[0.62rem] uppercase tracking-[0.34em]"
                      style={{ color: t.accent }}
                    >
                      {data.coverKind}
                    </motion.p>
                    <h1 className="text-[clamp(2.6rem,13vw,6.6rem)] font-light leading-[0.96] tracking-[-0.03em]">
                      <span className="block overflow-hidden pb-[0.04em]">
                        <motion.span className="block" variants={coverItem}>
                          {brideFirst}
                        </motion.span>
                      </span>
                      <motion.em
                        variants={coverItem}
                        className="block font-serif text-[0.46em] italic"
                        style={{ color: t.accent }}
                      >
                        {data.words.amp}
                      </motion.em>
                      <span className="block overflow-hidden pb-[0.04em]">
                        <motion.span className="block" variants={coverItem}>
                          {groomFirst}
                        </motion.span>
                      </span>
                    </h1>
                    <motion.p
                      variants={coverItem}
                      className="mt-4 text-[0.68rem] uppercase tracking-[0.28em]"
                      style={{ color: t.accentSoft }}
                    >
                      {data.dateLabel}
                    </motion.p>
                  </div>

                  <div
                    className="border-t pt-5"
                    style={{ borderColor: "color-mix(in srgb, currentColor 14%, transparent)" }}
                  >
                    {guestBlock}
                  </div>
                </div>
              </div>
            ) : (
              /* Column covers */
              <div
                className="relative flex min-h-svh w-full max-w-[500px] flex-col items-center justify-center overflow-hidden px-[clamp(24px,7vw,50px)] py-[max(2rem,env(safe-area-inset-top))] text-center sm:mx-auto"
              >
                {/* Ken Burns — the cover is never quite still. */}
                <motion.div
                  className="absolute inset-0"
                  animate={reduced ? undefined : { scale: [1.04, 1.16] }}
                  transition={{
                    duration: 22,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                  }}
                >
                  <Image
                    src={unsplash(data.photos.cover, 1000)}
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 520px) 100vw, 500px"
                    className="object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0" style={{ background: t.coverScrim }} />
                <Ambient kind={t.ambient} />

                {t.frame === "double" && (
                  <div
                    className="pointer-events-none absolute inset-[clamp(12px,4vw,24px)] border"
                    style={{ borderColor: "color-mix(in srgb, var(--i-accent) 40%, transparent)" }}
                  >
                    <div
                      className="absolute inset-[7px] border"
                      style={{
                        borderColor: "color-mix(in srgb, var(--i-accent) 16%, transparent)",
                      }}
                    />
                  </div>
                )}

                <div className="relative z-2 w-full py-6">
                  {shaped && (
                    <motion.div
                      variants={coverItem}
                      className={`mx-auto mb-5 aspect-3/4 w-[min(132px,34vw)] overflow-hidden border p-1.5 sm:mb-7 sm:w-[min(160px,40vw)] ${shapeClass}`}
                      style={{
                        borderColor: "color-mix(in srgb, var(--i-accent) 50%, transparent)",
                      }}
                    >
                      <div className={`relative h-full w-full overflow-hidden ${shapeClass}`}>
                        <Image
                          src={unsplash(data.photos.couple, 500)}
                          alt={`${brideFirst} & ${groomFirst}`}
                          fill
                          sizes="180px"
                          className="object-cover"
                        />
                      </div>
                    </motion.div>
                  )}

                  <motion.p
                    variants={coverItem}
                    className="mb-2 text-[0.56rem] uppercase tracking-[0.38em]"
                    style={{ color: t.accent }}
                  >
                    {data.coverKind}
                  </motion.p>

                  {/* Each name gets its own mask, so they arrive in sequence. */}
                  <h1
                    className={`${nameFont} text-[clamp(2.3rem,11vw,3.6rem)] font-light leading-[1.04]`}
                  >
                    <span className="block overflow-hidden pb-[0.06em]">
                      <motion.span className="block" variants={coverItem}>
                        {brideFirst}
                      </motion.span>
                    </span>
                    <motion.span
                      variants={coverItem}
                      className="block font-serif text-[0.4em] italic"
                      style={{ color: t.accent }}
                    >
                      {data.words.amp}
                    </motion.span>
                    <span className="block overflow-hidden pb-[0.06em]">
                      <motion.span className="block" variants={coverItem}>
                        {groomFirst}
                      </motion.span>
                    </span>
                  </h1>

                  <motion.p
                    variants={coverItem}
                    className="mt-3 text-[0.64rem] uppercase tracking-[0.28em]"
                    style={{ color: "color-mix(in srgb, var(--i-fg) 82%, transparent)" }}
                  >
                    {data.dateLabel}
                  </motion.p>

                  <div
                    className="mt-6 border-t pt-5"
                    style={{ borderColor: "color-mix(in srgb, var(--i-accent) 25%, transparent)" }}
                  >
                    {guestBlock}
                  </div>
                  <motion.p
                    variants={coverItem}
                    className="mt-4 text-[0.62rem]"
                    style={{ color: t.muted }}
                  >
                    Mohon maaf bila ada kesalahan penulisan nama &amp; gelar
                  </motion.p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- body ---------------- */}
      <main
        className={`inv-panel relative z-2 ${cardWidth} overflow-hidden ${
          isWide ? "" : "shadow-[0_0_90px_rgba(0,0,0,.5)]"
        }`}
      >
        {/* Quote */}
        <Section drift={false} className={`${sectionPad} relative overflow-hidden text-center`}>
          <Parallax speed={0.3} className="absolute inset-x-0 -inset-y-[16%] z-0 opacity-15">
            <Image
              src={unsplash(data.photos.quote, 800)}
              alt=""
              fill
              sizes="(max-width: 520px) 100vw, 500px"
              className="object-cover"
            />
          </Parallax>
          <div className="relative z-1">
            <Orn>{t.pattern ? "Atur Pambuka" : "Bismillah"}</Orn>
            <p className="mx-auto mb-4 max-w-[31ch] font-serif text-[1.22rem] italic leading-relaxed sm:text-[1.28rem]">
              “{data.quote.text}”
            </p>
            <cite
              className="text-[0.63rem] uppercase not-italic tracking-[0.26em]"
              style={{ color: "var(--i-accent)" }}
            >
              {data.quote.cite}
            </cite>
          </div>
        </Section>

        {/* Couple */}
        <Section className={sectionPad}>
          <Orn>Mempelai</Orn>
          <Title plain="Dengan memohon" accent="rahmat-Nya" />
          <Sub>Kami bermaksud menyelenggarakan syukuran pernikahan putra-putri kami</Sub>

          <MaskReveal
            className={`mx-auto mb-9 aspect-3/4 w-[min(300px,84%)] overflow-hidden ${
              shaped ? `${shapeClass} border p-2` : ""
            }`}
            style={
              shaped
                ? { borderColor: "color-mix(in srgb, var(--i-accent) 45%, transparent)" }
                : undefined
            }
          >
            <div className={`relative h-full w-full overflow-hidden ${shaped ? shapeClass : ""}`}>
              <Image
                src={unsplash(data.photos.couple, 800)}
                alt={`${brideFirst} dan ${groomFirst}`}
                fill
                sizes="(max-width: 520px) 84vw, 300px"
                className="object-cover"
              />
            </div>
          </MaskReveal>

          {[data.bride, data.groom].map((p, i) => (
            <div key={p.name}>
              {i === 1 && (
                <div
                  className={`${nameFont} py-1 text-center text-[2.3rem] italic leading-none`}
                  style={{ color: "var(--i-accent)" }}
                >
                  {data.words.amp}
                </div>
              )}
              <div className="py-6 text-center">
                <h3
                  className={`${nameFont} mb-1 text-[1.9rem] font-normal leading-tight sm:text-[2rem]`}
                  style={{ color: "var(--i-accent)" }}
                >
                  {p.name}
                </h3>
                <p
                  className="mb-3 text-[0.78rem] uppercase tracking-[0.12em]"
                  style={{ color: "var(--i-muted)" }}
                >
                  {p.honorific}
                </p>
                <p className="text-[0.88rem] leading-relaxed">{p.parents}</p>
                <a
                  href={`https://instagram.com/${p.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap mt-2 border-b pb-1 text-[0.63rem] uppercase tracking-[0.2em]"
                  style={{
                    color: "var(--i-accent)",
                    borderColor: "color-mix(in srgb, var(--i-accent) 35%, transparent)",
                  }}
                >
                  @{p.instagram}
                </a>
              </div>
            </div>
          ))}
        </Section>

        {/* Countdown */}
        <Section className={`${sectionPad} inv-seam ${t.pattern ? "inv-kawung" : "inv-panel-2"}`}>
          <Orn>Save The Date</Orn>
          <Title plain="Menuju hari" accent="bahagia" />
          <Sub>{data.dateLabel}</Sub>
          <Countdown startsAt={data.startsAt} />
          <div className="mt-7 flex justify-center">
            <motion.button whileTap={{ scale: 0.96 }} onClick={downloadIcs} className="inv-btn">
              Simpan ke Kalender
            </motion.button>
          </div>
        </Section>

        {/* Events */}
        <Section className={sectionPad}>
          <Orn>Waktu &amp; Tempat</Orn>
          <Title plain="Rangkaian" accent="Acara" />
          <Sub>Merupakan kehormatan bagi kami apabila Bapak/Ibu berkenan hadir</Sub>

          <div className={isWide ? "grid gap-4 md:grid-cols-2" : ""}>
            {data.events.map((ev) => (
              <div
                key={ev.title}
                className="brackets inv-panel-2 relative mb-4 border px-5 py-8 text-center sm:px-8"
                style={{ borderColor: "color-mix(in srgb, var(--i-accent) 25%, transparent)" }}
              >
                <h4
                  className="mb-4 font-serif text-[1.6rem] font-normal sm:text-[1.7rem]"
                  style={{ color: "var(--i-accent)" }}
                >
                  {ev.title}
                </h4>
                <p className="font-serif text-[1.1rem]">{ev.dateLabel}</p>
                <p
                  className="mb-4 text-[0.68rem] uppercase tracking-[0.2em]"
                  style={{ color: "var(--i-muted)" }}
                >
                  {ev.time}
                </p>
                <p className="mb-6 text-[0.88rem] leading-relaxed">
                  <b className="mb-1 block text-[1rem] font-normal">{ev.venue}</b>
                  {ev.address}
                </p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(ev.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inv-btn"
                >
                  Lihat Rute
                </a>
              </div>
            ))}
          </div>

          <iframe
            title="Peta lokasi"
            loading="lazy"
            className="mt-5 h-[220px] w-full border-0"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              data.events.at(-1)?.mapQuery ?? "",
            )}&output=embed`}
          />
        </Section>

        {/* Adat ceremonies */}
        {data.ceremonies && (
          <Section className={`${sectionPad} inv-seam inv-kawung`}>
            <Orn>Urut-urutan</Orn>
            <Title plain="Tata cara" accent="adat" />
            <Sub>Rangkaian upacara yang kami laksanakan menurut adat Jawa</Sub>
            <ol className="m-0 list-none p-0">
              {data.ceremonies.map((c, i) => (
                <li
                  key={c.title}
                  className="grid grid-cols-[auto_1fr_auto] items-baseline gap-3 border-b py-4 sm:gap-4"
                  style={{ borderColor: "color-mix(in srgb, var(--i-accent) 16%, transparent)" }}
                >
                  <span
                    className="text-[0.68rem] tracking-[0.1em]"
                    style={{ color: "var(--i-accent)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h5 className="m-0 font-serif text-[1.18rem] font-normal">{c.title}</h5>
                    <p className="mt-0.5 text-[0.82rem]" style={{ color: "var(--i-muted)" }}>
                      {c.note}
                    </p>
                  </div>
                  <time
                    className="whitespace-nowrap text-[0.66rem] uppercase tracking-[0.14em]"
                    style={{ color: "var(--i-accent)" }}
                  >
                    {c.when}
                  </time>
                </li>
              ))}
            </ol>
          </Section>
        )}

        {/* Story */}
        <Section className={`${sectionPad} inv-seam ${t.pattern ? "" : "inv-panel-2"}`}>
          <Orn>Our Story</Orn>
          <Title plain="Perjalanan" accent="kami" />
          <Sub>Bagian yang paling kami ingat dari jalan panjang ini</Sub>
          <StoryTimeline story={data.story} />
        </Section>

        {/* Gallery */}
        <Section className={sectionPad}>
          <Orn>Galeri</Orn>
          <Title plain="Momen" accent="terpilih" />
          <Sub>Sebagian kecil dari perjalanan yang panjang</Sub>
          <Gallery photos={data.gallery} variant={t.gallery} />
        </Section>

        {/* RSVP */}
        <Section className={`${sectionPad} inv-seam ${t.pattern ? "inv-kawung" : "inv-panel-2"}`}>
          <Orn>RSVP</Orn>
          <Title
            plain={data.words.attend.split(" ")[0]}
            accent={data.words.attend.split(" ").slice(1).join(" ")}
          />
          <Sub>
            Mohon konfirmasi sebelum {data.rsvpDeadline} agar kami dapat menyiapkan tempat
          </Sub>
          <div className={isWide ? "mx-auto max-w-xl" : ""}>
            <Rsvp slug={data.slug} words={data.words} guestName={guestName} />
          </div>
        </Section>

        {/* Gift */}
        <Section className={sectionPad}>
          <Orn>Amplop Digital</Orn>
          <Title plain="Tanda" accent="kasih" />
          <Sub>
            Doa restu Anda sudah lebih dari cukup. Bila ingin memberi tanda kasih, kami
            sediakan kanal berikut
          </Sub>
          <div className={isWide ? "grid gap-3 md:grid-cols-3" : ""}>
            {data.gifts.map((g) => (
              <CopyRow
                key={g.number}
                label={g.bank}
                value={g.number}
                holder={`a.n. ${g.holder}`}
              />
            ))}
            <CopyRow
              label="Kirim Hadiah"
              value={data.shipping.lines.join(", ")}
              display={
                <span className="text-[1rem] leading-normal">
                  {data.shipping.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </span>
              }
              holder={`Penerima: ${data.shipping.receiver} · ${data.shipping.phone}`}
              buttonLabel="Salin Alamat"
            />
          </div>
        </Section>

        {/* Closing */}
        <Section
          drift={false}
          className="relative overflow-hidden py-[clamp(72px,15vw,116px)] text-center"
        >
          <Parallax speed={0.26} className="absolute inset-x-0 -inset-y-[14%] z-0 opacity-30">
            <Image
              src={unsplash(data.photos.closing, 800)}
              alt=""
              fill
              sizes="(max-width: 520px) 100vw, 500px"
              className="object-cover"
            />
          </Parallax>
          {/* No Ambient here — the page-wide fixed layer already covers
              this section, and two overlapping sets doubled the count. */}
          <div
            className="absolute inset-0 z-0"
            style={{
              background:
                "linear-gradient(var(--i-panel), color-mix(in srgb, var(--i-panel) 50%, transparent) 45%, var(--i-panel))",
            }}
          />
          <div className="relative z-1 px-6">
            <Orn>{data.words.thanks}</Orn>
            <p className="mx-auto mb-6 max-w-[31ch] text-[0.92rem]">{data.words.closing}</p>
            <p
              className="mb-3 text-[0.7rem] uppercase tracking-[0.24em]"
              style={{ color: "var(--i-accent)" }}
            >
              Kami yang berbahagia
            </p>
            <h2 className={`${nameFont} text-[clamp(2rem,10vw,3rem)] font-light leading-tight`}>
              {brideFirst}
              <span className="font-serif italic" style={{ color: "var(--i-accent)" }}>
                {" "}
                {data.words.amp}{" "}
              </span>
              {groomFirst}
            </h2>
          </div>
        </Section>

        <div
          className="px-4 py-6 text-center text-[0.6rem] uppercase tracking-[0.24em] safe-b"
          style={{ background: "var(--i-bg)", color: "var(--i-muted)" }}
        >
          Dibuat dengan ♥ oleh{" "}
          <Link href="/" className="tap" style={{ color: "var(--i-accent)" }}>
            Aksara Undangan
          </Link>
        </div>
      </main>

      <AnimatePresence>
        {opened && (
          <>
            <FloatingButton key="music" onClick={toggleMusic} label="Musik latar" side="right">
              <motion.svg
                viewBox="0 0 24 24"
                className="h-[19px] w-[19px] fill-current"
                animate={musicOn && !reduced ? { rotate: 360 } : { rotate: 0 }}
                transition={
                  musicOn && !reduced
                    ? { duration: 4.5, ease: "linear", repeat: Infinity }
                    : { duration: 0.3 }
                }
              >
                <path d="M12 3v10.6A4 4 0 1014 17V7h4V3h-6z" />
              </motion.svg>
            </FloatingButton>

            <FloatingButton
              key="top"
              onClick={() => scrollTo(0)}
              label="Kembali ke atas"
              side="left"
            >
              ↑
            </FloatingButton>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
