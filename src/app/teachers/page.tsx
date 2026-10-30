import type { Metadata } from "next";
import { teachers } from "@/data/about";
import { PageHero } from "@/components/ui/PageHero";
import { TeacherGrid } from "@/components/ui/TeacherGrid";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Our Teachers",
  description: "Meet the experienced, Yoga Alliance certified teachers who lead our yoga teacher training and retreats in Bali.",
  alternates: { canonical: "/teachers" },
};

export default function TeachersPage() {
  return (
    <>
      <PageHero
        title="Our teachers"
        text="Experienced yogis from Rishikesh and around the world, guiding every class with care."
        image={{ src: "/images/gallery/2025/gallery-015.webp", alt: "Teacher adjusting a student's pose during class at Bali Yoga Ashram" }}
        crumbs={[{ label: "About", href: "/about" }, { label: "Teachers" }]}
      />
      <section className="section-y bg-peach-soft">
        <div className="container-x">
          <h2 className="sr-only">Our teachers</h2>
          <TeacherGrid teachers={teachers} />
        </div>
      </section>
      <CtaBand title="Learn from teachers who live their practice" image="/images/gallery/2025/gallery-012.webp" />
    </>
  );
}
