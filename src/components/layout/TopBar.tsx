import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/data/site";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function TopBar() {
  return (
    <div className="bg-navy-ink text-white/85 text-sm tracking-wide">
      <div className="container-x flex h-10 items-center justify-between gap-4">
        <p className="truncate">
          <span className="mr-2 inline-block size-1.5 -translate-y-0.5 rounded-full bg-saffron align-middle motion-safe:animate-[pulse_2s_ease-in-out_3]" />
          <span className="sm:hidden">{site.noticeShort}</span>
          <span className="hidden sm:inline">{site.notice}</span>
          <Link href="/contact" className="ml-3 font-medium uppercase tracking-[0.12em] text-apricot underline-offset-4 hover:underline">
            Apply now
          </Link>
        </p>
        <div className="hidden items-center gap-5 md:flex">
          <a href={site.phoneHref} className="flex items-center gap-2 hover:text-white">
            <Phone className="size-3.5" aria-hidden /> {site.phone}
          </a>
          <span className="h-4 w-px bg-white/20" />
          <ul className="flex items-center gap-3.5">
            {site.socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="block hover:text-apricot">
                  <SocialIcon name={s.name} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
