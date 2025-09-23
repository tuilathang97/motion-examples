"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

import { Container } from "./container";
import { Marquee } from "./marquee";
import { createFadeIn, createStagger } from "./motion-presets";
import { Section, SectionHeader } from "./section";

const PARTNERS = [
  "LayerLab",
  "Nimbus",
  "Quartz",
  "OrbitFive",
  "Polar",
  "Pulse",
];

export function TrustedPartnersSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const staggerVariants = useMemo(
    () =>
      createStagger({ shouldReduceMotion: prefersReducedMotion, stagger: 0.1 }),
    [prefersReducedMotion],
  );
  const blurbVariants = useMemo(
    () =>
      createFadeIn({
        shouldReduceMotion: prefersReducedMotion,
        delay: prefersReducedMotion ? 0 : 0.05,
      }),
    [prefersReducedMotion],
  );

  return (
    <Section id="partners" className="bg-muted/40" variants={staggerVariants}>
      <Container className="flex flex-col items-center gap-10 text-center">
        <SectionHeader
          align="center"
          eyebrow="Trusted partners"
          title="Built for teams that care about polish"
          description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        />
        <motion.p
          className="max-w-3xl text-base text-muted-foreground"
          variants={blurbVariants}
        >
          From lean startups to enterprise innovators, teams choose Motion
          Landing to prototype, animate, and deliver immersive experiences in
          record time.
        </motion.p>
        <Marquee
          className="w-full"
          itemClassName="flex min-w-[180px] items-center justify-center"
          speed={18}
          items={PARTNERS.map((name) => (
            <motion.div
              key={name}
              className="flex items-center justify-center rounded-2xl border border-border/60 bg-background/60 px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ scale: prefersReducedMotion ? 1 : 1.04 }}
            >
              {name}
            </motion.div>
          ))}
        />
      </Container>
    </Section>
  );
}
