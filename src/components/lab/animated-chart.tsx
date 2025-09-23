"use client";

import { motion, useReducedMotion } from "framer-motion";

const DATA = [60, 80, 45, 90];

export function AnimatedChartDemo() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <div className="flex h-48 w-full items-end justify-between gap-4 rounded-2xl border border-border p-6">
      {DATA.map((value, index) => (
        <motion.div
          key={`bar-${index}-${value}`}
          className="flex-1 rounded-full bg-primary/70"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.6,
            delay: prefersReducedMotion ? 0 : index * 0.12,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ transformOrigin: "bottom", height: `${value}%` }}
        />
      ))}
    </div>
  );
}
