"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import { AnimatedText } from "./animated-text";
import { Container } from "./container";
import { createFadeIn, createStagger } from "./motion-presets";
import { Section } from "./section";
import { TypewriterText } from "./typewriter-text";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const groupVariants = useMemo(
    () =>
      createStagger({
        shouldReduceMotion: prefersReducedMotion,
        stagger: 0.12,
      }),
    [prefersReducedMotion],
  );
  const bodyVariants = useMemo(
    () =>
      createFadeIn({
        shouldReduceMotion: prefersReducedMotion,
        delay: prefersReducedMotion ? 0 : 0.08,
      }),
    [prefersReducedMotion],
  );
  const imageVariants = useMemo(
    () =>
      createFadeIn({
        shouldReduceMotion: prefersReducedMotion,
        delay: prefersReducedMotion ? 0 : 0.12,
      }),
    [prefersReducedMotion],
  );

  return (
    <Section id="hero" className="pb-12 pt-28" withStagger={false}>
      <Container className="grid items-center gap-12 rounded-[36px] bg-animated-gradient/40 p-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:p-16">
        <motion.div className="flex flex-col gap-6" variants={groupVariants}>
          <motion.span
            className="w-fit rounded-full border border-border bg-muted/40 px-4 py-1 text-xs font-semibold tracking-[0.32em] text-muted-foreground"
            variants={bodyVariants}
          >
            Introducing
          </motion.span>
          <AnimatedText
            as="h1"
            text="Motion-crafted experiences that feel alive"
            className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          />
          <motion.p
            className="max-w-xl text-base text-muted-foreground sm:text-lg"
            variants={bodyVariants}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua quis
            nostrud exercitation ullamco laboris.
          </motion.p>
          <TypewriterText
            text="Design. Animate. Deliver."
            className="text-sm font-semibold uppercase tracking-[0.4em] text-primary"
            delay={prefersReducedMotion ? 0 : 600}
          />
          <motion.div
            className="relative flex flex-col gap-4 sm:flex-row"
            variants={bodyVariants}
          >
            <motion.span
              aria-hidden
              className="pointer-events-none absolute inset-0 hidden rounded-full bg-primary/30 blur-3xl sm:block"
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{
                opacity: prefersReducedMotion ? 0 : 1,
                scale: prefersReducedMotion ? 1 : 1,
              }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
            <Button className="shadow-lg" size="lg">
              Start exploring
            </Button>
            <Button variant="outline" size="lg" className="gap-2">
              <span>Discover platform</span>
            </Button>
          </motion.div>
        </motion.div>
        <motion.div
          className="relative aspect-square overflow-hidden rounded-[32px] border border-border bg-gradient-to-br from-primary/10 via-primary/5 to-secondary/10"
          variants={imageVariants}
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          whileHover={{ scale: prefersReducedMotion ? 1 : 1.03 }}
        >
          {!prefersReducedMotion ? (
            <>
              <motion.div
                aria-hidden
                className="absolute -left-10 top-10 size-24 rounded-full bg-primary/15"
                animate={{ y: [-12, 12, -12] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                aria-hidden
                className="absolute -bottom-12 right-6 size-32 rounded-full bg-secondary/20"
                animate={{ y: [10, -10, 10] }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </>
          ) : null}
          <Image
            src="https://picsum.photos/960/960"
            alt="Abstract motion placeholder"
            fill
            sizes="(max-width: 1024px) 100vw, 480px"
            className="object-cover"
            priority
          />
        </motion.div>
      </Container>
    </Section>
  );
}
