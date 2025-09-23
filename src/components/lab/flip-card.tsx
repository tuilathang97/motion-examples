"use client";

import { motion, useReducedMotion } from "framer-motion";

export function FlipCard3D() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <div className="[perspective:1000px]">
      <motion.div
        className="relative h-48 w-full rounded-2xl border border-border [transform-style:preserve-3d]"
        whileHover={{ rotateY: prefersReducedMotion ? 0 : 180 }}
        transition={{
          duration: prefersReducedMotion ? 0.01 : 0.7,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <div className="absolute inset-0 grid place-items-center rounded-2xl bg-card/80 [backface-visibility:hidden]">
          Front
        </div>
        <div className="absolute inset-0 grid place-items-center rounded-2xl bg-primary/30 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          Back
        </div>
      </motion.div>
    </div>
  );
}
