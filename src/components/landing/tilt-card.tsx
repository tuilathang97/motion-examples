"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import type { ReactNode } from "react";
import { useCallback } from "react";

import { cn } from "@/lib/utils";

interface TiltCardProps {
  className?: string;
  children: ReactNode;
  hoverGlow?: boolean;
}

const MAX_TILT = 10;

export function TiltCard({
  className,
  children,
  hoverGlow = false,
}: TiltCardProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const rotateX = useSpring(0, { stiffness: 120, damping: 12 });
  const rotateY = useSpring(0, { stiffness: 120, damping: 12 });

  const resetTilt = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || event.pointerType !== "mouse") {
        return;
      }

      const bounds = event.currentTarget.getBoundingClientRect();
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      const percentX = (event.clientX - centerX) / (bounds.width / 2);
      const percentY = (event.clientY - centerY) / (bounds.height / 2);

      rotateX.set(percentY * -MAX_TILT);
      rotateY.set(percentX * MAX_TILT);
    },
    [prefersReducedMotion, rotateX, rotateY],
  );

  const handlePointerLeave = useCallback(() => {
    resetTilt();
  }, [resetTilt]);

  return (
    <motion.div
      className={cn("relative", className)}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerLeave}
      whileHover={{ scale: prefersReducedMotion ? 1 : 1.01 }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
    >
      {hoverGlow ? (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-primary/15 via-primary/8 to-secondary/15 opacity-0"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: prefersReducedMotion ? 0 : 1 }}
          transition={{ type: "tween", duration: 0.3 }}
        />
      ) : null}
      <div className="relative h-full w-full">{children}</div>
    </motion.div>
  );
}
