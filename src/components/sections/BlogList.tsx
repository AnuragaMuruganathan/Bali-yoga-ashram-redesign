"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

type Item = { slug: string; title: string; excerpt: string; image?: string | null; date: string };

const PAGE = 12;

// Shows the archive 12 posts at a time instead of rendering all ~80 cards at once.
export function BlogList({ posts }: { posts: Item[] }) {
  const [count, setCount] = useState(PAGE);
  return (
    <>
      <div className="grid gap-x-3 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {posts.slice(0, count).map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="group block">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-sage">
              {p.image && <Image src={p.image} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />}
              <span className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-white/90 text-navy opacity-0 transition-all group-hover:opacity-100">
                <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </div>
            <p className="mt-4 text-sm tracking-[0.12em] text-saffron-deep uppercase">{p.date}</p>
            <h2 className="mt-1.5 text-2xl leading-tight font-medium normal-case transition-colors group-hover:text-saffron-deep">{p.title}</h2>
            <p className="mt-2 line-clamp-2 text-ink-muted">{p.excerpt}</p>
          </Link>
        ))}
      </div>
      {count < posts.length && (
        <div className="mt-14 flex flex-col items-center gap-2">
          <button type="button" onClick={() => setCount((c) => c + PAGE)} className="btn btn-dark">
            Load more articles
          </button>
          <p className="text-sm text-ink-muted">
            Showing {count} of {posts.length}
          </p>
        </div>
      )}
    </>
  );
}
