"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const SECTIONS = [
  { id: "hero", label: "Overview" },
  { id: "partners", label: "Partners" },
  { id: "features", label: "Features" },
  { id: "timeline", label: "Timeline" },
  { id: "flows", label: "Flows" },
  { id: "stats", label: "Stats" },
  { id: "cta", label: "Get Started" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const handleNav = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setOpen(false);
  };

  return (
    <div className="fixed left-0 right-0 top-4 z-[900] flex justify-center">
      <div className="flex w-full max-w-5xl items-center justify-between rounded-full border border-border/80 bg-background/80 px-4 py-2 backdrop-blur">
        <Link
          href="/"
          className="text-sm font-semibold uppercase tracking-[0.4em]"
        >
          Motion
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {SECTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="group relative text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>{item.label}</span>
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
            </button>
          ))}
          <Link
            href="/lab"
            className={`text-sm ${pathname === "/lab" ? "text-primary" : "text-muted-foreground"}`}
          >
            Lab
          </Link>
        </div>
        <button
          type="button"
          className="flex size-9 items-center justify-center rounded-full border border-border md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "x" : "menu"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="absolute top-16 w-full max-w-5xl rounded-3xl border border-border bg-background/95 p-4 shadow-lg backdrop-blur"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            <ul className="flex flex-col gap-3">
              {SECTIONS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className="w-full rounded-2xl border border-border/60 px-4 py-3 text-left text-sm text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <Link
                  href="/lab"
                  className={`block rounded-2xl border border-border/60 px-4 py-3 text-sm transition-colors ${pathname === "/lab" ? "text-primary" : "text-muted-foreground"}`}
                  onClick={() => setOpen(false)}
                >
                  Lab
                </Link>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
