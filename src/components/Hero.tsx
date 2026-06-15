"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO } from "@/lib/content";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Timing for the typewriter loop (ms). */
const TYPE_SPEED = 75;
const DELETE_SPEED = 40;
const HOLD_AFTER_TYPE = 1400;
const HOLD_AFTER_DELETE = 350;

export default function Hero() {
  const reduced = useReducedMotion();
  const phrases = HERO.phrases;

  const [display, setDisplay] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);

  const heroRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  // ---- Typewriter loop ----
  useEffect(() => {
    if (reduced) {
      // Show the first phrase statically when motion is reduced.
      setDisplay(phrases[0]);
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;
    let current = phraseIndex;
    let chars = 0;
    let deleting = false;
    let active = true;

    const tick = () => {
      if (!active) return;
      const word = phrases[current];

      if (!deleting) {
        chars++;
        setDisplay(word.slice(0, chars));
        if (chars === word.length) {
          deleting = true;
          timeout = setTimeout(tick, HOLD_AFTER_TYPE);
          return;
        }
        timeout = setTimeout(tick, TYPE_SPEED);
      } else {
        chars--;
        setDisplay(word.slice(0, chars));
        if (chars === 0) {
          deleting = false;
          current = (current + 1) % phrases.length;
          setPhraseIndex(current);
          timeout = setTimeout(tick, HOLD_AFTER_DELETE);
          return;
        }
        timeout = setTimeout(tick, DELETE_SPEED);
      }
    };

    timeout = setTimeout(tick, TYPE_SPEED);
    return () => {
      active = false;
      clearTimeout(timeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  // ---- Parallax / fade on scroll (GSAP ScrollTrigger) ----
  useEffect(() => {
    if (reduced || !heroRef.current || !textRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(textRef.current, {
        yPercent: 30,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[100svh] items-center"
    >
      <div className="mx-auto w-full max-w-content px-6 md:px-10">
        <div ref={textRef} className="max-w-4xl">
          <h1 className="text-[clamp(1.93rem,6.3vw,4.9rem)] font-semibold leading-[0.95] tracking-tightest">
            <span aria-live="polite">{display}</span>
            <span
              className="ml-1 inline-block w-[0.06em] self-stretch bg-black align-baseline animate-blink"
              style={{ height: "0.9em", transform: "translateY(0.08em)" }}
              aria-hidden="true"
            />
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-black/50 md:text-xl">
            {HERO.subline}
          </p>
        </div>
      </div>

      {/* Quiet scroll hint */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2">
        <span className="block h-10 w-px bg-black/30" aria-hidden="true" />
      </div>
    </section>
  );
}
