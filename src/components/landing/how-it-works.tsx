"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

import { Container } from "./container";
import {
  createFadeInUp,
  createGrowY,
  createScaleIn,
  createStagger,
} from "./motion-presets";
import { Section, SectionHeader } from "./section";

const STEPS = [
  {
    title: "Draft the flow",
    description:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit. Consequat nisl vel pretium lectus quam id leo in vitae turpis massa.",
  },
  {
    title: "Animate with intent",
    description:
      "Sed sed risus pretium quam vulputate dignissim suspendisse in est ante in nibh mauris cursus mattis.",
  },
  {
    title: "Deliver and iterate",
    description:
      "In nibh mauris cursus mattis molestie a iaculis at erat pellentesque adipiscing commodo elit.",
  },
];

export function HowItWorksSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const staggerVariants = useMemo(
    () =>
      createStagger({
        shouldReduceMotion: prefersReducedMotion,
        stagger: 0.12,
      }),
    [prefersReducedMotion],
  );
  const stepVariants = useMemo(
    () =>
      createFadeInUp({
        shouldReduceMotion: prefersReducedMotion,
        offset: 18,
        duration: 0.5,
      }),
    [prefersReducedMotion],
  );
  const lineVariants = useMemo(
    () =>
      createGrowY({
        shouldReduceMotion: prefersReducedMotion,
        duration: 0.6,
      }),
    [prefersReducedMotion],
  );
  const markerVariants = useMemo(
    () =>
      createScaleIn({
        shouldReduceMotion: prefersReducedMotion,
        duration: 0.4,
      }),
    [prefersReducedMotion],
  );

  return (
    <Section id="timeline" className="bg-muted/30" variants={staggerVariants}>
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:items-start">
        <SectionHeader
          eyebrow="How it works"
          title="Ship delightful experiences in three beats"
          description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          className="lg:sticky lg:top-24"
        />
        <motion.ol
          className="relative flex flex-col gap-10"
          variants={staggerVariants}
        >
          <motion.span
            aria-hidden
            className="absolute left-6 top-10 hidden h-[calc(100%-2.5rem)] w-px -translate-x-1/2 bg-gradient-to-b from-primary/20 via-primary/40 to-transparent lg:block"
            variants={lineVariants}
          />
          {STEPS.map((step, index) => (
            <motion.li
              key={step.title}
              className="flex gap-6"
              variants={stepVariants}
              whileHover={{ x: prefersReducedMotion ? 0 : 6 }}
            >
              <motion.div
                className="relative flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-background text-base font-semibold text-primary"
                variants={markerVariants}
                whileHover={{ scale: prefersReducedMotion ? 1 : 1.05 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
              >
                <span>{index + 1}</span>
              </motion.div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground sm:text-base">
                  {step.description}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </Container>
    </Section>
  );
}
