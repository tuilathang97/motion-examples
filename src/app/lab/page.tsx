"use client";
import { motion, useReducedMotion } from "framer-motion";
import { AnimatedChartDemo } from "@/components/lab/animated-chart";
import { CursorChaseDemo } from "@/components/lab/cursor-chase";
import { FlipCard3D } from "@/components/lab/flip-card";
import { IconMorphDemo } from "@/components/lab/icon-morph";
import { OrbitDemo } from "@/components/lab/orbit";
import { StaggerListDemo } from "@/components/lab/stagger-list";
import { createSlideInX } from "@/components/landing/motion-presets";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function LabPage() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const leftCard = createSlideInX({
    shouldReduceMotion: prefersReducedMotion,
    from: "left",
    distance: 120,
  });
  const rightCard = createSlideInX({
    shouldReduceMotion: prefersReducedMotion,
    from: "right",
    distance: 120,
    delay: prefersReducedMotion ? 0 : 0.08,
  });

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
        <h1 className="mb-8 text-3xl font-semibold tracking-tight">
          Animation Lab
        </h1>
        <p className="mb-10 max-w-2xl text-muted-foreground">
          A blank canvas to explore additional motion patterns. All animations
          honor reduced-motion and use transform/opacity for performance.
        </p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border p-4">
            <div className="mb-3 text-sm font-medium text-muted-foreground">
              3D Flip Card
            </div>
            <FlipCard3D />
          </div>
          <div className="rounded-2xl border border-border p-4">
            <div className="mb-3 text-sm font-medium text-muted-foreground">
              Orbiting Dots
            </div>
            <OrbitDemo />
          </div>
          <div className="rounded-2xl border border-border p-4">
            <div className="mb-3 text-sm font-medium text-muted-foreground">
              Cursor Chase
            </div>
            <CursorChaseDemo />
          </div>
          <div className="rounded-2xl border border-border p-4">
            <div className="mb-3 text-sm font-medium text-muted-foreground">
              In‑view Staggered List
            </div>
            <StaggerListDemo />
          </div>
          <div className="rounded-2xl border border-border p-4">
            <div className="mb-3 text-sm font-medium text-muted-foreground">
              Icon Morph
            </div>
            <IconMorphDemo />
          </div>
          <div className="rounded-2xl border border-border p-4">
            <div className="mb-3 text-sm font-medium text-muted-foreground">
              Animated Chart
            </div>
            <AnimatedChartDemo />
          </div>
        </div>
      </div>

      <section className="relative w-screen bg-muted/20 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <motion.div
            className="grid grid-cols-2 gap-6"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div
              variants={leftCard}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
            >
              <Card className="overflow-hidden">
                <CardHeader>
                  <CardTitle>Left Fly‑in</CardTitle>
                  <CardDescription>
                    Enters from the left using translateX and opacity only.
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              variants={rightCard}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
            >
              <Card className="overflow-hidden">
                <CardHeader>
                  <CardTitle>Right Fly‑in</CardTitle>
                  <CardDescription>
                    Enters from the right with a short delay.
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Sed do eiusmod tempor incididunt ut labore et dolore magna.
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
