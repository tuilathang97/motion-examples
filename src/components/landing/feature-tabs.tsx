"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Container } from "./container";
import {
  createFadeIn,
  createFadeInUp,
  createScaleIn,
  createStagger,
} from "./motion-presets";
import { Section, SectionHeader } from "./section";

const TAB_CONTENT = [
  {
    value: "collaborate",
    label: "Collaborate",
    title: "Review flows together",
    copy: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Sit amet mattis vulputate enim nulla aliquet.",
    image: "https://picsum.photos/1200/800?random=1",
  },
  {
    value: "prototype",
    label: "Prototype",
    title: "Build motion-first prototypes",
    copy: "Quam elementum pulvinar etiam non quam lacus suspendisse faucibus. Risus sed vulputate odio ut enim blandit volutpat maecenas volutpat.",
    image: "https://picsum.photos/1200/800?random=2",
  },
  {
    value: "handoff",
    label: "Handoff",
    title: "Share polished specs",
    copy: "Id ornare arcu odio ut sem nulla pharetra diam sit amet nisl suscipit adipiscing bibendum est ultricies integer quis auctor elit.",
    image: "https://picsum.photos/1200/800?random=3",
  },
];

export function FeatureTabsSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [value, setValue] = useState<string>(TAB_CONTENT[0]?.value ?? "");
  const activeTab =
    TAB_CONTENT.find((tab) => tab.value === value) ?? TAB_CONTENT[0];

  const sectionVariants = useMemo(
    () =>
      createStagger({
        shouldReduceMotion: prefersReducedMotion,
        stagger: 0.08,
      }),
    [prefersReducedMotion],
  );
  const copyVariants = useMemo(
    () =>
      createFadeInUp({
        shouldReduceMotion: prefersReducedMotion,
        offset: 18,
        duration: 0.45,
      }),
    [prefersReducedMotion],
  );
  const mediaVariants = useMemo(
    () =>
      createScaleIn({
        shouldReduceMotion: prefersReducedMotion,
        duration: 0.5,
      }),
    [prefersReducedMotion],
  );
  const tabsVariants = useMemo(
    () =>
      createFadeIn({
        shouldReduceMotion: prefersReducedMotion,
        duration: 0.4,
      }),
    [prefersReducedMotion],
  );

  return (
    <Section id="flows" variants={sectionVariants} className="bg-background">
      <Container className="flex flex-col gap-10">
        <SectionHeader
          eyebrow="Feature tabs"
          title="Choose your flow"
          description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        />
        <motion.div variants={tabsVariants}>
          <Tabs
            value={value}
            onValueChange={setValue}
            className="flex flex-col gap-8"
          >
            <TabsList className="self-start">
              {TAB_CONTENT.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent value={activeTab?.value ?? ""} forceMount>
              <AnimatePresence mode="wait">
                {activeTab ? (
                  <motion.div
                    key={activeTab.value}
                    className="grid gap-8 overflow-hidden rounded-3xl border border-border bg-muted/20 p-6 sm:p-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center"
                    variants={sectionVariants}
                    initial="hidden"
                    animate="show"
                    exit="hidden"
                  >
                    <motion.div className="space-y-4" variants={copyVariants}>
                      <h3 className="text-2xl font-semibold text-foreground sm:text-3xl">
                        {activeTab.title}
                      </h3>
                      <p className="text-base text-muted-foreground">
                        {activeTab.copy}
                      </p>
                    </motion.div>
                    <motion.div
                      className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-background"
                      variants={mediaVariants}
                    >
                      <Image
                        key={activeTab.image}
                        src={activeTab.image}
                        alt={activeTab.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 600px"
                        className="object-cover"
                      />
                    </motion.div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </TabsContent>
          </Tabs>
        </motion.div>
      </Container>
    </Section>
  );
}
