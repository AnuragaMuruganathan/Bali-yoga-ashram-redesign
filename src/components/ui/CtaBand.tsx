import Link from "next/link";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/data/site";

export function CtaBand({
  title = "Your journey to teaching starts in Bali",
  text = "Limited seats in every batch. Reserve yours today.",
  image = "/images/bali-yoga-ashram-in-indonesia-01.webp",
}: {
  title?: string;
  text?: string;
  image?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <ParallaxImage src={image} alt="" sizes="(max-width:767px) 250vw, 100vw" className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-navy-ink/70" />
      <Reveal className="container-x flex flex-col items-center py-20 text-center md:py-28">
        <h2 className="h-section max-w-4xl">{title}</h2>
        <p className="lead mt-4 text-white/80">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn btn-primary">Book your seat</Link>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">WhatsApp us</a>
        </div>
      </Reveal>
    </section>
  );
}
