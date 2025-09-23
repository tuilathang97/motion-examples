"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ElementType } from "react";
import { useMemo } from "react";

import { createFadeSequence } from "./motion-presets";

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: ElementType;
  splitBy?: "word" | "char";
  delay?: number;
}

export function AnimatedText({
  text,
  className,
  as: Component = "span",
  splitBy = "word",
  delay = 0,
}: AnimatedTextProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const ComponentTag = Component ?? "span";
  const segments = useMemo(() => {
    const raw =
      splitBy === "char" ? text.split("") : text.split(/(\s+)/).filter(Boolean);

    return raw.map((value, index) => ({
      value,
      id: `${value}-${index}-${text.length}`,
    }));
  }, [splitBy, text]);

  const sequenceVariants = useMemo(
    () =>
      createFadeSequence({
        shouldReduceMotion: prefersReducedMotion,
        delay,
        stagger: splitBy === "char" ? 0.03 : 0.06,
        distance: splitBy === "char" ? 12 : 18,
      }),
    [delay, prefersReducedMotion, splitBy],
  );

  return (
    <ComponentTag className={className}>
      <motion.span
        className="inline-flex flex-wrap"
        variants={sequenceVariants.container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        {segments.map(({ value, id }) => (
          <motion.span
            key={id}
            className={value.trim() ? "inline-block" : "inline-block w-2"}
            variants={sequenceVariants.item}
          >
            {value === " " ? "\u00A0" : value}
          </motion.span>
        ))}
      </motion.span>
    </ComponentTag>
  );
}
