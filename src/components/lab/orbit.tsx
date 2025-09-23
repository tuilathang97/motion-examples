"use client";

import { motion, useReducedMotion } from "framer-motion";

export function OrbitDemo() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-border">
      <motion.div
        className="absolute inset-0"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
        <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/60" />
        <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/60" />
        <div className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-[calc(50%-5rem)] rounded-full bg-secondary" />
        <div className="absolute left-[calc(50%+5rem)] top-1/2 size-2 -translate-y-1/2 rounded-full bg-primary/80" />
        <div className="absolute left-[calc(50%-6.5rem)] top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-primary/60" />
      </motion.div>
    </div>
  );
}
