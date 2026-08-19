"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { TEMPLATES } from "@/lib/templates";
import { unsplash } from "@/lib/invitations";
import { useIsMobile } from "@/lib/useIsMobile";
import Reveal from "@/components/motion/Reveal";

/**
 * Desktop: the section is taller than the viewport, an inner sticky layer
 * holds still, and vertical scroll progress drives the track sideways.
 *
 * Mobile: no hijacking. A native scroll-snap carousel — that is what a
 * thumb expects, it keeps OS momentum, and it costs nothing in JS.
 */
export default function HorizontalShowcase() {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);

  const pinned = !isMobile && !reduced;

  useEffect(() => {
    if (!pinned) {
      setTravel(0);
      return;
    }
    const measure = () => {
      const t = trackRef.current;
      if (!t) return;
      setTravel(Math.max(0, t.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);

  const intro = (
    <>
      <p className="eyebrow">Koleksi Template</p>
      <h2 className="display-2">
        Empat karakter.
        <br />
        Satu standar <em className="italic text-gold">rasa</em>.
      </h2>
      <p className="lead mt-5 max-w-[40ch]">
        Setiap tema adalah titik awal — foto, warna, dan susunannya tetap kami
        sesuaikan dengan kalian. Buka demo untuk melihat undangan utuh.
      </p>
      <p className="mt-6 flex items-center gap-3 text-[0.66rem] uppercase tracking-[0.24em] text-ink-3">
        {pinned ? "Gulir untuk menggeser" : "Geser kartu ke samping"}
        <span className="h-px w-10 bg-gold" />
      </p>
    </>
  );

  return (
    <section
      ref={sectionRef}
      id="template"
      className="relative"
      style={pinned && travel ? { height: `calc(100svh + ${travel}px)` } : undefined}
    >
      {/*
       * On phones the heading is an ordinary block ABOVE the carousel.
       * Putting it inside the track (as the first slide) meant a guest had
       * to swipe once before seeing a single template, and left a screen of
       * dead space beside it.
       */}
      {!pinned && (
        <Reveal className="wrap pb-8 pt-[clamp(64px,12vw,110px)]">{intro}</Reveal>
      )}

      <div className={pinned ? "sticky top-0 h-svh overflow-hidden" : ""}>
        <motion.div
          ref={trackRef}
          style={pinned ? { x } : undefined}
          className={
            pinned
              ? "flex h-full w-max items-center"
              : "flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(16px,5vw,72px)] pb-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          }
        >
          {pinned && (
            <div className="flex h-svh w-[min(46vw,620px)] flex-none flex-col justify-center px-[clamp(20px,5vw,72px)]">
              {intro}
            </div>
          )}

          {TEMPLATES.map((t, i) => (
            <article
              key={t.name}
              className={
                pinned
                  ? "flex h-svh w-[min(74vw,940px)] flex-none items-center px-[clamp(20px,4vw,56px)]"
                  : "w-[min(84vw,420px)] flex-none snap-start"
              }
            >
              <div
                className={
                  pinned
                    ? "grid w-full grid-cols-2 items-center gap-12"
                    : "flex w-full flex-col gap-5"
                }
              >
                <div
                  className={`relative overflow-hidden bg-sand ${
                    pinned ? "aspect-4/5 max-h-[66svh]" : "aspect-4/5"
                  }`}
                >
                  {t.tag && (
                    <span className="absolute left-3 top-3 z-2 bg-cream/95 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.2em] backdrop-blur-sm">
                      {t.tag}
                    </span>
                  )}
                  <Image
                    src={unsplash(t.image, 1000)}
                    alt={`Template ${t.name}`}
                    fill
                    sizes="(max-width: 1023px) 84vw, 40vw"
                    loading={i === 0 ? "eager" : "lazy"}
                    className="object-cover"
                  />
                </div>

                <div>
                  <span className="mb-3 block font-serif text-[0.9rem] tracking-[0.26em] text-gold">
                    {t.index} — {t.kind}
                  </span>
                  <h3 className="display-2 mb-3 text-[clamp(1.9rem,3.6vw,3.1rem)]">{t.name}</h3>
                  <p className="max-w-[44ch] text-[0.95rem] text-ink-3">{t.blurb}</p>

                  <div className="my-5 flex gap-2">
                    {t.swatches.map((c) => (
                      <i
                        key={c}
                        style={{ background: c }}
                        className="h-6 w-6 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,.09)]"
                      />
                    ))}
                  </div>

                  <ul className="mb-6 flex flex-wrap gap-2">
                    {t.features.map((f) => (
                      <li
                        key={f}
                        className="rounded-full border border-line px-3 py-1.5 text-[0.66rem] uppercase tracking-[0.12em] text-ink-3"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link href={`/undangan/${t.demoSlug}`} className="btn w-full sm:w-auto">
                    Buka Demo <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
