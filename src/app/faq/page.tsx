import type { Metadata } from "next";
import { faqGroups } from "@/data/faqs";
import { site } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about certification, course schedule, fees, travel, visa, accommodation and food at Bali Yoga Ashram.",
  alternates: { canonical: "/faq" },
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <PageHero title="Questions, answered" text="Everything you need to know before you fly to Bali." image={{ src: "/images/gallery/2025/gallery-011.webp", alt: "Students in a forward fold during class at Bali Yoga Ashram" }} crumbs={[{ label: "FAQ" }]} />
      <section className="section-y bg-cream">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav aria-label="FAQ topics" className="lg:sticky lg:top-8">
              <ul className="flex flex-wrap gap-2 lg:flex-col">
                {faqGroups.map((g) => (
                  <li key={g.topic}>
                    <a href={`#${slug(g.topic)}`} className="inline-flex min-h-11 items-center rounded-full border border-navy/15 px-5 tracking-[0.06em] uppercase transition-colors hover:border-navy hover:bg-navy hover:text-white">
                      {g.topic}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 hidden rounded-3xl bg-navy p-6 text-white lg:block">
                <p className="text-2xl font-medium uppercase">Still curious?</p>
                <p className="mt-1 text-white/70">We reply within a few hours.</p>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5 w-full">WhatsApp us</a>
              </div>
            </nav>
          </aside>
          <div className="space-y-12 lg:col-span-9">
            {faqGroups.map((g) => (
              <Reveal key={g.topic} id={slug(g.topic)} className="scroll-mt-28">
                <h2 className="mb-2 text-4xl">{g.topic}</h2>
                <FaqAccordion items={g.items} defaultOpen={null} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand image="/images/gallery/2025/gallery-003.webp" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
