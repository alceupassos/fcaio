"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** stagger index: 0,1,2,3 → delay 0/.08/.16/.24s (matches original .d1/.d2/.d3) */
  delay?: 0 | 1 | 2 | 3 | 4;
  className?: string;
  as?: "div" | "section";
};

/**
 * Reproduz o comportamento .rv → .in do HTML original usando framer-motion:
 * fade + translateY(28px), disparado uma vez ao entrar na viewport.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = as === "section" ? motion.section : motion.div;

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
        delay: delay * 0.08,
      }}
    >
      {children}
    </MotionTag>
  );
}
