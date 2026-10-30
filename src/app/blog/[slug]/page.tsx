import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatDate, getPost, getPosts } from "@/lib/wp";
import { courses } from "@/data/courses";
import { CourseCard } from "@/components/ui/CourseCard";

export const revalidate = 3600;

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = await getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt.slice(0, 160),
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", publishedTime: p.date, images: p.image ? [p.image] : undefined },
  };
}

export default async function PostPage({ params }: Params) {
  const p = await getPost((await params).slug);
  if (!p) notFound();
  const jsonLd = { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, datePublished: p.date, image: p.image ?? undefined, author: { "@type": "Organization", name: "Bali Yoga Ashram" } };

  return (
    <>
      <section className="bg-navy pt-12 pb-12 text-white md:pt-16">
        <div className="container-x max-w-5xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm tracking-[0.12em] text-white/70 uppercase hover:text-white">
            <ArrowLeft className="size-4" aria-hidden /> Journal
          </Link>
          <h1 className="mt-5 text-4xl leading-[1.02] md:text-6xl">{p.title}</h1>
          <p className="mt-5 tracking-[0.12em] text-apricot uppercase">{formatDate(p.date)}</p>
        </div>
      </section>
      {p.image && (
        <div className="bg-gradient-to-b from-navy from-50% to-cream to-50%">
          <div className="container-x max-w-5xl">
            <div className="petal relative aspect-[16/9] overflow-hidden">
              <Image src={p.imageLarge ?? p.image} alt="" fill priority sizes="(min-width:1024px) 64rem, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      )}
      <article className="bg-cream py-12 md:py-16">
        <div className="rich container-x max-w-3xl text-[1.12rem] leading-[1.75]" dangerouslySetInnerHTML={{ __html: p.content }} />
      </article>
      <section className="section-y bg-sage">
        <div className="container-x">
          <h2 className="h-section mb-8">Train with us in Bali</h2>
          <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden" data-lenis-prevent-wheel>
            {courses.filter((c) => c.slug !== "200-hour-yin-vinyasa").map((c) => (
              <div key={c.slug} className="w-[78vw] shrink-0 snap-start sm:w-auto">
                <CourseCard course={c} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
