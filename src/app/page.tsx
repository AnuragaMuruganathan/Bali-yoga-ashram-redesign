import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Star } from "lucide-react";
import { site, stats, youtubeTestimonials, youtubeChannel } from "@/data/site";
import { hero, intro, activities, career, combo, alumniOffer, comfort, comfortPoints, accommodation, food, campusGallery, google } from "@/data/home";
import { courses } from "@/data/courses";
import { retreats } from "@/data/retreats";
import { topFaqs } from "@/data/faqs";
import { HeroSlider } from "@/components/sections/HeroSlider";
import { HorizontalScroller } from "@/components/sections/HorizontalScroller";
import { StayTabs } from "@/components/sections/StayTabs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CourseCard } from "@/components/ui/CourseCard";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { GalleryMarquee } from "@/components/ui/Gallery";
import { LiteYouTube } from "@/components/ui/LiteYouTube";
import { CtaBand } from "@/components/ui/CtaBand";
import { CountUp } from "@/components/motion/CountUp";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

const mainCourses = courses.filter((c) => c.slug !== "200-hour-yin-vinyasa");
const homeRetreats = retreats.filter((r) => r.slug !== "ayurveda");

export default function Home() {
  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative isolate flex min-h-[calc(100svh-var(--chrome-h))] flex-col justify-end overflow-hidden text-white">
        <HeroSlider slides={hero.slides} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-ink via-navy-ink/45 to-navy-ink/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-ink/60 to-transparent" />

        <div className="container-x pt-10 pb-8">
          <Reveal y={40}>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm tracking-[0.12em] uppercase backdrop-blur-md">
              <Star className="size-3.5 fill-apricot text-apricot" aria-hidden /> Yoga Alliance registered · Ubud, Bali
            </p>
            <h1 className="h-display max-w-[14ch]">
              {hero.title.split(" in ")[0]}
              <span className="block text-apricot">in Bali</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15} className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="lead max-w-xl text-white/85">{hero.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <a href="#courses" className="btn btn-primary">
                Explore courses <ArrowRight className="size-4" aria-hidden />
              </a>
              <Link href="/contact" className="btn btn-ghost-light">Book now</Link>
            </div>
          </Reveal>
        </div>

        <div className="border-t border-white/15 bg-navy-ink/35 backdrop-blur-md">
          <dl className="container-x grid grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className={i % 2 ? "border-l border-white/15 py-4 pl-5 md:py-5 md:pl-8" : i ? "py-4 md:border-l md:border-white/15 md:py-5 md:pl-8" : "py-4 md:py-5"}>
                <dd className="font-display text-3xl leading-none font-semibold md:text-5xl">
                  <CountUp value={s.value} />
                </dd>
                <dt className="mt-2 text-[0.8125rem] tracking-[0.14em] text-white/65 uppercase md:text-sm">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────── Intro ───────── */}
      <section className="section-y bg-sage">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="h-section">{intro.title}</h2>
            <p className="lead mt-5 text-ink-muted">{intro.text}</p>
            <ul className="mt-7 grid gap-3">
              {intro.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[1.08rem]">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-leaf text-white">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="btn btn-dark">Our story</Link>
              {hero.videoId && (
                <a href={`https://www.youtube.com/watch?v=${hero.videoId}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  Watch video
                </a>
              )}
            </div>
          </Reveal>
          <div className="relative grid grid-cols-5 gap-3">
            <ParallaxImage src={intro.images[0].src} alt={intro.images[0].alt} sizes="(min-width:1024px) 50vw, 100vw" className="petal col-span-3 aspect-[3/4]" />
            <div className="col-span-2 flex flex-col gap-3 pt-14">
              <ParallaxImage src={intro.images[1].src} alt={intro.images[1].alt} sizes="(min-width:1024px) 35vw, 70vw" strength={8} className="petal aspect-[3/4]" />
              <div className="petal grid flex-1 place-content-center bg-navy p-5 text-center text-white">
                <p className="text-sm tracking-[0.12em] text-white/75 uppercase">In Bali since</p>
                <p className="font-display text-5xl font-bold text-apricot md:text-6xl">2016</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Courses ───────── */}
      <section id="courses" className="section-y scroll-mt-20 bg-cream">
        <div className="container-x">
          <SectionHeading title="Yoga teacher training courses" text="Yoga Alliance certified. Meals, stay and airport pickup included.">
            <Link href="/yoga-teacher-training/200-hour#dates" className="btn btn-outline">Upcoming dates</Link>
          </SectionHeading>
          <RevealGroup className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden" data-lenis-prevent-wheel>
            {mainCourses.map((c) => (
              <RevealItem key={c.slug} className="w-[78vw] shrink-0 snap-start sm:w-auto">
                <CourseCard course={c} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ───────── Combo course ───────── */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="container-x grid items-stretch gap-10 py-14 md:py-20 lg:grid-cols-12">
          <div className="relative grid grid-cols-2 gap-3 lg:col-span-6">
            {combo.images.map((img) => (
              <div key={img.src} className="petal relative aspect-[3/4] overflow-hidden">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 40vw, 80vw" className="object-cover" />
              </div>
            ))}
            <span aria-hidden className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-saffron text-2xl shadow-[0_0_0_6px_var(--color-navy)]">+</span>
          </div>
          <Reveal className="flex flex-col justify-center lg:col-span-6 lg:pl-6">
            <h2 className="h-section">
              {combo.title.replace(/\s*\+\s*/, " + ").split(" + ")[0]}
              <span className="block text-apricot">+ {combo.title.split("+")[1]?.trim()}</span>
            </h2>
            <p className="lead mt-5 text-white/75">{combo.text}</p>
            <p className="mt-3 text-white/60">{combo.dates}</p>
            <div className="mt-7 grid max-w-md grid-cols-2 gap-3">
              <div className="rounded-3xl border border-white/15 p-5">
                <p className="text-[0.8125rem] tracking-[0.14em] text-white/70 uppercase">Double room</p>
                <p className="font-display text-4xl font-semibold text-apricot">{combo.priceDouble}</p>
              </div>
              <div className="rounded-3xl border border-white/15 p-5">
                <p className="text-[0.8125rem] tracking-[0.14em] text-white/70 uppercase">Single room</p>
                <p className="font-display text-4xl font-semibold">{combo.priceSingle}</p>
              </div>
            </div>
            <div className="mt-7">
              <Link href={combo.href} className="btn btn-primary">
                Know more <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── Activities (pinned horizontal scroll) ───────── */}
      <section className="bg-cream py-14 lg:py-0">
        <HorizontalScroller header={<SectionHeading title="Beyond the mat" text="Included experiences that make your training unforgettable." className="lg:mb-10" />}>
          {activities.map((a, i) => (
            <article key={a.title} className="group relative h-[26rem] w-[78vw] shrink-0 snap-start overflow-hidden rounded-[2rem] bg-navy sm:w-[22rem] lg:h-[60vh] lg:max-h-[34rem] lg:w-[26rem]">
              <Image src={a.src} alt={a.alt} fill sizes="(min-width:1024px) 26rem, 78vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-ink/90 via-navy-ink/20 to-transparent" />
              <span className="absolute top-5 left-5 rounded-full bg-navy-ink/55 px-3 py-1 font-display text-sm font-medium tracking-[0.1em] text-white backdrop-blur-md">{String(i + 1).padStart(2, "0")}</span>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="text-3xl">{a.title}</h3>
                <p className="mt-2 text-white/80">{a.text}</p>
              </div>
            </article>
          ))}
          <article className="flex h-[26rem] w-[78vw] shrink-0 snap-start flex-col justify-between rounded-[2rem] bg-saffron p-7 text-white sm:w-[22rem] lg:h-[60vh] lg:max-h-[34rem] lg:w-[26rem]">
            <h3 className="text-4xl leading-none">{career.title}</h3>
            <div>
              <ul className="space-y-2.5">
                {career.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check className="mt-1 size-4 shrink-0" aria-hidden /> {p}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn mt-6 bg-white text-navy hover:bg-navy hover:text-white">Enroll now</Link>
            </div>
          </article>
        </HorizontalScroller>
      </section>

      {/* ───────── Alumni offer strip ───────── */}
      <section className="bg-saffron text-white">
        <div className="container-x flex flex-col items-start gap-4 py-7 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
                        <div>
              <h2 className="text-2xl md:text-3xl">{alumniOffer.title}</h2>
              <p className="text-white/85">{alumniOffer.text}</p>
            </div>
          </div>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn shrink-0 bg-navy text-white hover:bg-navy-ink">
            {alumniOffer.cta} <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </section>

      {/* ───────── Retreats ───────── */}
      <section className="section-y bg-cream">
        <div className="container-x">
          <SectionHeading title="Yoga retreats in Bali" text="Short on time? Reset body and mind in five or seven days.">
            <Link href="/yoga-retreats" className="btn btn-outline">All retreats</Link>
          </SectionHeading>
          <RevealGroup className="grid gap-3 md:grid-cols-2">
            {homeRetreats.map((r) => (
              <RevealItem key={r.slug}>
                <Link href={`/yoga-retreats/${r.slug}`} className="group petal relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden p-6 text-white md:aspect-[16/11] md:p-8 short:aspect-[16/9.5]">
                  <Image src={r.card.src} alt={r.card.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="-z-10 object-cover transition-transform duration-1000 group-hover:scale-105" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-ink/90 via-navy-ink/25 to-transparent" />
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-7xl leading-none font-bold md:text-8xl">
                        {r.days}
                        <span className="ml-2 text-2xl font-medium tracking-[0.1em]">DAYS</span>
                      </p>
                      <h3 className="mt-2 text-2xl font-medium">{r.name.split(" ").slice(2).join(" ")}</h3>
                      <p className="mt-1 max-w-md text-white/75">{r.tagline}</p>
                    </div>
                    <p className="shrink-0 text-right">
                      <span className="block text-[0.8125rem] tracking-[0.14em] text-white/60 uppercase">From</span>
                      <span className="font-display text-4xl font-semibold text-apricot">{r.priceFrom}</span>
                    </p>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ───────── Stay, food & comfort ───────── */}
      <section className="section-y bg-sage">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <h2 className="h-section">Your haven of comfort</h2>
            <p className="lead mt-4 text-ink-muted">{accommodation.text}</p>
            <ul className="mt-6 grid gap-x-4 gap-y-2 sm:grid-cols-2">
              {comfortPoints.map((p) => (
                <li key={p} className="flex items-start gap-2 text-[0.98rem]">
                  <Check className="mt-1 size-4 shrink-0 text-teal-deep" aria-hidden /> {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {comfort.map((c) => (
                <div key={c.title} className="flex items-center gap-3 rounded-2xl bg-white p-3.5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-peach">
                    <Image src={c.icon} alt="" width={26} height={26} />
                  </span>
                  <span className="text-[0.98rem] leading-tight font-normal">{c.title}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <StayTabs
              tabs={[
                { key: "rooms", label: "Rooms", images: accommodation.rooms },
                { key: "campus", label: "Campus", images: accommodation.facilities.filter((f) => !/washroom/.test(f.src)).concat(accommodation.facilities.filter((f) => /washroom/.test(f.src))) },
                { key: "food", label: "Food", images: food.images },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* ───────── Google rating + FAQ ───────── */}
      <section className="section-y bg-cream">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-8">
              <h2 className="h-section">Good to know</h2>
              <a href={google.href} target="_blank" rel="noopener noreferrer" className="petal mt-6 flex items-center gap-5 bg-navy p-6 text-white transition-transform hover:-translate-y-1">
                <span className="font-display text-6xl font-bold">{google.rating}</span>
                <span>
                  <span className="flex gap-0.5 text-apricot" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-5 fill-current" aria-hidden />
                    ))}
                  </span>
                  <span className="mt-1 block text-white/75">{google.reviews} Google reviews</span>
                </span>
              </a>
              <div className="petal-r relative mt-3 hidden aspect-[4/3] overflow-hidden lg:block short:aspect-[16/8]">
                <Image src="/images/faq.webp" alt="Students relaxing between classes at Bali Yoga Ashram" fill sizes="30vw" className="object-cover" />
              </div>
              <Link href="/faq" className="btn btn-outline mt-4">View all FAQs</Link>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <FaqAccordion items={topFaqs} />
          </Reveal>
        </div>
      </section>

      {/* ───────── Campus gallery ───────── */}
      <section className="section-y bg-cream">
        <div className="container-x">
          <SectionHeading title="Life at the ashram">
            <Link href="/gallery" className="btn btn-outline">Full gallery</Link>
          </SectionHeading>
        </div>
        <GalleryMarquee images={campusGallery} />
      </section>

      {/* ───────── Video testimonials ───────── */}
      <section className="section-y bg-sage">
        <div className="container-x">
          <SectionHeading title="Stories from our students">
            <a href={youtubeChannel} target="_blank" rel="noopener noreferrer" className="btn btn-outline">More on YouTube</a>
          </SectionHeading>
          <div className="grid gap-3 lg:grid-cols-12">
            <Reveal className="lg:col-span-8 short:col-span-7">
              <LiteYouTube id={youtubeTestimonials[0]} title="Student testimonial" big className="petal" />
            </Reveal>
            <RevealGroup className="grid grid-cols-2 gap-3 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-4 short:col-span-5">
              {youtubeTestimonials.slice(1, 5).map((id, i) => (
                <RevealItem key={id} className="min-h-0">
                  <LiteYouTube id={id} title={`Student testimonial ${i + 2}`} className="rounded-2xl lg:aspect-auto lg:h-full" />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
