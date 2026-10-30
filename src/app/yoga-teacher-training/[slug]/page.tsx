import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { courses, getCourse } from "@/data/courses";
import { site } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureGrid, Schedule, IncludedList, ImageStrip } from "@/components/ui/Blocks";
import { DatesTable } from "@/components/ui/DatesTable";
import { cn } from "@/lib/cn";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CourseCard } from "@/components/ui/CourseCard";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = getCourse((await params).slug);
  if (!c) return {};
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDescription,
    alternates: { canonical: `/yoga-teacher-training/${c.slug}` },
    openGraph: { images: [c.hero.src] },
  };
}

export default async function CoursePage({ params }: Params) {
  const c = getCourse((await params).slug);
  if (!c) notFound();
  const others = courses.filter((o) => o.slug !== c.slug);
  // Later batches can cost more than the headline "from" price; say so next to the table.
  const fees = [...new Set(c.batches.map((b) => b.shared).filter(Boolean))];
  const feeNote = fees.length > 1 ? `${c.priceNote} · Fees vary by batch: ${fees.join(" / ")}` : c.priceNote;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: c.name,
      description: c.metaDescription,
      provider: { "@type": "Organization", name: site.name, sameAs: site.url },
      offers: { "@type": "Offer", price: c.priceFrom.replace(/[^0-9.]/g, ""), priceCurrency: "USD", category: "Paid" },
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "onsite", location: "Bali, Indonesia", courseWorkload: `PT${c.hours}H` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  const longDay = c.schedule.length > 18;

  return (
    <>
      <PageHero
        title={c.name}
        text={c.tagline}
        image={c.hero}
        crumbs={[{ label: "Teacher training", href: "/yoga-teacher-training/200-hour" }, { label: c.shortName }]}
        facts={[
          { label: "Duration", value: `${c.days} days` },
          { label: "Level", value: c.level },
          { label: "Certification", value: c.certification },
          { label: "From", value: c.priceFrom },
        ]}
      >
        <a href="#dates" className="btn btn-primary">See dates & fees</a>
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">Ask on WhatsApp</a>
      </PageHero>

      {/* Overview + highlights */}
      <section className="section-y bg-sage">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="self-start lg:sticky lg:top-8 lg:col-span-5">
            <h2 className="h-section">{c.style}</h2>
            <p className="lead mt-5 text-ink-muted">{c.intro}</p>
            {c.eligibility && c.eligibility.length > 0 && (
              <ul className="mt-6 space-y-2">
                {c.eligibility.map((e) => (
                  <li key={e} className="flex gap-3">
                    <CheckCircle2 className="mt-1 size-5 shrink-0 text-leaf" aria-hidden /> {e}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
          <div className="lg:col-span-7">
            <FeatureGrid items={c.highlights} cols={2} />
            {c.slides[0] && (
              <div className="petal relative mt-3 aspect-[16/7] overflow-hidden short:aspect-[16/5]">
                <Image src={c.slides[0].src} alt={c.slides[0].alt} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="section-y bg-navy text-white">
        <div className="container-x">
          <SectionHeading title="What you will learn" tone="light" />
          <RevealGroup className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {c.curriculum.map((m, i, all) => (
              <RevealItem
                key={m.title}
                // A lone last card stretches across the row instead of leaving empty slots.
                className={cn(
                  "group rounded-3xl border border-white/12 bg-white/[0.04] p-5 transition-colors hover:bg-white/[0.08] md:p-6 short:p-5",
                  i === all.length - 1 && all.length % 2 === 1 && "md:col-span-2",
                  i === all.length - 1 && (all.length % 3 === 1 ? "xl:col-span-3" : "xl:col-span-1"),
                )}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl">{m.title}</h3>
                  <span className="text-4xl font-bold text-white/15 transition-colors group-hover:text-saffron">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <ul className="mt-3 space-y-1.5 text-[0.98rem] leading-snug text-white/75">
                  {m.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-saffron" /> {p}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Image strip, edge to edge */}
      {c.slides.length > 1 && (
        <section className="bg-navy pb-2">
          <ImageStrip images={c.slides.slice(1)} />
        </section>
      )}

      {/* Day + inclusions */}
      <section className="section-y bg-peach-soft">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          {/* A two-part (500 h) day is twice as long: spread it over two columns so the section stays one screen tall. */}
          <Reveal className={longDay ? "lg:col-span-12" : "lg:col-span-5"}>
            <h2 className="h-section">A day at the ashram</h2>
            <div className="mt-6 rounded-3xl bg-white p-5 sm:p-7 short:py-4">
              <Schedule items={c.schedule} className={longDay ? "lg:columns-2 lg:gap-x-12" : undefined} />
            </div>
          </Reveal>
          <Reveal delay={0.1} className={longDay ? "lg:col-span-12" : "lg:col-span-7"}>
            <h2 className="h-section">All inclusive</h2>
            <div className="mt-6">
              <IncludedList included={c.included} notIncluded={c.notIncluded} />
            </div>
            {c.rooms && c.rooms.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-4">
                {c.rooms.map((r) => (
                  <div key={r.type} className="rounded-3xl border border-navy/10 bg-white p-6">
                    <p className="text-sm tracking-[0.12em] text-ink-muted uppercase">{r.type}</p>
                    <p className="mt-1 font-display text-4xl font-semibold text-saffron-deep">{r.price}</p>
                  </div>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Dates */}
      <section id="dates" className="section-y scroll-mt-24 bg-cream">
        <div className="container-x">
          <SectionHeading title="Upcoming dates & fees" text={feeNote}>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Need other dates?</a>
          </SectionHeading>
          <Reveal>
            <DatesTable batches={c.batches} bookParam={c.shortName} />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-y bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="h-section">Questions, answered</h2>
            <p className="lead mt-4 text-ink-muted">Still unsure? Talk to us directly.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-dark">WhatsApp</a>
              <Link href="/faq" className="btn btn-outline">All FAQs</Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <FaqAccordion items={c.faqs} />
          </Reveal>
        </div>
      </section>

      {/* Other courses */}
      <section className="section-y bg-cream">
        <div className="container-x">
          <SectionHeading title="Explore other courses" />
          <RevealGroup className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden" data-lenis-prevent-wheel>
            {others.map((o) => (
              <RevealItem key={o.slug} className="w-[78vw] shrink-0 snap-start sm:w-auto">
                <CourseCard course={o} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBand title={`Reserve your ${c.shortName} seat`} image={c.slides[c.slides.length - 1]?.src} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
