"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

import { Container } from "./container";
import { CountUp } from "./count-up";
import { createFadeIn, createFadeInUp, createStagger } from "./motion-presets";
import { Section } from "./section";

const STATS = [
  { label: "Teams shipped", value: 24, suffix: "k+" },
  { label: "Avg. time saved", value: 38, suffix: "%" },
  { label: "Iterations ran", value: 180 },
  { label: "Customer love", value: 4.9, decimals: 1, suffix: "/5" },
];

export function StatsSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const staggerVariants = useMemo(
    () =>
      createStagger({ shouldReduceMotion: prefersReducedMotion, stagger: 0.1 }),
    [prefersReducedMotion],
  );
  const statVariants = useMemo(
    () =>
      createFadeInUp({
        shouldReduceMotion: prefersReducedMotion,
        offset: 14,
        duration: 0.45,
      }),
    [prefersReducedMotion],
  );
  const introVariants = useMemo(
    () =>
      createFadeIn({
        shouldReduceMotion: prefersReducedMotion,
        duration: 0.4,
      }),
    [prefersReducedMotion],
  );

  return (
    <Section id="stats" className="bg-muted/20" variants={staggerVariants}>
      <Container className="flex flex-col gap-8">
        <motion.div className="max-w-2xl" variants={introVariants}>
          <h3 className="text-2xl font-semibold text-foreground sm:text-3xl">
            Progress that teams can measure
          </h3>
          <p className="mt-3 text-base text-muted-foreground">
            Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </motion.div>
        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerVariants}
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="rounded-2xl border border-border bg-background/80 p-6"
              variants={statVariants}
            >
              <CountUp
                value={stat.value}
                decimals={stat.decimals ?? 0}
                suffix={stat.suffix ?? ""}
                className="text-3xl font-semibold text-primary sm:text-4xl"
                delay={prefersReducedMotion ? 0 : i * 0.15}
              />
              <div className="mt-2 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
