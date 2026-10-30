import Image from "next/image";
import type { Teacher } from "@/data/types";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

export function TeacherGrid({ teachers }: { teachers: Teacher[] }) {
  return (
    <RevealGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {teachers.map((t) => (
        <RevealItem key={t.name} className="group petal relative isolate flex aspect-[4/5] flex-col justify-end short:aspect-[5/5.2] overflow-hidden bg-navy p-6 text-white">
          <Image src={t.image.src} alt={t.image.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="-z-10 object-cover object-top transition-transform duration-1000 group-hover:scale-105" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-ink via-navy-ink/60 to-transparent" />
          <h3 className="text-3xl">{t.name}</h3>
          <p className="mt-1 text-sm tracking-[0.1em] text-apricot uppercase">{t.role}</p>
          <p className="mt-3 text-[0.98rem] leading-snug text-white/85">
            {t.bio}
          </p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
