"use client";

import { motion, useScroll } from "framer-motion";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 top-0 z-[998] h-1 origin-left bg-gradient-to-r from-primary via-secondary to-primary"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
