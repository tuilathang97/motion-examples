"use client";

import { motion, useReducedMotion } from "framer-motion";

export function StaggerListDemo() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.12,
      },
    },
  } as const;

  const item = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0.01 : 0.45,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  } as const;

  return (
    <motion.ul
      className="grid h-48 w-full grid-rows-4 gap-3 rounded-2xl border border-border p-4"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      {["Alpha", "Beta", "Gamma", "Delta"].map((label) => (
        <motion.li
          key={label}
          className="rounded-xl border border-border/60 bg-card/70 p-3"
          variants={item}
        >
          {label}
        </motion.li>
      ))}
    </motion.ul>
  );
}
