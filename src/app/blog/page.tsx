import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatDate, getPosts } from "@/lib/wp";
import { site } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { BlogList } from "@/components/sections/BlogList";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Yoga Blog",
  description: "Articles on yoga practice, teacher training, pranayama, Ayurveda and life in Bali from Bali Yoga Ashram.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <section className="bg-navy pt-32 pb-10 text-white md:pt-36 md:pb-14">
        <div className="container-x">
          <h1 className="h-display">Journal</h1>
          <p className="lead mt-4 max-w-xl text-white/75">Practice, philosophy and island life, from our teachers.</p>
        </div>
      </section>

      {!featured ? (
        <section className="section-y bg-cream">
          <div className="container-x text-center">
            <p className="lead">Our articles are loading slowly right now.</p>
            <a href={`${site.url}/blog`} className="btn btn-dark mt-6">Read on the blog</a>
          </div>
        </section>
      ) : (
        <>
          <section className="bg-navy pb-14 md:pb-20">
            <Reveal className="container-x">
              <Link href={`/blog/${featured.slug}`} className="group grid overflow-hidden rounded-[2rem] bg-white/[0.05] lg:grid-cols-2">
                <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[26rem]">
                  {featured.image && <Image src={featured.image} alt="" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />}
                </div>
                <div className="flex flex-col justify-center p-7 text-white md:p-12">
                  <p className="text-sm tracking-[0.14em] text-apricot uppercase">{formatDate(featured.date)}</p>
                  <h2 className="mt-3 text-3xl leading-tight normal-case md:text-5xl">{featured.title}</h2>
                  <p className="mt-4 line-clamp-3 text-white/70">{featured.excerpt}</p>
                  <span className="btn btn-primary mt-7 self-start">Read article</span>
                </div>
              </Link>
            </Reveal>
          </section>

          <section className="section-y bg-cream">
            <div className="container-x">
              <BlogList posts={rest.map((p) => ({ slug: p.slug, title: p.title, excerpt: p.excerpt, image: p.image, date: formatDate(p.date) }))} />
            </div>
          </section>
        </>
      )}
    </>
  );
}
