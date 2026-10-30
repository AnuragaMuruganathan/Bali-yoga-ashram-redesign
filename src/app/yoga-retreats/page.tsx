import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { retreats, retreatsOverview } from "@/data/retreats";
import { PageHero } from "@/components/ui/PageHero";
import { FeatureGrid } from "@/components/ui/Blocks";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Yoga Retreats in Bali",
  description: retreatsOverview.intro,
  alternates: { canonical: "/yoga-retreats" },
};

const href = (slug: string) => (slug === "ayurveda" ? "/ayurveda-course" : `/yoga-retreats/${slug}`);

export default function RetreatsPage() {
  return (
    <>
      <PageHero title={retreatsOverview.title} text={retreatsOverview.intro} image={{ src: "/images/gallery/g-015.webp", alt: "Pool and jacuzzi overlooking the rice fields at Bali Yoga Ashram" }} crumbs={[{ label: "Retreats" }]}>
        <a href="#retreats" className="btn btn-primary">Choose a retreat</a>
      </PageHero>

      <section id="retreats" className="section-y scroll-mt-20 bg-cream">
        <RevealGroup className="container-x grid gap-3 lg:grid-cols-3">
          {retreats.map((r) => (
            <RevealItem key={r.slug}>
              <Link href={href(r.slug)} className="group petal relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden p-6 text-white md:p-8">
                <Image src={r.card.src} alt={r.card.alt} fill sizes="(min-width:1024px) 33vw, 100vw" className="-z-10 object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-ink/95 via-navy-ink/30 to-transparent" />
                <span className="absolute top-6 right-6 grid size-11 place-items-center rounded-full bg-white/15 backdrop-blur transition-all group-hover:rotate-45 group-hover:bg-saffron">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
                <p className="font-display text-8xl leading-none font-bold">
                  {r.days}
                  <span className="ml-2 text-2xl font-medium tracking-[0.1em]">DAYS</span>
                </p>
                <h2 className="mt-3 text-3xl">{r.name.split(" ").slice(2).join(" ")}</h2>
                <p className="mt-2 text-white/75">{r.tagline}</p>
                <p className="mt-5 border-t border-white/20 pt-4 text-lg">
                  From <span className="font-display text-3xl font-semibold text-apricot">{r.priceFrom}</span>
                </p>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="section-y bg-sage">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="h-section">Every retreat includes</h2>
            <p className="lead mt-4 text-ink-muted">Daily practice, nourishing meals, healing therapies and guided excursions.</p>
          </Reveal>
          <div className="lg:col-span-8">
            <FeatureGrid items={retreatsOverview.highlights} cols={2} />
          </div>
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="h-section">Retreat questions</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <FaqAccordion items={retreatsOverview.faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand title="Give yourself a week in paradise" image="/images/gallery/2025/gallery-013.webp" />
    </>
  );
}
