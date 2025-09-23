"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Layers3, PanelsTopLeft, Sparkles, Zap } from "lucide-react";
import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Container } from "./container";
import { createSlideInX, createStagger } from "./motion-presets";
import { Section, SectionHeader } from "./section";

const FEATURES = [
  {
    title: "Micro-interactions",
    description:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit ut elit tellus luctus nec ullamcorper mattis.",
    icon: Sparkles,
  },
  {
    title: "Layout choreography",
    description:
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud.",
    icon: Layers3,
  },
  {
    title: "Dynamic state",
    description:
      "Nisl nisi scelerisque eu ultrices vitae auctor eu augue ut lectus arcu bibendum at varius vel pharetra.",
    icon: PanelsTopLeft,
  },
  {
    title: "Performance tuned",
    description:
      "Pharetra pharetra massa massa ultricies mi quis hendrerit dolor magna eget est lorem ipsum dolor.",
    icon: Zap,
  },
];

export function FeatureCardsSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const staggerVariants = useMemo(
    () =>
      createStagger({ shouldReduceMotion: prefersReducedMotion, stagger: 0.1 }),
    [prefersReducedMotion],
  );
  const leftCardVariants = useMemo(
    () =>
      createSlideInX({
        shouldReduceMotion: prefersReducedMotion,
        from: "left",
      }),
    [prefersReducedMotion],
  );
  const rightCardVariants = useMemo(
    () =>
      createSlideInX({
        shouldReduceMotion: prefersReducedMotion,
        from: "right",
      }),
    [prefersReducedMotion],
  );

  return (
    <Section id="features" variants={staggerVariants} className="bg-background">
      <Container className="flex flex-col gap-12">
        <SectionHeader
          eyebrow="Feature highlights"
          title="Tools that keep teams in sync"
          description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {FEATURES.map(({ title, description, icon: Icon }, i) => (
            <motion.div
              key={title}
              variants={i % 2 === 0 ? leftCardVariants : rightCardVariants}
              className="h-full"
            >
              <Card className="relative flex h-full flex-col overflow-hidden border-border/60 bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <motion.div
                    className="relative flex size-12 items-center justify-center rounded-full border border-border bg-muted/60"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Icon className="size-6 text-primary" />
                  </motion.div>
                  <CardTitle>{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-muted-foreground">
                    Explore more
                  </span>
                  <Button variant="ghost" size="sm" className="px-3">
                    Learn
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
