"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { Faq } from "@/data/types";
import { cn } from "@/lib/cn";

export function FaqAccordion({ items, tone = "dark", defaultOpen = 0 }: { items: Faq[]; tone?: "dark" | "light"; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();
  const light = tone === "light";
  return (
    <ul className={cn("divide-y border-y", light ? "divide-white/15 border-white/15" : "divide-navy/12 border-navy/12")}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <li key={f.q}>
            <h3 className="text-[1.15rem] font-normal tracking-wide normal-case">
              <button
                type="button"
                id={`${base}-b${i}`}
                aria-controls={`${base}-p${i}`}
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn("flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors short:py-3.5", light ? "text-white hover:text-apricot" : "text-navy hover:text-saffron-deep")}
              >
                {f.q}
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-full transition-all duration-300", isOpen ? "rotate-45 bg-saffron text-white" : light ? "bg-white/10" : "bg-navy/6")}>
                  <Plus className="size-4" aria-hidden />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${base}-p${i}`}
                  role="region"
                  aria-labelledby={`${base}-b${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className={cn("max-w-3xl pr-14 pb-5 short:pb-4", light ? "text-white/75" : "text-ink-muted")}>{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
