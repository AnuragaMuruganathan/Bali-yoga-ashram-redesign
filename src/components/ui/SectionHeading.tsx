import { cn } from "@/lib/cn";
import { Reveal } from "@/components/motion/Reveal";

// Title + optional one-line support text. No eyebrow labels by design.
export function SectionHeading({
  title,
  text,
  align = "left",
  tone = "dark",
  className,
  children,
}: {
  title: React.ReactNode;
  text?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <Reveal
      className={cn(
        "mb-8 flex flex-col gap-4 md:mb-[clamp(1.75rem,4.5svh,3rem)]",
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn(align === "center" && "flex flex-col items-center")}>
        <h2 className={cn("h-section max-w-4xl", tone === "light" ? "text-white" : "text-navy")}>{title}</h2>
        {text && <p className={cn("lead mt-3 max-w-2xl", tone === "light" ? "text-white/75" : "text-ink-muted")}>{text}</p>}
      </div>
      {children && <div className="shrink-0">{children}</div>}
    </Reveal>
  );
}
