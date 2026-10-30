import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

// Inner-page hero: full-bleed image, big title, breadcrumb, optional facts strip.
export function PageHero({
  title,
  text,
  image,
  crumbs = [],
  children,
  facts,
}: {
  title: React.ReactNode;
  text?: string;
  image: { src: string; alt: string };
  crumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
  facts?: { label: string; value: string }[];
}) {
  return (
    <section className="relative isolate flex min-h-[calc(78svh-var(--chrome-h))] flex-col justify-end overflow-hidden bg-navy pt-12 text-white md:min-h-[calc(100svh-var(--chrome-h))]">
      {/* Tall cover box: on phones the crop needs ~2× the viewport width to stay sharp. */}
      <Image src={image.src} alt={image.alt} fill priority sizes="(max-width:767px) 200vw, 100vw" className="-z-10 object-cover motion-safe:animate-[heroZoom_18s_ease-out_forwards]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-ink via-navy-ink/60 to-navy-ink/10" />
      <div className="container-x pb-10 md:pb-14">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm tracking-[0.1em] text-white/70 uppercase">
            <li>
              <Link href="/" className="hover:text-white">Home</Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="size-3.5" aria-hidden />
                {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span aria-current="page" className="text-apricot">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="h-display max-w-6xl">{title}</h1>
        {text && <p className="lead mt-5 max-w-2xl text-white/80">{text}</p>}
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </div>
      {facts && facts.length > 0 && (
        <div className="border-t border-white/15 bg-navy-ink/40 backdrop-blur-md">
          <dl className="container-x grid grid-cols-2 gap-x-4 md:grid-cols-4 md:gap-x-0">
            {facts.map((f, i) => (
              <div key={f.label} className={i > 0 ? "border-white/15 py-4 md:border-l md:pl-6 [&:nth-child(odd)]:border-l-0 md:[&:nth-child(odd)]:border-l" : "py-4"}>
                <dt className="text-[0.8125rem] tracking-[0.16em] text-white/60 uppercase">{f.label}</dt>
                <dd className="font-display text-xl leading-tight font-medium md:text-2xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}
