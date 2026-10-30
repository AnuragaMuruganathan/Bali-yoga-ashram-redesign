import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone, Plane } from "lucide-react";
import { contact } from "@/data/contact";
import { site } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Contact Us",
  description: contact.intro,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const cards = [
    { icon: Phone, label: "Call", value: site.phone, href: site.phoneHref },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Visit", value: site.address },
  ];
  return (
    <>
      <PageHero title="Let's talk" text={contact.intro} image={{ src: "/images/bali-yoga-ashram-in-indonesia-03.webp", alt: "Bali Yoga Ashram students" }} crumbs={[{ label: "Contact" }]} />

      <section className="section-y bg-peach-soft">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-3 lg:col-span-5">
            <h2 className="h-section mb-6 short:mb-4">Reach us directly</h2>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="petal flex items-center gap-5 bg-[#25d366] p-6 text-white transition-transform hover:-translate-y-1">
              <SocialIcon name="whatsapp" className="size-10" />
              <span>
                <span className="block text-2xl font-medium uppercase">WhatsApp</span>
                <span className="text-white/90">Fastest reply · {site.phone}</span>
              </span>
            </a>
            {cards.map(({ icon: I, label, value, href }) => {
              const inner = (
                <>
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-peach text-saffron-deep">
                    <I className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm tracking-[0.12em] text-ink-muted uppercase">{label}</span>
                    <span className="block text-lg [overflow-wrap:anywhere]">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a key={label} href={href} className="flex items-center gap-4 rounded-3xl bg-white p-5 transition-colors hover:bg-white/70">{inner}</a>
              ) : (
                <div key={label} className="flex items-center gap-4 rounded-3xl bg-white p-5">{inner}</div>
              );
            })}
            <div className="rounded-3xl bg-navy p-6 text-white">
              <p className="flex items-center gap-2 text-xl font-medium uppercase">
                <Plane className="size-5 text-apricot" aria-hidden /> Getting here
              </p>
              <ul className="mt-3 space-y-1.5 text-white/75">
                {contact.travel.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="petal-r bg-white p-6 sm:p-10 lg:col-span-7 short:p-7">
            <h2 className="h-section mb-8 short:mb-5">Send an enquiry</h2>
            <Suspense>
              <EnquiryForm />
            </Suspense>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist">
        <iframe src={site.mapEmbed} title="Bali Yoga Ashram on Google Maps" className="block h-[26rem] w-full border-0 bg-mist grayscale-[30%] md:h-[32rem]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </>
  );
}
