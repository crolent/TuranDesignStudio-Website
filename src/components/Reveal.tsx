"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

type RevealProps = {
  children: React.ReactNode;
  /** Delay in seconds, useful for staggering siblings. */
  delay?: number;
  /** Optional className passthrough. */
  className?: string;
  /** Render as a different element via motion factory. Defaults to div. */
  as?: "div" | "li" | "section" | "span" | "p" | "h2" | "h3";
};

/**
 * Scroll-reveal wrapper: fade + slight upward translate when entering view.
 * When prefers-reduced-motion is set, it fades only (no translate).
 */
export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: RevealProps) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{
        duration: reduced ? 0.3 : 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}
