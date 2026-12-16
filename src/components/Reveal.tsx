"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * WOW.js-style scroll reveal (itsolutionindia.org / animate.css pattern).
 * Directional variants mirror animate.css classes:
 *   up    → fadeInUp     (default — content rises in)
 *   down  → fadeInDown   (cards cascade from above)
 *   left  → fadeInLeft   (headings slide in from the left)
 *   right → fadeInRight  (side content slides in from the right)
 *   zoom  → zoomIn       (visual elements pop in)
 * Plays once per page load. Respects prefers-reduced-motion.
 */
export type RevealVariant = "up" | "down" | "left" | "right" | "zoom";

const HIDDEN: Record<
  RevealVariant,
  { opacity: number; x?: number; y?: number; scale?: number; filter?: string }
> = {
  up: { opacity: 0, y: 56, filter: "blur(8px)" },
  down: { opacity: 0, y: -52, filter: "blur(6px)" },
  left: { opacity: 0, x: -72, filter: "blur(6px)" },
  right: { opacity: 0, x: 72, filter: "blur(6px)" },
  zoom: { opacity: 0, scale: 0.84, filter: "blur(4px)" },
};

export function Reveal({
  children,
  variant = "up",
  delay = 0,
  y,
  once = true,
  className,
}: {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  /** Optional custom vertical distance (only used by up/down variants). */
  y?: number;
  once?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const base = HIDDEN[variant];
  const hidden = reduce
    ? false
    : variant === "up" && y !== undefined
      ? { ...base, y }
      : base;

  return (
    <motion.div
      className={className}
      initial={hidden}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * itsolutionindia.org-style "line-dec" accent bar under section headings.
 * Draws itself (scaleX 0→1) when scrolled into view.
 */
export function AccentLine({ className = "" }: { className?: string }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`block w-16 h-[3px] rounded-full bg-gradient-to-r from-cyan-500 to-teal-400 ${className}`}
    />
  );
}
