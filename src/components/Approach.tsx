"use client";

import { motion } from "framer-motion";
import { APPROACH } from "@/lib/content";
import Reveal from "./Reveal";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Philosophy section: large spaced statements + an animated
 * left-to-right funnel (Visibility -> Leads -> Calls & Bookings -> Sales).
 */
export default function Approach() {
  const reduced = useReducedMotion();
  const steps = APPROACH.funnel;

  return (
    <section id="approach" className="scroll-mt-24">
      <div className="hairline" />
      <div className="mx-auto max-w-content px-6 py-28 md:px-10 md:py-40">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-black/40">
            {APPROACH.eyebrow}
          </p>
        </Reveal>

        <div className="mt-16 space-y-12 md:mt-24 md:space-y-20">
          {APPROACH.statements.map((line, i) => (
            <Reveal as="p" key={i} delay={i * 0.04}>
              <span className="block max-w-4xl text-[clamp(1.05rem,3.15vw,2.28rem)] font-medium leading-[1.1] tracking-tight">
                {line}
              </span>
            </Reveal>
          ))}
        </div>

        {/* Animated funnel */}
        <div className="mt-24 md:mt-36">
          <motion.div
            className="relative flex flex-col gap-8 md:flex-row md:items-center md:gap-0"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ staggerChildren: reduced ? 0 : 0.18 }}
          >
            {steps.map((step, i) => (
              <div
                key={step}
                className="flex items-center gap-4 md:flex-1"
              >
                <motion.div
                  className="flex items-center gap-4 md:flex-col md:items-start"
                  variants={{
                    hidden: { opacity: 0, y: reduced ? 0 : 16 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="text-xs tabular-nums text-black/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="whitespace-nowrap text-lg font-medium tracking-tight md:text-xl">
                    {step}
                  </span>
                </motion.div>

                {/* Connector (skip after last step) */}
                {i < steps.length - 1 && (
                  <div className="hidden flex-1 items-center md:flex">
                    <motion.span
                      className="block h-px origin-left bg-black"
                      style={{ width: "100%" }}
                      variants={{
                        hidden: { scaleX: 0 },
                        visible: { scaleX: 1 },
                      }}
                      transition={{
                        duration: reduced ? 0 : 0.5,
                        ease: "easeInOut",
                      }}
                    />
                    <span
                      className="ml-[-1px] h-2 w-2 rotate-45 border-r border-t border-black"
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-20 text-[clamp(0.88rem,2.1vw,1.4rem)] font-medium tracking-tight text-black/50">
            {APPROACH.closing}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
