"use client";
import { motion, useReducedMotion } from "framer-motion";
import { AnimatedChartDemo } from "@/components/lab/animated-chart";
import { CursorChaseDemo } from "@/components/lab/cursor-chase";
import { FlipCard3D } from "@/components/lab/flip-card";
import { IconMorphDemo } from "@/components/lab/icon-morph";
import { OrbitDemo } from "@/components/lab/orbit";
import { StaggerListDemo } from "@/components/lab/stagger-list";
import {
  createBlurIn,
  createClipRevealX,
  createClipRevealY,
  createFlipInY,
  createOrchestrate,
  createPageFade,
  createSlideInX,
  createSlideInY,
  createSpringPop,
} from "@/components/landing/motion-presets";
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
  const slideUpCard = createSlideInY({
    shouldReduceMotion: prefersReducedMotion,
    from: "bottom",
    distance: 120,
  });
  const slideDownCard = createSlideInY({
    shouldReduceMotion: prefersReducedMotion,
    from: "top",
    distance: 120,
    delay: prefersReducedMotion ? 0 : 0.05,
  });
  const blurInMedia = createBlurIn({
    shouldReduceMotion: prefersReducedMotion,
    blur: 18,
    duration: 0.5,
  });
  const clipRevealHorizontal = createClipRevealX({
    shouldReduceMotion: prefersReducedMotion,
    duration: 0.55,
  });
  const clipRevealVertical = createClipRevealY({
    shouldReduceMotion: prefersReducedMotion,
    duration: 0.55,
    delay: prefersReducedMotion ? 0 : 0.05,
  });
  const springPopCard = createSpringPop({
    shouldReduceMotion: prefersReducedMotion,
    delay: prefersReducedMotion ? 0 : 0.08,
    stiffness: 260,
    damping: 18,
  });
  const flipInCard = createFlipInY({
    shouldReduceMotion: prefersReducedMotion,
    angle: 65,
    duration: 0.7,
  });
  const pageFade = createPageFade({
    shouldReduceMotion: prefersReducedMotion,
    duration: 0.45,
  });
  const galleryParent = createOrchestrate({
    shouldReduceMotion: prefersReducedMotion,
    stagger: 0.14,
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

      <section className="border-t border-border/60 bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="mb-10 max-w-3xl">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Motion preset gallery
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              Quick references for the reusable helpers. Each tile demonstrates
              how the preset behaves and honors reduced motion automatically.
            </p>
          </div>
          <motion.div
            className="grid gap-6 lg:grid-cols-2"
            variants={galleryParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div variants={slideUpCard} className="h-full">
              <Card className="flex h-full flex-col justify-between overflow-hidden">
                <CardHeader>
                  <CardTitle>createSlideInY</CardTitle>
                  <CardDescription>
                    Vertical entrance with translateY + opacity, excellent for
                    banners and hero copy.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4 text-sm text-muted-foreground">
                  <span>
                    Uses{" "}
                    <code className="rounded-md bg-muted/40 px-1.5 py-0.5 text-xs text-foreground">
                      from="bottom"
                    </code>{" "}
                    and a 120px offset.
                  </span>
                  <span>
                    Wrap your content in a `motion.div` and pass the preset to
                    `variants`.
                  </span>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={clipRevealHorizontal} className="h-full">
              <Card className="overflow-hidden">
                <CardHeader>
                  <CardTitle>createClipRevealX</CardTitle>
                  <CardDescription>
                    Performs a horizontal wipe using CSS clip-path. Great for
                    image masks and text reveals.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <motion.div
                    className="h-36 rounded-2xl bg-animated-gradient"
                    variants={clipRevealVertical}
                  />
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={springPopCard} className="h-full">
              <Card className="flex h-full flex-col justify-between">
                <CardHeader>
                  <CardTitle>createSpringPop</CardTitle>
                  <CardDescription>
                    Adds a subtle spring scale-up for cards, buttons, or
                    callouts.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4 text-sm text-muted-foreground">
                  <span>
                    Preset returns a spring transition; combine with stagger for
                    engaging grids.
                  </span>
                  <span>
                    Delay is tuned for this demo, but pass your own timing to
                    align with other motion.
                  </span>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={blurInMedia} className="h-full">
              <Card className="overflow-hidden">
                <CardHeader>
                  <CardTitle>createBlurIn</CardTitle>
                  <CardDescription>
                    Animates from a soft blur to crisp focus — ideal for hero
                    artwork or screenshots.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <motion.div
                    className="h-36 rounded-2xl border border-border/60 bg-muted/40"
                    variants={pageFade}
                  >
                    <div className="flex h-full items-center justify-center text-sm font-medium text-muted-foreground">
                      Fade-in overlay driven by createPageFade
                    </div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={flipInCard} className="h-full">
              <Card className="flex h-full flex-col">
                <CardHeader>
                  <CardTitle>createFlipInY</CardTitle>
                  <CardDescription>
                    Applies a gentle 3D rotate on entrance. Use sparingly for
                    spotlight elements.
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto text-sm text-muted-foreground">
                  Pair with `transform-style: preserve-3d` targets for richer
                  depth, or keep flat like this demo for a subtle feel.
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={slideDownCard} className="h-full">
              <Card className="flex h-full flex-col">
                <CardHeader>
                  <CardTitle>createSlideInY (top)</CardTitle>
                  <CardDescription>
                    Mirrors the first tile but enters from the top with a short
                    delay.
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto text-sm text-muted-foreground">
                  Combine opposing directions to create split layouts that meet
                  in the middle.
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
