"use client";

import type { Variants } from "framer-motion";
import { motion, useReducedMotion } from "framer-motion";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { createStagger } from "./motion-presets";

interface SectionProps
  extends Omit<ComponentPropsWithoutRef<typeof motion.section>, "ref"> {
  withStagger?: boolean;
  viewportAmount?: number;
}

export function Section({
  className,
  children,
  withStagger = true,
  viewportAmount = 0.25,
  variants: variantsProp,
  ...rest
}: SectionProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const variants =
    variantsProp ??
    (withStagger
      ? createStagger({ shouldReduceMotion: prefersReducedMotion })
      : undefined);

  return (
    <motion.section
      className={cn("w-full py-16 sm:py-20 lg:py-24", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: viewportAmount }}
      variants={variants}
      {...rest}
    >
      {children}
    </motion.section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const baseVariants = createStagger({
    shouldReduceMotion: prefersReducedMotion,
    stagger: 0.08,
  });

  return (
    <motion.div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "text-center items-center",
        className,
      )}
      variants={baseVariants}
    >
      {eyebrow ? (
        <motion.span
          className="text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground"
          variants={createFadeChild(prefersReducedMotion)}
        >
          {eyebrow}
        </motion.span>
      ) : null}
      <motion.h2
        className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        variants={createFadeChild(prefersReducedMotion)}
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.p
          className="max-w-2xl text-base text-muted-foreground sm:text-lg"
          variants={createFadeChild(prefersReducedMotion)}
        >
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}

const HEADER_EASE = [0.16, 1, 0.3, 1] as const;

function createFadeChild(shouldReduceMotion: boolean): Variants {
  return {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.5,
        ease: HEADER_EASE,
      },
    },
  };
}
