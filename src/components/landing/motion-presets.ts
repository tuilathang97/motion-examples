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

export function createSlideInY({
  from = "bottom",
  distance = 80,
  duration = 0.6,
  delay = 0,
  shouldReduceMotion = false,
}: {
  from?: "top" | "bottom";
  distance?: number;
  duration?: number;
  delay?: number;
  shouldReduceMotion?: boolean;
} = {}): Variants {
  const resolvedDuration = shouldReduceMotion ? 0.01 : duration;
  const resolvedDelay = shouldReduceMotion ? 0 : delay;
  const resolvedDistance = shouldReduceMotion ? 0 : distance;
  const y = from === "top" ? -resolvedDistance : resolvedDistance;

  return {
    hidden: {
      opacity: 0,
      y,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: resolvedDuration,
        delay: resolvedDelay,
        ease: EASE,
      },
    },
  };
}

export function createPageFade({
  duration = 0.4,
  delay = 0,
  shouldReduceMotion = false,
}: {
  duration?: number;
  delay?: number;
  shouldReduceMotion?: boolean;
} = {}): Variants {
  const resolvedDuration = shouldReduceMotion ? 0.01 : duration;
  const resolvedDelay = shouldReduceMotion ? 0 : delay;

  return {
    hidden: {
      opacity: 0,
    },
    show: {
      opacity: 1,
      transition: {
        duration: resolvedDuration,
        delay: resolvedDelay,
        ease: EASE,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: resolvedDuration,
        ease: EASE,
      },
    },
  };
}

export function createBlurIn({
  blur = 8,
  duration = 0.6,
  delay = 0,
  shouldReduceMotion = false,
}: {
  blur?: number;
  duration?: number;
  delay?: number;
  shouldReduceMotion?: boolean;
} = {}): Variants {
  const resolvedDuration = shouldReduceMotion ? 0.01 : duration;
  const resolvedDelay = shouldReduceMotion ? 0 : delay;
  const resolvedBlur = shouldReduceMotion ? 0 : blur;

  return {
    hidden: {
      opacity: 0,
      filter: `blur(${resolvedBlur}px)` as string,
    },
    show: {
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        duration: resolvedDuration,
        delay: resolvedDelay,
        ease: EASE,
      },
    },
  };
}

export function createClipRevealY({
  from = "top",
  duration = 0.6,
  delay = 0,
  shouldReduceMotion = false,
}: {
  from?: "top" | "bottom";
  duration?: number;
  delay?: number;
  shouldReduceMotion?: boolean;
} = {}): Variants {
  if (shouldReduceMotion) {
    return createFadeIn({ duration, delay, shouldReduceMotion: true });
  }

  const initial = from === "top" ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)";

  return {
    hidden: {
      clipPath: initial,
    },
    show: {
      clipPath: "inset(0 0 0 0)",
      transition: {
        duration,
        delay,
        ease: EASE,
      },
    },
  };
}

export function createClipRevealX({
  from = "left",
  duration = 0.6,
  delay = 0,
  shouldReduceMotion = false,
}: {
  from?: "left" | "right";
  duration?: number;
  delay?: number;
  shouldReduceMotion?: boolean;
} = {}): Variants {
  if (shouldReduceMotion) {
    return createFadeIn({ duration, delay, shouldReduceMotion: true });
  }

  const initial = from === "left" ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)";

  return {
    hidden: {
      clipPath: initial,
    },
    show: {
      clipPath: "inset(0 0 0 0)",
      transition: {
        duration,
        delay,
        ease: EASE,
      },
    },
  };
}

export function createSpringPop({
  delay = 0,
  stiffness = 280,
  damping = 20,
  scaleFrom = 0.92,
  shouldReduceMotion = false,
}: {
  delay?: number;
  stiffness?: number;
  damping?: number;
  scaleFrom?: number;
  shouldReduceMotion?: boolean;
} = {}): Variants {
  if (shouldReduceMotion) {
    return {
      hidden: {
        opacity: 0,
      },
      show: {
        opacity: 1,
        transition: {
          duration: 0.01,
        },
      },
    };
  }

  return {
    hidden: {
      opacity: 0,
      scale: scaleFrom,
    },
    show: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness,
        damping,
        delay,
      },
    },
  };
}

export function createFlipInY({
  angle = 60,
  duration = 0.6,
  delay = 0,
  shouldReduceMotion = false,
}: {
  angle?: number;
  duration?: number;
  delay?: number;
  shouldReduceMotion?: boolean;
} = {}): Variants {
  const resolvedDuration = shouldReduceMotion ? 0.01 : duration;
  const resolvedDelay = shouldReduceMotion ? 0 : delay;
  const resolvedAngle = shouldReduceMotion ? 0 : -angle;

  return {
    hidden: {
      opacity: 0,
      rotateY: resolvedAngle,
      transformPerspective: 1000,
    },
    show: {
      opacity: 1,
      rotateY: 0,
      transformPerspective: 1000,
      transition: {
        duration: resolvedDuration,
        delay: resolvedDelay,
        ease: EASE,
      },
    },
  };
}

export function createOrchestrate({
  stagger = 0.12,
  delayChildren = 0,
  staggerDirection = 1,
  when = "beforeChildren",
  shouldReduceMotion = false,
}: {
  stagger?: number;
  delayChildren?: number;
  staggerDirection?: 1 | -1;
  when?: "beforeChildren" | "afterChildren";
  shouldReduceMotion?: boolean;
} = {}): Variants {
  const resolvedStagger = shouldReduceMotion ? 0 : stagger;
  const resolvedDelay = shouldReduceMotion ? 0 : delayChildren;

  return {
    hidden: {},
    show: {
      transition: {
        when,
        staggerChildren: resolvedStagger,
        staggerDirection,
        delayChildren: resolvedDelay,
      },
    },
  };
}
