"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/data/site";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);

  useEffect(() => {
    setOpen(false);
    setOpenSub(null);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="relative z-50 bg-cream px-2 py-2 sm:px-3 sm:py-3">
      <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-4 rounded-full border border-navy/10 bg-white px-3 py-2 shadow-[0_10px_30px_-22px_rgb(7_59_81/.5)] sm:px-5">
        <Link href="/" aria-label={`${site.name} home`} className="flex shrink-0 items-center gap-3">
          <Image src="/assets/img/bali-yoga-ashram-mark.svg" alt="" width={478} height={362} priority className="h-auto w-12 sm:w-14" />
          <span className="text-lg leading-[0.9] font-bold tracking-[0.04em] text-navy uppercase sm:text-xl">
            Bali Yoga
            <br />
            Ashram
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            {nav.map((item) => (
              <li key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-3 py-2 text-[0.95rem] font-normal tracking-[0.06em] uppercase transition-colors xl:px-4",
                    isActive(item.href) ? "text-saffron" : "text-navy hover:text-saffron",
                  )}
                  aria-haspopup={item.children ? "true" : undefined}
                >
                  {item.label}
                  {item.children && <ChevronDown className="size-3.5 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden />}
                </Link>
                {item.children && (
                  <div className="invisible absolute top-full left-1/2 w-[22rem] -translate-x-1/2 pt-4 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="overflow-hidden rounded-3xl border border-navy/10 bg-white p-2 shadow-[0_30px_60px_-30px_rgb(7_59_81/.5)]">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="group/item flex items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-peach-soft">
                            <span>
                              <span className="block text-base font-medium tracking-wide text-navy uppercase">{c.label}</span>
                              {c.meta && <span className="block text-sm text-ink-muted">{c.meta}</span>}
                            </span>
                            <ArrowUpRight className="size-4 text-saffron opacity-0 transition-all group-hover/item:opacity-100" aria-hidden />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn btn-primary hidden !min-h-11 !px-5 sm:inline-flex">
            Book now
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid size-11 place-items-center rounded-full bg-navy text-white lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 95% 4%)" }}
            animate={{ clipPath: "circle(150% at 95% 4%)" }}
            exit={{ clipPath: "circle(0% at 95% 4%)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-navy text-white lg:hidden"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between px-4 pt-4">
              <span className="text-xl font-bold tracking-[0.04em] uppercase">Bali Yoga Ashram</span>
              <button type="button" onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full bg-white/10" aria-label="Close menu">
                <X className="size-5" />
              </button>
            </div>
            <ul className="mt-6 flex-1 px-4">
              {nav.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.04 }}
                  className="border-b border-white/10"
                >
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setOpenSub(openSub === item.label ? null : item.label)}
                        className="flex w-full items-center justify-between py-3.5 text-left text-3xl font-semibold uppercase"
                        aria-expanded={openSub === item.label}
                      >
                        {item.label}
                        <ChevronDown className={cn("size-6 transition-transform", openSub === item.label && "rotate-180")} />
                      </button>
                      <AnimatePresence initial={false}>
                        {openSub === item.label && (
                          <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                            {item.children.map((c) => (
                              <li key={c.href}>
                                <Link href={c.href} className="flex items-baseline justify-between gap-3 py-2.5 pl-1 text-lg uppercase text-white/85">
                                  {c.label}
                                  {c.meta && <span className="text-sm normal-case text-apricot">{c.meta}</span>}
                                </Link>
                              </li>
                            ))}
                            <li className="h-3" />
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link href={item.href} className={cn("block py-3.5 text-3xl font-semibold uppercase", isActive(item.href) && "text-apricot")}>
                      {item.label}
                    </Link>
                  )}
                </motion.li>
              ))}
            </ul>
            <div className="space-y-4 px-4 pt-6 pb-8">
              <Link href="/contact" className="btn btn-primary w-full">
                Book your seat
              </Link>
              <div className="flex items-center justify-between">
                <a href={site.phoneHref} className="flex items-center gap-2 text-white/80">
                  <Phone className="size-4" /> {site.phone}
                </a>
                <div className="flex gap-4">
                  {site.socials.map((s) => (
                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="text-white/80">
                      <SocialIcon name={s.name} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
