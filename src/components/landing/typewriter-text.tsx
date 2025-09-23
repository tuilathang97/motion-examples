"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

interface TypewriterTextProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
}

export function TypewriterText({
  text,
  speed = 40,
  delay = 300,
  className,
}: TypewriterTextProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [content, setContent] = useState(prefersReducedMotion ? text : "");

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    let frame = 0;
    const timeout = window.setTimeout(() => {
      const interval = window.setInterval(() => {
        frame += 1;
        setContent(text.slice(0, frame));
        if (frame >= text.length) {
          window.clearInterval(interval);
        }
      }, speed);
    }, delay);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [delay, prefersReducedMotion, speed, text]);

  const cursorVariants = useMemo(
    () => ({
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: {
          repeat: Infinity,
          repeatType: "reverse" as const,
          duration: 0.6,
        },
      },
    }),
    [],
  );

  return (
    <p className={className}>
      {content}
      {!prefersReducedMotion && content.length < text.length ? (
        <motion.span
          className="inline-block w-2 bg-primary/80 align-middle"
          variants={cursorVariants}
          initial="hidden"
          animate="show"
        />
      ) : null}
    </p>
  );
}
