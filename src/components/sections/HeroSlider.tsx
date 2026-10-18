"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Img } from "@/data/types";

// Crossfading Ken Burns background for the home hero.
export function HeroSlider({ slides, interval = 6500 }: { slides: Img[]; interval?: number }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || slides.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), interval);
    return () => clearInterval(t);
  }, [reduce, slides.length, interval]);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      <AnimatePresence initial={false}>
        <motion.div
          key={i}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.4 }, scale: { duration: interval / 1000 + 1.5, ease: "linear" } }}
        >
          <Image src={slides[i].src} alt="" fill priority={i === 0} sizes="(max-width:767px) 300vw, 100vw" className="object-cover" />
        </motion.div>
      </AnimatePresence>
      {slides.length > 1 && (
        <div className="absolute right-4 bottom-[7.5rem] z-10 flex gap-1.5 sm:right-8 md:bottom-36">
          {slides.map((_, n) => (
            <span key={n} className="h-1 w-8 overflow-hidden rounded-full bg-white/25">
              {n === i && <motion.span className="block h-full bg-white" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: interval / 1000, ease: "linear" }} />}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
