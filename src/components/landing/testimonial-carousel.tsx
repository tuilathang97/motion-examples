"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

import { Container } from "./container";
import { createFadeIn, createStagger } from "./motion-presets";
import { Section, SectionHeader } from "./section";

const TESTIMONIALS = [
  {
    quote:
      "This workflow lets us prototype and ship immersive experiences in half the time.",
    author: "Amelia Gomez",
    role: "Head of Product, Pulse",
  },
  {
    quote:
      "Animating complex handoffs has never felt this straightforward or collaborative.",
    author: "Rohan Patel",
    role: "Design Lead, OrbitFive",
  },
  {
    quote:
      "Our clients notice the polish immediately—motion has become our superpower.",
    author: "Jia Chen",
    role: "Creative Director, LayerLab",
  },
];

export function TestimonialCarouselSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const sectionVariants = createStagger({
    shouldReduceMotion: prefersReducedMotion,
    stagger: 0.1,
  });
  const contentVariants = createFadeIn({
    shouldReduceMotion: prefersReducedMotion,
    duration: 0.5,
  });

  const testimonial = TESTIMONIALS[index];

  return (
    <Section
      id="testimonials"
      className="bg-background"
      variants={sectionVariants}
    >
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-center">
        <SectionHeader
          eyebrow="Testimonials"
          title="Feedback from teams in motion"
          description="A rotating set of quotes highlights how teams are using the platform."
        />
        <div className="flex flex-col gap-6">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={testimonial.quote}
              className="rounded-3xl border border-border bg-card/70 p-8 text-lg text-foreground shadow-sm"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -20 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              “{testimonial.quote}”
            </motion.blockquote>
          </AnimatePresence>
          <motion.div
            className="flex items-center justify-between"
            variants={contentVariants}
          >
            <div className="text-sm text-muted-foreground">
              <div className="font-medium text-foreground">
                {testimonial.author}
              </div>
              <div>{testimonial.role}</div>
            </div>
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.author}
                  type="button"
                  onClick={() => setIndex(idx)}
                  className={`h-2.5 w-6 rounded-full transition-colors ${
                    idx === index ? "bg-primary" : "bg-muted"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
