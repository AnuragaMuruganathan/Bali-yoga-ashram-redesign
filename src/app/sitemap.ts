import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { courses } from "@/data/courses";
import { retreats } from "@/data/retreats";
import { getPosts } from "@/lib/wp";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/yoga-retreats", "/ayurveda-course", "/about", "/teachers", "/gallery", "/payment", "/contact", "/faq", "/blog"];
  const posts = await getPosts();
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "weekly" as const, priority: p ? 0.7 : 1 })),
    ...courses.map((c) => ({ url: `${site.url}/yoga-teacher-training/${c.slug}`, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...retreats.filter((r) => r.slug !== "ayurveda").map((r) => ({ url: `${site.url}/yoga-retreats/${r.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.date), priority: 0.5 })),
  ];
}
