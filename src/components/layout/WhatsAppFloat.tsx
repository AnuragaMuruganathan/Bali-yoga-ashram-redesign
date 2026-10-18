"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { cn } from "@/lib/cn";

// Appears once the visitor scrolls past the hero, so it never sits on top of hero stats or the first heading.
export function WhatsAppFloat() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      tabIndex={shown ? undefined : -1}
      className={cn(
        "fixed right-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 grid size-12 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_14px_30px_-10px_rgb(0_0_0/.45)] transition-all duration-300 hover:scale-105 sm:right-6 sm:bottom-6 sm:size-14",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <SocialIcon name="whatsapp" className="size-6 sm:size-7" />
    </a>
  );
}
