import Image from "next/image";
import { Check, X } from "lucide-react";
import type { Feature, Img, ScheduleItem } from "@/data/types";
import { Icon } from "@/components/ui/Icon";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

export function FeatureGrid({ items, tone = "dark", cols = 3 }: { items: Feature[]; tone?: "dark" | "light"; cols?: 2 | 3 | 4 }) {
  const light = tone === "light";
  return (
    <RevealGroup className={cn("grid gap-px overflow-hidden rounded-3xl sm:grid-cols-2", cols === 3 && "lg:grid-cols-3", cols === 4 && "lg:grid-cols-4", light ? "bg-white/15" : "bg-navy/10")}>
      {items.map((f) => (
        <RevealItem key={f.title} className={cn("flex gap-4 p-6 md:p-7 short:p-5", light ? "bg-navy" : "bg-white")}>
          <span className={cn("grid size-12 shrink-0 place-items-center rounded-2xl", light ? "bg-white/10 text-apricot" : "bg-peach text-saffron-deep")}>
            <Icon name={f.icon} className="size-6" />
          </span>
          <div>
            <h3 className={cn("text-xl font-medium", light ? "text-white" : "text-navy")}>{f.title}</h3>
            {f.text && <p className={cn("mt-1.5 text-[0.98rem]", light ? "text-white/70" : "text-ink-muted")}>{f.text}</p>}
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

export function Schedule({ items, className }: { items: ScheduleItem[]; className?: string }) {
  return (
    <ol className={cn("relative space-y-0", className)}>
      {items.map((s, i) => (
        <li key={s.time + s.activity + i} className="grid break-inside-avoid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-b border-navy/10 py-2 last:border-0 short:py-1.5 sm:grid-cols-[10rem_1fr]">
          {/* Show a period label once per run ("Early morning" ×3 → once). */}
          <span className="text-sm font-medium tracking-[0.08em] text-saffron-deep uppercase">{items[i - 1]?.time === s.time ? "" : s.time}</span>
          <span className="text-base leading-snug text-navy">{s.activity}</span>
        </li>
      ))}
    </ol>
  );
}

export function IncludedList({ included, notIncluded }: { included: string[]; notIncluded: string[] }) {
  return (
    <div className="grid items-start gap-4 sm:grid-cols-2">
      <div className="petal bg-white p-6 md:p-8">
        <h3 className="text-2xl">Included</h3>
        <ul className="mt-4 space-y-2">
          {included.map((t) => (
            <li key={t} className="flex gap-3">
              <Check className="mt-1 size-4 shrink-0 text-leaf" aria-hidden /> <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="petal bg-navy p-6 text-white md:p-8">
        <h3 className="text-2xl">Not included</h3>
        <ul className="mt-4 space-y-2 text-white/80">
          {notIncluded.map((t) => (
            <li key={t} className="flex gap-3">
              <X className="mt-1 size-4 shrink-0 text-apricot" aria-hidden /> <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Horizontal scroll-snap image strip.
export function ImageStrip({ images }: { images: Img[] }) {
  return (
    <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto px-2 pb-1 [scrollbar-width:none] sm:gap-3 [&::-webkit-scrollbar]:hidden" data-lenis-prevent-wheel>
      {images.map((img, i) => (
        <div key={img.src} className={cn("relative h-64 shrink-0 snap-start overflow-hidden rounded-2xl sm:h-80 lg:h-96", i % 2 ? "w-[70vw] sm:w-[28rem]" : "w-[85vw] sm:w-[36rem]")}>
          <Image src={img.src} alt={img.alt} fill sizes="(min-width:640px) 36rem, 85vw" className="object-cover" />
        </div>
      ))}
    </div>
  );
}
