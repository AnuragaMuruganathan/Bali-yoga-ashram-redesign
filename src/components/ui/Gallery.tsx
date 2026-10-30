"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import type { Img } from "@/data/types";
import { cn } from "@/lib/cn";

// Masonry grid with lightbox (gallery page, course pages). Optional filter tabs when `groups` is passed.
export function GalleryGrid({ images: allImages, groups, className }: { images: Img[]; groups?: { label: string; images: Img[] }[]; className?: string }) {
  const [index, setIndex] = useState(-1);
  const [tab, setTab] = useState(0);
  const tabs = groups ? [{ label: "All", images: allImages }, ...groups] : null;
  const images = tabs ? tabs[tab].images : allImages;
  return (
    <>
      {tabs && (
        <div role="tablist" aria-label="Filter photos" className="mb-3 flex flex-wrap gap-2 px-1 py-2">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              aria-selected={i === tab}
              onClick={() => setTab(i)}
              className={cn("min-h-11 cursor-pointer rounded-full border px-5 font-display text-[0.95rem] transition-colors", i === tab ? "border-navy bg-navy text-white" : "border-navy/15 text-navy hover:border-navy")}
            >
              {t.label} <span className="opacity-60">{t.images.length}</span>
            </button>
          ))}
        </div>
      )}
      <div className={cn("columns-2 gap-2 sm:gap-3 md:columns-3 xl:columns-4", className)}>
        {images.map((img, i) => (
          <button
            key={img.src + i}
            type="button"
            onClick={() => setIndex(i)}
            className={cn("group relative mb-2 block w-full cursor-zoom-in overflow-hidden rounded-2xl sm:mb-3", i % 5 === 0 ? "aspect-[3/4]" : i % 3 === 0 ? "aspect-square" : "aspect-[4/3]")}
            aria-label={`Open image: ${img.alt}`}
          >
            {/* Landscape photos cropped into portrait/square tiles need ~2× the tile width. */}
            <Image src={img.src} alt={img.alt} fill sizes="(min-width:1280px) 45vw, (min-width:768px) 60vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </button>
        ))}
      </div>
      <Lightbox open={index >= 0} index={index} close={() => setIndex(-1)} slides={images.map((i) => ({ src: i.src, alt: i.alt }))} />
    </>
  );
}

// Two counter-scrolling marquee rows (homepage campus gallery).
export function GalleryMarquee({ images }: { images: Img[] }) {
  const [index, setIndex] = useState(-1);
  const half = Math.ceil(images.length / 2);
  const rows = [images.slice(0, half), images.slice(half)];
  return (
    <>
      <div className="space-y-2 overflow-hidden sm:space-y-3">
        {rows.map((row, r) => (
          <div key={r} className="group flex w-max hover:[animation-play-state:paused]">
            <div className={cn("flex w-max gap-2 animate-marquee group-hover:[animation-play-state:paused] sm:gap-3", r === 1 && "[animation-direction:reverse]")}>
              {[...row, ...row].map((img, i) => {
                const real = r * half + (i % row.length);
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(real)}
                    tabIndex={i >= row.length ? -1 : 0}
                    aria-hidden={i >= row.length || undefined}
                    className={cn("relative h-44 shrink-0 cursor-zoom-in overflow-hidden rounded-2xl sm:h-60 lg:h-72 short:h-52", i % 3 === 1 ? "w-56 sm:w-80 lg:w-[26rem] short:w-[19rem]" : "w-40 sm:w-60 lg:w-80 short:w-60")}
                    aria-label={`Open image: ${img.alt}`}
                  >
                    <Image src={img.src} alt={img.alt} fill sizes="420px" className="object-cover transition-transform duration-700 hover:scale-105" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <Lightbox open={index >= 0} index={index} close={() => setIndex(-1)} slides={images.map((i) => ({ src: i.src, alt: i.alt }))} />
    </>
  );
}
