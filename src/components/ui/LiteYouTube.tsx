"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/cn";

export function LiteYouTube({ id, title, className, big }: { id: string; title: string; className?: string; big?: boolean }) {
  const [play, setPlay] = useState(false);
  return (
    <div className={cn("group relative aspect-video overflow-hidden bg-navy-ink", className)}>
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="absolute inset-0 cursor-pointer" aria-label={`Play video: ${title}`}>
          {/* Every video opens on the same title card, so small tiles use a mid-video frame (hq2) to tell them apart. */}
          <Image src={`https://i3.ytimg.com/vi/${id}/${big ? "maxresdefault" : "hq2"}.jpg`} alt="" fill sizes={big ? "(min-width:1024px) 60vw, 100vw" : "(min-width:1024px) 20vw, 50vw"} className="object-cover opacity-85 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100" />
          <span className="absolute inset-0 bg-gradient-to-t from-navy-ink/70 to-transparent" />
          <span className={cn("absolute grid place-items-center rounded-full bg-saffron text-white shadow-[0_0_0_8px_rgb(234_125_26/.25)] transition-transform duration-500 group-hover:scale-110", big ? "bottom-6 left-6 size-16" : "bottom-3 left-3 size-10")}>
            <Play className={cn("translate-x-0.5 fill-current", big ? "size-6" : "size-4")} aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
}
