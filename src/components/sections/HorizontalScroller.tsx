"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Pins its section and scrubs the track sideways on desktop; plain swipe row on touch/small screens.
export function HorizontalScroller({ header, children }: { header: React.ReactNode; children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.8,
            pin: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className="flex min-h-0 flex-col justify-center overflow-hidden lg:motion-safe:h-svh lg:motion-reduce:py-20">
      <div className="container-x">{header}</div>
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] will-change-transform sm:px-6 lg:snap-none lg:overflow-visible lg:px-10 [&::-webkit-scrollbar]:hidden"
        data-lenis-prevent-wheel
      >
        {children}
      </div>
    </div>
  );
}
