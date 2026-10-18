import type { Metadata } from "next";
import { getRetreat } from "@/data/retreats";
import { RetreatView } from "@/components/sections/RetreatView";

const r = getRetreat("ayurveda")!;

export const metadata: Metadata = {
  title: { absolute: r.metaTitle },
  description: r.metaDescription,
  alternates: { canonical: "/ayurveda-course" },
  openGraph: { images: [r.hero.src] },
};

export default function AyurvedaPage() {
  return <RetreatView r={r} crumbs={[{ label: "Ayurveda course" }]} />;
}
