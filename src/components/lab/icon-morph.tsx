"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useState } from "react";

export function IconMorphDemo() {
  const [playing, setPlaying] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setPlaying((prev) => !prev)}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={playing ? "pause" : "play"}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.6, opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
