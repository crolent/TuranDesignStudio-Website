"use client";

import { WHAT_WE_DO } from "@/lib/content";
import Reveal from "./Reveal";

/**
 * Services list — each row reveals on scroll with a staggered fade-up,
 * separated by thin black hairlines.
 */
export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="scroll-mt-24">
      <div className="mx-auto max-w-content px-6 py-28 md:px-10 md:py-40">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-black/40">
            {WHAT_WE_DO.eyebrow}
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-3xl text-[clamp(1.23rem,2.8vw,2.1rem)] font-semibold leading-tight tracking-tight">
            {WHAT_WE_DO.lead}
          </h2>
        </Reveal>

        <ul className="mt-16 md:mt-24">
          {WHAT_WE_DO.services.map((service, i) => (
            <Reveal as="li" key={service} delay={i * 0.06}>
              <div className="hairline" />
              <div className="flex items-baseline gap-6 py-7 md:py-9">
                <span className="w-10 shrink-0 text-sm tabular-nums text-black/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[clamp(1.05rem,2.8vw,1.93rem)] font-medium leading-none tracking-tight">
                  {service}
                </span>
              </div>
              {i === WHAT_WE_DO.services.length - 1 && (
                <div className="hairline" />
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
