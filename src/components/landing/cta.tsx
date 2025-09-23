"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { ComponentProps } from "react";
import { useCallback, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "./container";
import { createFadeIn, createFadeInUp, createStagger } from "./motion-presets";
import { Section } from "./section";

export function CallToActionSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const sectionVariants = useMemo(
    () =>
      createStagger({ shouldReduceMotion: prefersReducedMotion, stagger: 0.1 }),
    [prefersReducedMotion],
  );
  const headingVariants = useMemo(
    () =>
      createFadeInUp({
        shouldReduceMotion: prefersReducedMotion,
        offset: 22,
        duration: 0.5,
      }),
    [prefersReducedMotion],
  );
  const buttonsVariants = useMemo(
    () =>
      createFadeIn({
        shouldReduceMotion: prefersReducedMotion,
        duration: 0.4,
      }),
    [prefersReducedMotion],
  );

  return (
    <Section
      id="cta"
      className="relative overflow-hidden pb-24 pt-20"
      variants={sectionVariants}
    >
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -left-24 top-12 size-[320px] rounded-full bg-primary/10"
        animate={{ y: prefersReducedMotion ? 0 : [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden
        className="pointer-events-none absolute right-[-120px] top-1/2 size-[360px] -translate-y-1/2 rounded-full bg-secondary/10"
        animate={{ y: prefersReducedMotion ? 0 : [0, -40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <Container className="relative overflow-hidden rounded-[32px] border border-border bg-gradient-to-br from-primary/15 via-primary/10 to-secondary/20 p-10 sm:p-16">
        <motion.div
          className="flex flex-col gap-8 text-center"
          variants={sectionVariants}
        >
          <motion.h3
            className="text-balance text-3xl font-semibold text-foreground sm:text-4xl"
            variants={headingVariants}
          >
            Ready to bring motion to your next launch?
          </motion.h3>
          <motion.p
            className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg"
            variants={buttonsVariants}
          >
            Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad
            minim veniam.
          </motion.p>
          <motion.div
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            variants={buttonsVariants}
          >
            <MagneticButton size="lg" className="shadow-lg">
              Create a project
            </MagneticButton>
            <MagneticButton variant="outline" size="lg">
              Talk to sales
            </MagneticButton>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
}

interface MagneticButtonProps extends ComponentProps<typeof Button> {}

function MagneticButton({
  children,
  className,
  ...props
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [rippleKey, setRippleKey] = useState(0);
  const x = useSpring(0, { stiffness: 200, damping: 20 });
  const y = useSpring(0, { stiffness: 200, damping: 20 });

  const updateOffset = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || event.pointerType !== "mouse") {
        return;
      }

      const bounds = event.currentTarget.getBoundingClientRect();
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      const deltaX = event.clientX - centerX;
      const deltaY = event.clientY - centerY;

      x.set(deltaX * 0.12);
      y.set(deltaY * 0.12);
    },
    [prefersReducedMotion, x, y],
  );

  const resetOffset = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  const triggerRipple = useCallback(() => {
    if (prefersReducedMotion) {
      return;
    }
    setRippleKey((key) => key + 1);
  }, [prefersReducedMotion]);

  return (
    <div
      className="relative"
      onPointerMove={updateOffset}
      onPointerLeave={resetOffset}
      onPointerDown={triggerRipple}
    >
      <motion.div style={{ x, y }} className="relative">
        <Button className={className} {...props}>
          {children}
        </Button>
        <AnimatePresence mode="wait">
          {!prefersReducedMotion && rippleKey > 0 ? (
            <motion.span
              key={rippleKey}
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full bg-primary/30"
              initial={{ opacity: 0.35, scale: 0.6 }}
              animate={{ opacity: 0, scale: 1.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          ) : null}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
