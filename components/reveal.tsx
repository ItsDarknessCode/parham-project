"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";

/**
 * Scroll-reveal wrapper.
 *
 * The old code passed `variants` AND a literal `whileInView` object to the
 * same element while a parent was already driving `animate="visible"`. Those
 * three fight each other and items could settle at opacity 0. Here there is
 * exactly one source of truth: a variant pair, triggered by viewport entry.
 */

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 190, damping: 24, mass: 0.7 },
  },
};

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "header" | "footer";
};

export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: RevealProps) {
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      /*
        No negative bottom margin. Shrinking the observation box from the
        bottom means an element pinned to the very end of the page can never
        reach it — the page runs out of scroll first — and it stays stuck at
        opacity 0 forever. `amount` alone is safe for content at any depth.
      */
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Staggered container. Children inheriting `revealVariants` (or `Stagger.Item`)
 * animate in sequence — 45ms apart, inside the 30–50ms guidance so a list
 * reads as one motion rather than as separate pops.
 */
const staggerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.045, delayChildren: 0.05 },
  },
};

export function Stagger({
  children,
  className,
  amount = 0.12,
}: {
  children: React.ReactNode;
  className?: string;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={staggerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={revealVariants}>
      {children}
    </motion.div>
  );
}

export { revealVariants };
