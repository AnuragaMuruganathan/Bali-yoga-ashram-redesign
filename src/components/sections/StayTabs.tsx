"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import type { Img } from "@/data/types";
import { cn } from "@/lib/cn";

type Tab = { key: string; label: string; images: (Img & { title?: string })[] };

// Rooms / Facilities / Food tabs with a bento image grid.
export function StayTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  const [lb, setLb] = useState(-1);
  const current = tabs[active];
  const imgs = current.images.slice(0, 5);

  return (
    <div>
      <div role="tablist" aria-label="Stay" className="mb-4 inline-flex rounded-full bg-white p-1">
        {tabs.map((t, i) => (
          <button
            key={t.key}
            role="tab"
            type="button"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cn("relative min-h-11 cursor-pointer rounded-full px-5 text-sm tracking-[0.1em] uppercase transition-colors sm:px-7", i === active ? "text-white" : "text-navy hover:text-saffron-deep")}
          >
            {i === active && <motion.span layoutId="stay-pill" className="absolute inset-0 -z-0 rounded-full bg-navy" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={current.key}
          role="tabpanel"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
          className="grid h-[28rem] grid-cols-2 grid-rows-3 gap-2 sm:h-[34rem] sm:grid-cols-4 short:h-[25rem] sm:grid-rows-2 sm:gap-3"
        >
          {imgs.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setLb(i)}
              className={cn("group relative cursor-zoom-in overflow-hidden rounded-2xl", i === 0 && "col-span-2 row-span-1 sm:row-span-2")}
              aria-label={`Open image: ${img.alt}`}
            >
              <Image src={img.src} alt={img.alt} fill sizes={i === 0 ? "(min-width:1024px) 40vw, 100vw" : "(min-width:1024px) 25vw, 60vw"} className="object-cover transition-transform duration-700 group-hover:scale-105" />
              {img.title && (
                <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-3 py-1 text-[0.8125rem] tracking-[0.08em] text-navy uppercase backdrop-blur">{img.title}</span>
              )}
            </button>
          ))}
        </motion.div>
      </AnimatePresence>
      <Lightbox open={lb >= 0} index={lb} close={() => setLb(-1)} slides={current.images.map((i) => ({ src: i.src, alt: i.alt }))} />
    </div>
  );
}
