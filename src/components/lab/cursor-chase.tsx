"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import { useCallback } from "react";

export function CursorChaseDemo() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const x = useSpring(0, { stiffness: 200, damping: 20 });
  const y = useSpring(0, { stiffness: 200, damping: 20 });

  const onMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
    },
    [prefersReducedMotion, x, y],
  );

  const onLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <div
      className="relative h-48 w-full overflow-hidden rounded-2xl border border-border bg-background"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="pointer-events-none absolute inset-0 grid place-items-center text-sm text-muted-foreground">
        Move your cursor
      </div>
      {!prefersReducedMotion ? (
        <motion.div
          className="pointer-events-none absolute size-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/70"
          style={{ x, y }}
        />
      ) : null}
    </div>
  );
}
