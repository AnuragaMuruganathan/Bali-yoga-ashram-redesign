import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { about, teachers } from "@/data/about";
import { stats } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureGrid } from "@/components/ui/Blocks";
import { TeacherGrid } from "@/components/ui/TeacherGrid";
import { CtaBand } from "@/components/ui/CtaBand";
import { CountUp } from "@/components/motion/CountUp";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "About Our Ashram",
  description: about.intro,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const [a, b, c, d, e, f] = about.images;
  return (
    <>
      <PageHero title={about.title} text={about.intro} image={a} crumbs={[{ label: "About" }]} />

      <section className="section-y bg-sage">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="h-section">From Rishikesh to Bali</h2>
            <ul className="mt-6 space-y-4">
              {about.story.map((s, i) => (
                <li key={s} className="flex gap-5 text-lg">
                  <span className="text-3xl leading-none font-bold text-saffron">{String(i + 1).padStart(2, "0")}</span>
                  <span className="pt-1">{s}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-center gap-4">
              {about.affiliations.map((img) => (
                <Image key={img.src} src={img.src} alt={img.alt} width={110} height={110} className="h-24 w-auto rounded-xl bg-white p-2" />
              ))}
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-3">
            {[b, c].filter(Boolean).map((img, i) => (
              <ParallaxImage key={img.src} src={img.src} alt={img.alt} sizes="(min-width:1024px) 40vw, 100vw" strength={i ? 6 : 10} className={`petal aspect-[3/4] ${i ? "mt-12" : ""}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <dl className="container-x grid grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`py-10 ${i ? "md:border-l md:border-white/15 md:pl-8" : ""} ${i % 2 ? "border-l border-white/15 pl-5" : ""}`}>
              <dd className="font-display text-5xl leading-none font-semibold text-apricot md:text-6xl">
                <CountUp value={s.value} />
              </dd>
              <dt className="mt-2 text-sm tracking-[0.14em] text-white/70 uppercase">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="section-y bg-cream">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="h-section">What we offer</h2>
            {d && (
              <div className="petal relative mt-8 aspect-[4/3] overflow-hidden short:mt-6 short:aspect-[16/10]">
                <Image src={d.src} alt={d.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
              </div>
            )}
          </Reveal>
          <div className="lg:col-span-7">
            <FeatureGrid items={about.values} cols={2} />
            <div className="mt-3 grid grid-cols-2 gap-3">
              {[e, f].filter(Boolean).map((img) => (
                <div key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-3xl short:aspect-[16/8]">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-peach-soft">
        <div className="container-x">
          <SectionHeading title="Meet your teachers">
            <Link href="/teachers" className="btn btn-outline">All teachers</Link>
          </SectionHeading>
          <TeacherGrid teachers={teachers.slice(0, 3)} />
        </div>
      </section>

      <CtaBand image="/images/gallery/2025/gallery-017.webp" />
    </>
  );
}
