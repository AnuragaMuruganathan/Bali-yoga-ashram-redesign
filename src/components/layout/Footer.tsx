import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { nav, site } from "@/data/site";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { cn } from "@/lib/cn";

const courseLinks = nav.find((n) => n.href.startsWith("/yoga-teacher-training"))?.children ?? [];
const retreatLinks = nav.find((n) => n.href.startsWith("/yoga-retreats"))?.children ?? [];
const pageLinks = [
  { label: "About us", href: "/about" },
  { label: "Our teachers", href: "/teachers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Payment", href: "/payment" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy text-white/80">
      <div className="container-x grid gap-8 pt-10 pb-4 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Image src="/assets/img/bali-yoga-ashram-mark.svg" alt="" width={478} height={362} className="w-20" />
          <p className="mt-4 max-w-sm text-lg text-white/80">{site.tagline}</p>
          <ul className="mt-5 flex gap-3">
            {site.socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-saffron hover:bg-saffron hover:text-white">
                  <SocialIcon name={s.name} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterCol title="Teacher training" links={courseLinks} className="lg:col-span-2" />
        <div className="grid grid-cols-[1fr_1.5fr] gap-8 lg:col-span-4">
          <FooterCol title="Retreats" links={retreatLinks} />
          <FooterCol title="Explore" links={pageLinks} listClassName="grid grid-cols-2 gap-x-6 gap-y-1.5" />
        </div>

        <div className="md:col-span-2 lg:col-span-3">
          <h2 className="text-sm font-medium tracking-[0.16em] text-apricot">Contact</h2>
          <ul className="mt-3 space-y-2 text-[0.98rem] leading-snug">
            <li>
              <a href={site.phoneHref} className="flex gap-3 hover:text-white">
                <Phone className="mt-1 size-4 shrink-0 text-saffron" aria-hidden /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-3 [overflow-wrap:anywhere] hover:text-white">
                <Mail className="mt-1 size-4 shrink-0 text-saffron" aria-hidden /> {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-saffron" aria-hidden /> <span>{site.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x">
        <p aria-hidden className="pointer-events-none text-center pb-3 text-[13vw] leading-none sm:text-[4.5vw] font-bold tracking-[-0.01em] whitespace-nowrap text-white/[0.06] uppercase select-none 2xl:text-[4.25rem]">
          Bali Yoga Ashram
        </p>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-1 py-2.5 text-sm text-white/55 sm:flex-row">
          <p>© 2016 – {year} Bali Yoga Ashram. All rights reserved.</p>
          <p>Yoga Alliance registered school · Ubud, Bali</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, className, listClassName }: { title: string; links: { label: string; href: string }[]; className?: string; listClassName?: string }) {
  return (
    <div className={className}>
      <h2 className="text-sm font-medium tracking-[0.16em] text-apricot">{title}</h2>
      <ul className={cn("mt-3 leading-snug", listClassName ?? "space-y-1.5")}>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[0.98rem] transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
