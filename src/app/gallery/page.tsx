import type { Metadata } from "next";
import { galleryGroups, galleryImages } from "@/data/gallery";
import { campusGallery } from "@/data/home";
import { youtubeTestimonials } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/ui/Gallery";
import { LiteYouTube } from "@/components/ui/LiteYouTube";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Our Gallery",
  description: "Photos and videos from yoga teacher training, retreats and daily life at Bali Yoga Ashram in Ubud.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  const images = [...galleryImages, ...campusGallery.filter((c) => !galleryImages.some((g) => g.src === c.src))];
  return (
    <>
      <PageHero title="Our gallery" text="Moments of practice, celebration and island life." image={{ src: "/images/bali-yoga-ashram-in-indonesia-02.webp", alt: "Students at Bali Yoga Ashram" }} crumbs={[{ label: "Gallery" }]} />
      <section className="bg-cream px-2 py-2 sm:px-3 sm:py-3">
        <GalleryGrid images={images} groups={[{ label: "Training & ceremonies", images: [...galleryGroups.training, ...campusGallery] }, { label: "Campus & rooms", images: galleryGroups.campus }]} />
      </section>
      <section className="section-y bg-navy text-white">
        <div className="container-x">
          <SectionHeading title="Watch the experience" tone="light" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {youtubeTestimonials.map((id, i) => (
              <LiteYouTube key={id} id={id} title={`Bali Yoga Ashram video ${i + 1}`} className={`rounded-2xl ${i === 0 ? "sm:col-span-2 lg:row-span-2 lg:h-full" : ""}`} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand image="/images/gallery/2025/gallery-012.webp" />
    </>
  );
}
