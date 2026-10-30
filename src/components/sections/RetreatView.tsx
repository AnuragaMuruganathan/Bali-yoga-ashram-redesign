import Image from "next/image";
import { Info } from "lucide-react";
import type { Retreat } from "@/data/types";
import { ayurvedaTreatments, retreatMassages, retreatPolicy, retreatRoomImages, retreats } from "@/data/retreats";
import { site } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureGrid, IncludedList, Schedule } from "@/components/ui/Blocks";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import Link from "next/link";

export function RetreatView({ r, crumbs }: { r: Retreat; crumbs: { label: string; href?: string }[] }) {
  const isAyurveda = r.slug === "ayurveda";
  const others = retreats.filter((o) => o.slug !== r.slug);
  return (
    <>
      <PageHero
        title={r.name}
        text={r.tagline}
        image={r.hero}
        crumbs={crumbs}
        facts={[
          { label: "Duration", value: `${r.days} days` },
          { label: "Dates", value: r.batches[0]?.dates ?? "Monthly" },
          { label: "From", value: r.priceFrom },
          { label: "Location", value: "Ubud, Bali" },
        ]}
      >
        <Link href={`/contact?course=${encodeURIComponent(r.name)}`} className="btn btn-primary">Book this {isAyurveda ? "course" : "retreat"}</Link>
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">Ask on WhatsApp</a>
      </PageHero>

      <section className="section-y bg-sage">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <h2 className="h-section">{isAyurveda ? "Foundations of Ayurveda" : "Rest, reset, return renewed"}</h2>
            <p className="lead mt-5 text-ink-muted">{r.intro}</p>
            {r.slides[2] && (
              <div className="petal relative mt-8 aspect-[4/3] overflow-hidden short:mt-6 short:aspect-[16/9]">
                <Image src={r.slides[2].src} alt={r.slides[2].alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
              </div>
            )}
          </Reveal>
          <div className="lg:col-span-7">
            <FeatureGrid items={r.highlights} cols={2} />
          </div>
        </div>
      </section>

      {/* Itinerary */}
      <section className="section-y bg-navy text-white">
        <div className="container-x">
          <SectionHeading title={isAyurveda ? "What you will learn" : "Your days in Bali"} tone="light" />
          <RevealGroup className={`grid gap-3 ${["", "", "sm:grid-cols-2", "sm:grid-cols-3", "sm:grid-cols-2 lg:grid-cols-4", "sm:grid-cols-3 lg:grid-cols-5"][r.itinerary.length] ?? "sm:grid-cols-2 lg:grid-cols-4"}`}>
            {r.itinerary.map((d) => (
              <RevealItem key={d.day + d.title} className="rounded-3xl border border-white/12 bg-white/[0.04] p-6">
                <p className="text-sm tracking-[0.14em] text-apricot uppercase">{d.day}</p>
                <h3 className="mt-2 text-2xl">{d.title}</h3>
                {d.points.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-white/75">
                    {d.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-white/60" /> {p}
                      </li>
                    ))}
                  </ul>
                )}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {isAyurveda ? (
        <section className="section-y bg-peach-soft">
          <div className="container-x">
            {r.rooms && r.rooms.length > 0 && (
              <Reveal className="mb-12 grid gap-3 sm:grid-cols-2 lg:w-2/3 short:mb-8">
                {r.rooms.map((room) => (
                  <div key={room.type} className="petal flex items-end justify-between gap-4 bg-navy p-6 text-white md:p-8">
                    <div>
                      <p className="text-sm tracking-[0.12em] text-white/70 uppercase">Course fee</p>
                      <h3 className="mt-1 text-2xl">{room.type}</h3>
                    </div>
                    <p className="font-display text-5xl font-semibold text-apricot">{room.price}</p>
                  </div>
                ))}
              </Reveal>
            )}
            <SectionHeading title="Ayurvedic treatments" text="Book alongside your course or on their own." />
            <RevealGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ayurvedaTreatments.map((t) => (
                <RevealItem key={t.name} className="petal flex flex-col justify-between bg-white p-6">
                  <div>
                    <h3 className="text-xl font-medium">{t.name}</h3>
                    <p className="mt-1.5 text-ink-muted">{t.detail}</p>
                  </div>
                  <p className="mt-4 text-sm tracking-[0.12em] text-saffron-deep uppercase">{t.duration}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      ) : (
        <section className="section-y bg-peach-soft">
          <div className="container-x">
            <SectionHeading title="Choose your stay" text="Retreat package price per person, all meals included." />
            <div className="grid gap-3 lg:grid-cols-2">
              {retreatRoomImages.map((room, i) => {
                const price = r.rooms?.find((x) => x.type === room.type)?.price;
                return (
                  <Reveal key={room.type} delay={i * 0.1} className="overflow-hidden rounded-[2rem] bg-white">
                    <div className="grid h-64 grid-cols-3 grid-rows-2 gap-1 sm:h-72 short:h-56">
                      {room.images.map((img, n) => (
                        <div key={img.src} className={`relative ${n === 0 ? "col-span-2 row-span-2" : ""}`}>
                          <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 30vw, 66vw" className="object-cover" />
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between gap-4 p-6">
                      <h3 className="text-2xl">{room.type}</h3>
                      {price && <p className="font-display text-4xl font-semibold text-saffron-deep">{price}</p>}
                    </div>
                  </Reveal>
                );
              })}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
              {retreatMassages.map((m) => (
                <div key={m.src} className="group relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-[16/9] short:aspect-[16/7]">
                  <Image src={m.src} alt={m.alt} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-ink/80 to-transparent" />
                  <p className="absolute bottom-3 left-4 text-lg font-medium text-white uppercase">{m.alt}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-y bg-cream">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          {r.schedule.length > 0 && (
            <Reveal className="lg:col-span-5">
              <h2 className="h-section">Daily rhythm</h2>
              <div className="mt-6 rounded-3xl bg-white p-5 sm:p-7 short:py-4">
                <Schedule items={r.schedule} />
              </div>
            </Reveal>
          )}
          <Reveal delay={0.1} className={r.schedule.length > 0 ? "lg:col-span-7" : "lg:col-span-12"}>
            <h2 className="h-section">What&apos;s included</h2>
            <div className="mt-6">
              <IncludedList included={r.included} notIncluded={r.notIncluded} />
            </div>
            {!isAyurveda && (
              <ul className="mt-4 space-y-2 rounded-3xl bg-mist p-6">
                {retreatPolicy.map((p) => (
                  <li key={p} className="flex gap-3 text-[0.98rem]">
                    <Info className="mt-1 size-4 shrink-0 text-teal-deep" aria-hidden /> {p}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="h-section">Questions, answered</h2>
            <div className="mt-6 grid gap-3">
              {others.map((o) => (
                <Link key={o.slug} href={o.slug === "ayurveda" ? "/ayurveda-course" : `/yoga-retreats/${o.slug}`} className="group relative flex h-28 items-end overflow-hidden rounded-2xl p-4 text-white">
                  <Image src={o.card.src} alt="" fill sizes="(min-width:1024px) 30vw, 100vw" className="-z-0 object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-navy-ink/55" />
                  <span className="relative flex w-full items-end justify-between text-xl font-medium uppercase">
                    {o.name}
                    <span className="text-apricot">{o.priceFrom}</span>
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <FaqAccordion items={r.faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand title={`Reserve your place on the ${r.name}`} image={isAyurveda ? "/assets/gallery/gallery-10.webp" : "/assets/gallery/gallery--8.webp"} />
    </>
  );
}
