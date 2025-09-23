"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  value: number;
  decimals?: number;
  duration?: number;
  delay?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function CountUp({
  value,
  decimals = 0,
  duration = 0.8,
  delay = 0,
  prefix = "",
  suffix = "",
  className,
}: CountUpProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.7 });
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState(() => `${prefix}0${suffix}`);

  useEffect(() => {
    if (!isInView) {
      return;
    }

    if (prefersReducedMotion) {
      motionValue.set(value);
      return;
    }

    const controls = animate(motionValue, value, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
    });

    return controls.stop;
  }, [delay, duration, isInView, motionValue, prefersReducedMotion, value]);

  useMotionValueEvent(motionValue, "change", (latest) => {
    const fixed = latest.toFixed(decimals);
    const formatted =
      decimals === 0
        ? parseInt(fixed, 10).toString()
        : Number(fixed).toFixed(decimals);
    setDisplay(`${prefix}${formatted}${suffix}`);
  });

  return (
    <motion.span ref={ref} className={className}>
      {display}
    </motion.span>
  );
}
