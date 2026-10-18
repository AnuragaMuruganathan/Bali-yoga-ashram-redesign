import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Signal } from "lucide-react";
import type { Course } from "@/data/types";

export function CourseCard({ course, priority }: { course: Course; priority?: boolean }) {
  return (
    <Link
      href={`/yoga-teacher-training/${course.slug}`}
      className="group petal relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden bg-navy p-5 text-white sm:p-6"
    >
      <Image
        src={course.card.src}
        alt={course.card.alt}
        fill
        priority={priority}
        sizes="(min-width:1280px) 25vw, (min-width:640px) 50vw, 100vw"
        className="-z-10 object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-ink via-navy-ink/55 to-transparent" />

      <span className="absolute top-4 left-5 text-[5rem] leading-none font-bold text-white/90 drop-shadow-sm xl:text-[5.5rem]">
        {course.hours}
        <span className="ml-1.5 text-base font-medium tracking-[0.14em]">HR</span>
      </span>
      <span className="absolute top-5 right-5 grid size-11 place-items-center rounded-full bg-white/15 backdrop-blur-md transition-all duration-500 group-hover:rotate-45 group-hover:bg-saffron">
        <ArrowUpRight className="size-5" aria-hidden />
      </span>

      <h3 className="h-card">{course.shortName}</h3>
      <p className="mt-1 line-clamp-1 text-[0.95rem] text-white/75">{course.style}</p>
      <div className="mt-4 flex items-end justify-between gap-3 border-t border-white/20 pt-4">
        <ul className="space-y-1 text-sm text-white/80">
          <li className="flex items-center gap-2">
            <Clock className="size-3.5 text-apricot" aria-hidden /> {course.days} days
          </li>
          <li className="flex items-center gap-2">
            <Signal className="size-3.5 text-apricot" aria-hidden /> {course.level}
          </li>
        </ul>
        <p className="text-right">
          <span className="block text-[0.8125rem] tracking-[0.14em] text-white/60 uppercase">From</span>
          <span className="text-3xl font-semibold text-apricot">{course.priceFrom}</span>
        </p>
      </div>
    </Link>
  );
}
