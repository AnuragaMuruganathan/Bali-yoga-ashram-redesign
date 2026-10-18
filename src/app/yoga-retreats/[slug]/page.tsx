import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRetreat, retreats } from "@/data/retreats";
import { RetreatView } from "@/components/sections/RetreatView";

type Params = { params: Promise<{ slug: string }> };

const list = retreats.filter((r) => r.slug !== "ayurveda");

export function generateStaticParams() {
  return list.map((r) => ({ slug: r.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const r = getRetreat((await params).slug);
  if (!r) return {};
  return { title: { absolute: r.metaTitle }, description: r.metaDescription, alternates: { canonical: `/yoga-retreats/${r.slug}` }, openGraph: { images: [r.hero.src] } };
}

export default async function RetreatPage({ params }: Params) {
  const r = getRetreat((await params).slug);
  if (!r || r.slug === "ayurveda") notFound();
  return <RetreatView r={r} crumbs={[{ label: "Retreats", href: "/yoga-retreats" }, { label: `${r.days} days` }]} />;
}
