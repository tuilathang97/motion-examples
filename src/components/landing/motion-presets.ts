import type { Variants } from "framer-motion";

interface CreateVariantOptions {
  offset?: number;
  duration?: number;
  delay?: number;
  shouldReduceMotion?: boolean;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function createFadeInUp({
  offset = 32,
  duration = 0.6,
  delay = 0,
  shouldReduceMotion = false,
}: CreateVariantOptions = {}): Variants {
  const resolvedDuration = shouldReduceMotion ? 0.01 : duration;
  const resolvedOffset = shouldReduceMotion ? 0 : offset;

  return {
    hidden: {
      opacity: 0,
      y: resolvedOffset,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: resolvedDuration,
        delay,
        ease: EASE,
      },
    },
  };
}

export function createFadeIn({
  duration = 0.6,
  delay = 0,
  shouldReduceMotion = false,
}: CreateVariantOptions = {}): Variants {
  const resolvedDuration = shouldReduceMotion ? 0.01 : duration;

  return {
    hidden: {
      opacity: 0,
    },
    show: {
      opacity: 1,
      transition: {
        duration: resolvedDuration,
        delay,
        ease: EASE,
      },
    },
  };
}

export function createScaleIn({
  duration = 0.6,
  delay = 0,
  shouldReduceMotion = false,
}: CreateVariantOptions = {}): Variants {
  const resolvedDuration = shouldReduceMotion ? 0.01 : duration;

  return {
    hidden: {
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.96,
    },
    show: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: resolvedDuration,
        delay,
        ease: EASE,
      },
    },
  };
}

export function createStagger({
  shouldReduceMotion = false,
  stagger = 0.14,
  delayChildren = 0,
}: {
  shouldReduceMotion?: boolean;
  stagger?: number;
  delayChildren?: number;
} = {}): Variants {
  const resolvedStagger = shouldReduceMotion ? 0 : stagger;
  const resolvedDelay = shouldReduceMotion ? 0 : delayChildren;

  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren: resolvedStagger,
        delayChildren: resolvedDelay,
      },
    },
  };
}

export function createFadeSequence({
  shouldReduceMotion = false,
  delay = 0,
  stagger = 0.08,
  distance = 16,
}: {
  shouldReduceMotion?: boolean;
  delay?: number;
  stagger?: number;
  distance?: number;
} = {}) {
  const resolvedDelay = shouldReduceMotion ? 0 : delay;
  const resolvedStagger = shouldReduceMotion ? 0 : stagger;
  const resolvedDistance = shouldReduceMotion ? 0 : distance;
  const resolvedDuration = shouldReduceMotion ? 0.01 : 0.45;

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: resolvedStagger,
        delayChildren: resolvedDelay,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: resolvedDistance },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: resolvedDuration,
        ease: EASE,
      },
    },
  };

  return { container, item };
}

export function createGrowY({
  shouldReduceMotion = false,
  duration = 0.6,
}: {
  shouldReduceMotion?: boolean;
  duration?: number;
} = {}): Variants {
  const resolvedDuration = shouldReduceMotion ? 0.01 : duration;

  return {
    hidden: {
      scaleY: 0,
      opacity: 0,
      transformOrigin: "top",
    },
    show: {
      scaleY: 1,
      opacity: 1,
      transformOrigin: "top",
      transition: {
        duration: resolvedDuration,
        ease: EASE,
      },
    },
  };
}

export function createSlideInX({
  from = "left",
  distance = 80,
  duration = 0.6,
  delay = 0,
  shouldReduceMotion = false,
}: {
  from?: "left" | "right";
  distance?: number;
  duration?: number;
  delay?: number;
  shouldReduceMotion?: boolean;
} = {}): Variants {
  const resolvedDuration = shouldReduceMotion ? 0.01 : duration;
  const resolvedDelay = shouldReduceMotion ? 0 : delay;
  const resolvedDistance = shouldReduceMotion ? 0 : distance;

  const x = from === "left" ? -resolvedDistance : resolvedDistance;

  return {
    hidden: {
      opacity: 0,
      x,
    },
    show: {
      opacity: 1,
      x: 0,
      transition: {
        duration: resolvedDuration,
        delay: resolvedDelay,
        ease: EASE,
      },
    },
  };
}
