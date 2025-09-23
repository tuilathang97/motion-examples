"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function PageLoader() {
  const [isMounted, setIsMounted] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsMounted(false), 100);
    return () => window.clearTimeout(timeout);
  }, []);

  return <AnimatePresence>{isMounted ? <Overlay /> : null}</AnimatePresence>;
}

function Overlay() {
  return (
    <motion.div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-background"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="flex size-16 items-center justify-center rounded-full border border-border"
        initial={{ scale: 0.8, opacity: 0.6 }}
        animate={{ scale: 1.05, opacity: 1, rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2.4, ease: "linear" }}
      >
        <span className="text-sm font-semibold tracking-wide text-muted-foreground">
          MO
        </span>
      </motion.div>
    </motion.div>
  );
}
