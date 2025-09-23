"use client";

import {
  motion,
  useAnimation,
  useInView,
  useReducedMotion,
} from "framer-motion";
import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useRef } from "react";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: ReactNode[];
  className?: string;
  itemClassName?: string;
  speed?: number;
}

export function Marquee({
  items,
  className,
  itemClassName,
  speed = 20,
}: MarqueeProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { amount: 0.4, once: false });
  const controls = useAnimation();

  const start = useCallback(() => {
    void controls.start({
      x: ["0%", "-50%"],
      transition: {
        repeat: Infinity,
        repeatType: "loop",
        duration: speed,
        ease: "linear",
      },
    });
  }, [controls, speed]);

  const stop = useCallback(() => {
    controls.stop();
    controls.set({ x: "0%" });
  }, [controls]);

  useEffect(() => {
    if (prefersReducedMotion) {
      void stop();
      return;
    }

    if (isInView) {
      void start();
    } else {
      void stop();
    }
  }, [isInView, prefersReducedMotion, start, stop]);

  const itemsWithIds = useMemo(
    () =>
      items.map((node, index) => ({
        node,
        id:
          (node as { key?: string } | null)?.key !== null &&
          (node as { key?: string } | null)?.key !== undefined
            ? String((node as { key?: string }).key)
            : `marquee-${index}`,
      })),
    [items],
  );

  const duplicatedItems = useMemo(
    () => [
      ...itemsWithIds,
      ...itemsWithIds.map((item, index) => ({
        node: item.node,
        id: `${item.id}-clone-${index}`,
      })),
    ],
    [itemsWithIds],
  );

  const content = (
    <div className="flex min-w-[200%] flex-none gap-3">
      {duplicatedItems.map(({ node, id }) => (
        <div key={id} className={cn("flex-1", itemClassName)}>
          {node}
        </div>
      ))}
    </div>
  );

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden", className)}
    >
      {prefersReducedMotion ? (
        <div className="flex gap-3">
          {itemsWithIds.map(({ node, id }) => (
            <div key={`static-${id}`} className={cn("flex-1", itemClassName)}>
              {node}
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          className="flex"
          animate={controls}
          onHoverStart={() => void controls.stop()}
          onHoverEnd={() => void start()}
        >
          {content}
        </motion.div>
      )}
    </div>
  );
}
